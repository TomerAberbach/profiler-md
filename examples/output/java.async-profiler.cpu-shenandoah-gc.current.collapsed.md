# Sampling profile

Collected 3,087 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Ours              | 42.6% |   1,314 |
| Native            | 38.2% |   1,180 |
| Standard library  | 13.7% |     424 |
| Compiler          |  3.0% |      92 |
| Garbage collector |  1.6% |      48 |
| JIT               |  0.9% |      29 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2,706 samples (87.7%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 2,705 samples (87.6%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── 2,098 samples (68.0%, self 0.5%) scan
│       │   └── … 2,068 samples (67.0%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │       ├── 1,057 samples (34.2%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │       │   ├── … 782 samples (25.3%, self 9.3%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │       │   │   ├── 426 samples (13.8%, self 13.3%) distance
│       │       │   │   │   └── 11 samples (0.4%) doubleValue at java.lang.Double
│       │       │   │   └── 65 samples (2.1%) get at java.util.ArrayList
│       │       │   │       └── 59 samples (1.9%, self 4.3% globally) elementData
│       │       │   └── … 275 samples (8.9%, self 2.7%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │       │       ├── 92 samples (3.0%, self 0.7%) add at java.util.ArrayList
│       │       │       │   └── … 71 samples (2.3%, self 1.8%) grow at java.util.ArrayList
│       │       │       ├── 79 samples (2.6%, self 2.5%) computeIfAbsent at java.util.HashMap
│       │       │       └── 21 samples (0.7%) get at java.util.ArrayList …
│       │       ├── 609 samples (19.7%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │       │   └── … 609 samples (19.7%, self 7.2%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │       │       ├── 331 samples (10.7%, self 9.8%) accumulate
│       │       │       │   └── 22 samples (0.7%) doubleValue at java.lang.Double
│       │       │       └── 57 samples (1.8%) get at java.util.ArrayList …
│       │       ├── … 101 samples (3.3%) merge at java.util.HashMap
│       │       │   ├── 66 samples (2.1%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3870
│       │       │   │   └── 66 samples (2.1%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │       │   │       ├── 33 samples (1.1%) addAll at java.util.ArrayList …
│       │       │   │       └── … 27 samples (0.9%, self 2.1% globally) forward_copy_longs
│       │       │   └── 13 samples (0.4%) zero_blocks
│       │       └── 294 samples (9.5%) 7 more callees, led by (8.7%) join at java.util.concurrent.ForkJoinTask
│       └── 603 samples (19.5%) awaitWork
│           ├── … 504 samples (16.3%, self 28.6% globally) __psynch_cvwait
│           └── 89 samples (2.9%) 2 more callees, led by (2.8%) parkUntil at java.util.concurrent.locks.LockSupport
├── … 260 samples (8.4%) Thread::call_run
│   ├── 170 samples (5.5%) JavaThread::thread_main_inner
│   │   └── 168 samples (5.4%) CompileBroker::compiler_thread_loop
│   │       ├── … 37 samples (1.2%) PlatformMonitor::wait
│   │       │   ├── 34 samples (1.1%) __psynch_cvwait
│   │       │   └── … 3 samples (0.1%, self 1.1% globally) __psynch_mutexwait
│   │       └── 131 samples (4.2%) 4 more callees, led by (4.0%) CompileBroker::invoke_compiler_on_method
│   ├── … 28 samples (0.9%) __semwait_signal
│   └── 60 samples (1.9%) 4 more callees, led by (1.7%) WorkerThread::run
└── 120 samples (3.9%) 5 more root frames, led by (3.5%) main at org.renaissance.core.Launcher
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                                                   | Location                                                   |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| 28.6% |     882 | `__psynch_cvwait`                                                                          | `<unknown>`                                                |
| 13.3% |     410 | `distance`                                                                                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  9.8% |     303 | `accumulate`                                                                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  9.3% |     287 | `findNearestCentroid`                                                                      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  7.2% |     221 | `vectorSum`                                                                                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  4.3% |     134 | `elementData`                                                                              | `java.util.ArrayList`                                      |
|  2.7% |      83 | `collectClusters`                                                                          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.5% |      76 | `computeIfAbsent`                                                                          | `java.util.HashMap`                                        |
|  2.1% |      66 | `forward_copy_longs`                                                                       | `<unknown>`                                                |
|  1.9% |      58 | `grow`                                                                                     | `java.util.ArrayList`                                      |
|  1.1% |      33 | `__psynch_mutexwait`                                                                       | `<unknown>`                                                |
|  1.1% |      33 | `doubleValue`                                                                              | `java.lang.Double`                                         |
|  0.9% |      29 | `__semwait_signal`                                                                         | `<unknown>`                                                |
|  0.8% |      26 | `zero_blocks`                                                                              | `<unknown>`                                                |
|  0.8% |      25 | `semaphore_wait_trap`                                                                      | `<unknown>`                                                |
|  0.7% |      21 | `add`                                                                                      | `java.util.ArrayList`                                      |
|  0.5% |      16 | `scan`                                                                                     | `java.util.concurrent.ForkJoinPool`                        |
|  0.4% |      12 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>`                                                |
|  0.4% |      12 | `void ShenandoahMark::mark_through_ref<narrowOop>`                                         | `<unknown>`                                                |
|  0.3% |      10 | `merge`                                                                                    | `java.util.HashMap`                                        |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                 | Location                                                   |
| ----: | ------: | ------------------------ | ---------------------------------------------------------- |
| 13.3% |     410 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  9.8% |     303 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  9.3% |     287 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  7.2% |     221 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  2.7% |      83 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.1% |       3 | `lambda$generateData$3`  | `org.renaissance.jdk.concurrent.JavaKMeans`                |
|  0.1% |       2 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| <0.1% |       1 | `<init>`                 | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| <0.1% |       1 | `<init>`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| <0.1% |       1 | `add`                    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| <0.1% |       1 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| <0.1% |       1 | `lambda$run$0`           | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### Native

|     % | Samples | Function                                | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 28.6% |     882 | `__psynch_cvwait`                       | `<unknown>` |
|  2.1% |      66 | `forward_copy_longs`                    | `<unknown>` |
|  1.1% |      33 | `__psynch_mutexwait`                    | `<unknown>` |
|  0.9% |      29 | `__semwait_signal`                      | `<unknown>` |
|  0.8% |      25 | `semaphore_wait_trap`                   | `<unknown>` |
|  0.3% |       9 | `__psynch_cvsignal`                     | `<unknown>` |
|  0.3% |       8 | `inflate_fast`                          | `<unknown>` |
|  0.3% |       8 | `pthread_jit_write_protect_np`          | `<unknown>` |
|  0.2% |       5 | `swtch_pri`                             | `<unknown>` |
|  0.1% |       4 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  0.1% |       3 | `InstanceKlass::find_method_index`      | `<unknown>` |
|  0.1% |       3 | `__bzero`                               | `<unknown>` |
|  0.1% |       3 | `__mmap`                                | `<unknown>` |
|  0.1% |       3 | `_platform_memset`                      | `<unknown>` |
|  0.1% |       3 | `mach_absolute_time`                    | `<unknown>` |
|  0.1% |       3 | `write`                                 | `<unknown>` |
|  0.1% |       2 | `ClassLoaderData::oops_do`              | `<unknown>` |
|  0.1% |       2 | `JavaThread::threadObj`                 | `<unknown>` |
|  0.1% |       2 | `Parker::park`                          | `<unknown>` |
|  0.1% |       2 | `SymbolTable::lookup_only`              | `<unknown>` |

##### Standard library

|    % | Samples | Function           | Location                                      |
| ---: | ------: | ------------------ | --------------------------------------------- |
| 4.3% |     134 | `elementData`      | `java.util.ArrayList`                         |
| 2.5% |      76 | `computeIfAbsent`  | `java.util.HashMap`                           |
| 1.9% |      58 | `grow`             | `java.util.ArrayList`                         |
| 1.1% |      33 | `doubleValue`      | `java.lang.Double`                            |
| 0.7% |      21 | `add`              | `java.util.ArrayList`                         |
| 0.5% |      16 | `scan`             | `java.util.concurrent.ForkJoinPool`           |
| 0.3% |      10 | `merge`            | `java.util.HashMap`                           |
| 0.3% |       9 | `checkIndex`       | `java.util.Objects`                           |
| 0.1% |       4 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| 0.1% |       4 | `runWorker`        | `java.util.concurrent.ForkJoinPool`           |
| 0.1% |       3 | `<init>`           | `java.util.stream.AbstractPipeline`           |
| 0.1% |       3 | `accept`           | `java.util.stream.Nodes$FixedNodeBuilder`     |
| 0.1% |       3 | `forEach`          | `java.util.HashMap`                           |
| 0.1% |       3 | `hash`             | `java.util.HashMap`                           |
| 0.1% |       3 | `push`             | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 0.1% |       3 | `putVal`           | `java.util.HashMap`                           |
| 0.1% |       3 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 0.1% |       2 | `accept`           | `java.util.stream.IntPipeline$1$1`            |
| 0.1% |       2 | `allocateInstance` | `java.lang.invoke.DirectMethodHandle`         |
| 0.1% |       2 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`           |

##### Compiler

|     % | Samples | Function                                   | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
|  0.1% |       4 | `PhaseChaitin::build_ifg_physical`         | `<unknown>` |
|  0.1% |       4 | `PhaseChaitin::elide_copy`                 | `<unknown>` |
|  0.1% |       3 | `PhaseChaitin::Split`                      | `<unknown>` |
|  0.1% |       3 | `PhaseIdealLoop::build_loop_early`         | `<unknown>` |
|  0.1% |       2 | `IndexSetIterator::advance_and_next`       | `<unknown>` |
|  0.1% |       2 | `IntervalWalker::walk_to`                  | `<unknown>` |
|  0.1% |       2 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
|  0.1% |       2 | `PhaseIdealLoop::build_loop_late`          | `<unknown>` |
|  0.1% |       2 | `PhaseLive::compute`                       | `<unknown>` |
| <0.1% |       1 | `AddINode::Opcode`                         | `<unknown>` |
| <0.1% |       1 | `AllocateArrayNode::Opcode`                | `<unknown>` |
| <0.1% |       1 | `CProjNode::is_CFG`                        | `<unknown>` |
| <0.1% |       1 | `CastPPNode::Opcode`                       | `<unknown>` |
| <0.1% |       1 | `CodeBuffer::relocate_code_to`             | `<unknown>` |
| <0.1% |       1 | `CompilationPolicy::compile`               | `<unknown>` |
| <0.1% |       1 | `CompilationPolicy::compile_if_required`   | `<unknown>` |
| <0.1% |       1 | `Compile::Init`                            | `<unknown>` |
| <0.1% |       1 | `ConnectionGraph::compute_escape`          | `<unknown>` |
| <0.1% |       1 | `GraphBuilder::handle_exception`           | `<unknown>` |
| <0.1% |       1 | `JVMState::clone_shallow`                  | `<unknown>` |

##### Garbage collector

|     % | Samples | Function                                                                                                        | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
|  0.4% |      12 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>`                      | `<unknown>` |
|  0.4% |      12 | `void ShenandoahMark::mark_through_ref<narrowOop>`                                                              | `<unknown>` |
|  0.2% |       5 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
|  0.1% |       4 | `ShenandoahMark::count_liveness`                                                                                | `<unknown>` |
|  0.1% |       4 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>`     | `<unknown>` |
|  0.1% |       3 | `ShenandoahMarkBitMap::get_next_marked_addr`                                                                    | `<unknown>` |
|  0.1% |       2 | `ShenandoahBarrierSet::load_reference_barrier`                                                                  | `<unknown>` |
|  0.1% |       2 | `ShenandoahHeap::evacuate_object`                                                                               | `<unknown>` |
| <0.1% |       1 | `ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>::do_object`                                      | `<unknown>` |
| <0.1% |       1 | `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`       | `<unknown>` |
| <0.1% |       1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`                   | `<unknown>` |
| <0.1% |       1 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                                        | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 94.4% |     833 | `Parker::park`              | `<unknown>` |
|  5.2% |      46 | `PlatformMonitor::wait`     | `<unknown>` |
|  0.2% |       2 | `PlatformEvent::park`       | `<unknown>` |
|  0.1% |       1 | `PlatformEvent::park_nanos` | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     410 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     303 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     287 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     221 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |     134 | `get`  | `java.util.ArrayList` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      83 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      76 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 84.8% |      56 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 15.2% |      10 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `grow` (`java.util.ArrayList`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 98.3% |      57 | `grow`   | `java.util.ArrayList` |
|  1.7% |       1 | `addAll` | `java.util.ArrayList` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      33 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `doubleValue` (`java.lang.Double`)

|     % | Samples | Caller       | Location                                                   |
| ----: | ------: | ------------ | ---------------------------------------------------------- |
| 66.7% |      22 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 33.3% |      11 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__semwait_signal` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      29 | `os::naked_short_sleep` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 50.0% |      13 | `merge`               | `java.util.HashMap`                                        |
| 26.9% |       7 | `grow`                | `java.util.ArrayList`                                      |
| 11.5% |       3 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  7.7% |       2 | `copyOf`              | `java.util.Arrays`                                         |
|  3.8% |       1 | `<init>`              | `java.util.ArrayList`                                      |

##### `semaphore_wait_trap` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 84.0% |      21 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
| 12.0% |       3 | `WorkerThread::run`              | `<unknown>` |
|  4.0% |       1 | `WorkerThreads::run_task`        | `<unknown>` |

##### `add` (`java.util.ArrayList`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 85.7% |      18 | `add`             | `java.util.ArrayList`                                      |
| 14.3% |       3 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |      16 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` (`<unknown>`)

|      % | Samples | Caller                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |      12 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `void ShenandoahMark::mark_through_ref<narrowOop>` (`<unknown>`)

|     % | Samples | Caller                                                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 41.7% |       5 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |
| 33.3% |       4 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                   | `<unknown>` |
| 25.0% |       3 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>`                         | `<unknown>` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |      10 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |       9 | `Unsafe_Unpark` | `<unknown>` |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       9 | `get`  | `java.util.ArrayList` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       8 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 50.0% |       4 | `Unsafe_Park`                                    | `<unknown>` |
| 12.5% |       1 | `InterpreterRuntime::build_method_counters`      | `<unknown>` |
| 12.5% |       1 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>` |
| 12.5% |       1 | `JVM_FindLoadedClass`                            | `<unknown>` |
| 12.5% |       1 | `Unsafe_AllocateInstance`                        | `<unknown>` |

##### `swtch_pri` (`<unknown>`)

|     % | Samples | Caller                                               | Location    |
| ----: | ------: | ---------------------------------------------------- | ----------- |
| 60.0% |       3 | `CompileBroker::make_thread`                         | `<unknown>` |
| 40.0% |       2 | `void ShenandoahLock::contended_lock_internal<true>` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                                                      | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       5 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 50.0% |       2 | `copyOf` | `java.util.Arrays`    |
| 25.0% |       1 | `grow`   | `java.util.ArrayList` |
| 25.0% |       1 | `merge`  | `java.util.HashMap`   |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       4 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       4 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       4 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

|     % | Samples | Caller                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 75.0% |       3 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
| 25.0% |       1 | `PhaseChaitin::Register_Allocate`          | `<unknown>` |

##### `ShenandoahMark::count_liveness` (`<unknown>`)

|      % | Samples | Caller                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       4 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` (`<unknown>`)

|      % | Samples | Caller                                                                              | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| 100.0% |       4 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       3 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a1980` |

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

##### `__mmap` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 66.7% |       2 | `os::pd_commit_memory`   | `<unknown>` |
| 33.3% |       1 | `os::pd_uncommit_memory` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 33.3% |       1 | `LinearScan::resolve_data_flow` | `<unknown>` |
| 33.3% |       1 | `Method::allocate`              | `<unknown>` |
| 33.3% |       1 | `PhaseCCP::transform`           | `<unknown>` |

##### `mach_absolute_time` (`<unknown>`)

|     % | Samples | Caller                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 66.7% |       2 | `os::elapsed_counter` | `<unknown>` |
| 33.3% |       1 | `gettimeofday`        | `<unknown>` |

##### `write` (`<unknown>`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |       3 | `write0` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `<init>` (`java.util.stream.AbstractPipeline`)

|      % | Samples | Caller   | Location                             |
| -----: | ------: | -------- | ------------------------------------ |
| 100.0% |       3 | `<init>` | `java.util.stream.ReferencePipeline` |

##### `accept` (`java.util.stream.Nodes$FixedNodeBuilder`)

|     % | Samples | Caller   | Location                              |
| ----: | ------: | -------- | ------------------------------------- |
| 66.7% |       2 | `accept` | `java.util.stream.IntPipeline$1$1`    |
| 33.3% |       1 | `accept` | `java.util.stream.DoublePipeline$1$1` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       3 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `hash` (`java.util.HashMap`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |       3 | `computeIfAbsent` | `java.util.HashMap` |

##### `push` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       3 | `fork` | `java.util.concurrent.ForkJoinTask` |

##### `putVal` (`java.util.HashMap`)

|      % | Samples | Caller          | Location            |
| -----: | ------: | --------------- | ------------------- |
| 100.0% |       3 | `putMapEntries` | `java.util.HashMap` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       3 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `PhaseChaitin::Split` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       3 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       3 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `ShenandoahMarkBitMap::get_next_marked_addr` (`<unknown>`)

|     % | Samples | Caller                                                                                                      | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 66.7% |       2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |
| 33.3% |       1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`               | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `ClassLoaderData::oops_do` (`<unknown>`)

|      % | Samples | Caller                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       2 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `JavaThread::threadObj` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |       2 | `Unsafe_Park` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |       2 | `Unsafe_Park` | `<unknown>` |

##### `SymbolTable::lookup_only` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       2 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `accept` (`java.util.stream.IntPipeline$1$1`)

|      % | Samples | Caller             | Location                                       |
| -----: | ------: | ------------------ | ---------------------------------------------- |
| 100.0% |       2 | `forEachRemaining` | `java.util.stream.Streams$RangeIntSpliterator` |

##### `allocateInstance` (`java.lang.invoke.DirectMethodHandle`)

|      % | Samples | Caller             | Location                                     |
| -----: | ------: | ------------------ | -------------------------------------------- |
| 100.0% |       2 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       2 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 50.0% |       1 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |
| 50.0% |       1 | `PhaseIFG::effective_degree`       | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 50.0% |       1 | `IntervalWalker::walk_to`        | `<unknown>` |
| 50.0% |       1 | `LinearScan::allocate_registers` | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       2 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseLive::compute` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `ShenandoahBarrierSet::load_reference_barrier` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 50.0% |       1 | `JvmtiExport::post_class_prepare` | `<unknown>` |
| 50.0% |       1 | `Unsafe_Park`                     | `<unknown>` |

##### `ShenandoahHeap::evacuate_object` (`<unknown>`)

|      % | Samples | Caller                                                                                        | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` | `<unknown>` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |       1 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller   | Location                                                  |
| -----: | ------: | -------- | --------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller           | Location                                                  |
| -----: | ------: | ---------------- | --------------------------------------------------------- |
| 100.0% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |       1 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |       1 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8` |

##### `AddINode::Opcode` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `Matcher::Label_Root` | `<unknown>` |

##### `AllocateArrayNode::Opcode` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `CProjNode::is_CFG` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `CastPPNode::Opcode` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `PhaseCCP::transform` | `<unknown>` |

##### `CodeBuffer::relocate_code_to` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `CodeBuffer::copy_code_to` | `<unknown>` |

##### `CompilationPolicy::compile` (`<unknown>`)

|      % | Samples | Caller                                                 | Location    |
| -----: | ------: | ------------------------------------------------------ | ----------- |
| 100.0% |       1 | `InterpreterRuntime::frequency_counter_overflow_inner` | `<unknown>` |

##### `CompilationPolicy::compile_if_required` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       1 | `LinkResolver::runtime_resolve_special_method` | `<unknown>` |

##### `Compile::Init` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       1 | `Compile::Compile` | `<unknown>` |

##### `ConnectionGraph::compute_escape` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       1 | `ConnectionGraph::do_analysis` | `<unknown>` |

##### `GraphBuilder::handle_exception` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `GraphBuilder::append_with_bci` | `<unknown>` |

##### `JVMState::clone_shallow` (`<unknown>`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |       1 | `Parse::do_all_blocks` | `<unknown>` |

##### `ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>::do_object` (`<unknown>`)

|      % | Samples | Caller                                                                                                      | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       1 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       1 | `ShenandoahEvacuationTask::do_work` | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` (`<unknown>`)

|      % | Samples | Caller                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       1 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function              | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 87.7% |   2,706 | `run`                 | `java.util.concurrent.ForkJoinWorkerThread`                |
| 87.6% |   2,705 | `runWorker`           | `java.util.concurrent.ForkJoinPool`                        |
| 68.0% |   2,098 | `scan`                | `java.util.concurrent.ForkJoinPool`                        |
| 67.3% |   2,078 | `doExec`              | `java.util.concurrent.ForkJoinTask`                        |
| 67.3% |   2,078 | `topLevelExec`        | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 67.1% |   2,072 | `compute`             | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 67.1% |   2,072 | `exec`                | `java.util.concurrent.RecursiveTask`                       |
| 65.6% |   2,024 | `awaitDone`           | `java.util.concurrent.ForkJoinTask`                        |
| 65.6% |   2,024 | `join`                | `java.util.concurrent.ForkJoinTask`                        |
| 62.1% |   1,918 | `tryRemoveAndExec`    | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 34.2% |   1,057 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 28.6% |     882 | `__psynch_cvwait`     | `<unknown>`                                                |
| 27.6% |     853 | `park`                | `jdk.internal.misc.Unsafe`                                 |
| 27.5% |     850 | `Unsafe_Park`         | `<unknown>`                                                |
| 27.2% |     841 | `Parker::park`        | `<unknown>`                                                |
| 25.3% |     782 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 24.8% |     766 | `park`                | `java.util.concurrent.locks.LockSupport`                   |
| 20.3% |     627 | `invoke`              | `java.util.concurrent.ForkJoinTask`                        |
| 19.7% |     609 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 19.7% |     609 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                    | Location                                                               |
| ----: | ------: | --------------------------- | ---------------------------------------------------------------------- |
| 67.1% |   2,072 | `compute`                   | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 34.2% |   1,057 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 25.3% |     782 | `findNearestCentroid`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 19.7% |     609 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 19.7% |     609 | `vectorSum`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 13.8% |     426 | `distance`                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 12.9% |     397 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 12.8% |     395 | `computeClusterAverages`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 12.6% |     388 | `average`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 11.9% |     368 | `call`                      | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8` |
| 11.9% |     368 | `lambda$run$0`              | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 10.7% |     331 | `accumulate`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  8.9% |     275 | `collectClusters`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  3.5% |     109 | `launchHarnessClass`        | `org.renaissance.core.Launcher`                                        |
|  3.5% |     109 | `main`                      | `org.renaissance.core.Launcher`                                        |
|  3.5% |     109 | `merge`                     | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  3.5% |     108 | `combineResults`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  3.4% |     106 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`                                        |
|  3.3% |     101 | `accept`                    | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628` |
|  3.3% |     101 | `lambda$merge$7`            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |

##### Native

|     % | Samples | Function                                | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 28.6% |     882 | `__psynch_cvwait`                       | `<unknown>` |
| 27.5% |     850 | `Unsafe_Park`                           | `<unknown>` |
| 27.2% |     841 | `Parker::park`                          | `<unknown>` |
|  8.5% |     261 | `_pthread_start`                        | `<unknown>` |
|  8.5% |     261 | `thread_start`                          | `<unknown>` |
|  8.4% |     260 | `Thread::call_run`                      | `<unknown>` |
|  8.4% |     260 | `thread_native_entry`                   | `<unknown>` |
|  5.5% |     170 | `JavaThread::thread_main_inner`         | `<unknown>` |
|  2.1% |      66 | `forward_copy_longs`                    | `<unknown>` |
|  1.9% |      60 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  1.7% |      52 | `WorkerThread::run`                     | `<unknown>` |
|  1.6% |      49 | `PlatformMonitor::wait`                 | `<unknown>` |
|  1.3% |      39 | `Monitor::wait`                         | `<unknown>` |
|  1.1% |      33 | `__psynch_mutexwait`                    | `<unknown>` |
|  1.1% |      33 | `_pthread_mutex_firstfit_lock_slow`     | `<unknown>` |
|  1.0% |      30 | `ConcurrentGCThread::run`               | `<unknown>` |
|  0.9% |      29 | `__semwait_signal`                      | `<unknown>` |
|  0.9% |      29 | `os::naked_short_sleep`                 | `<unknown>` |
|  0.9% |      28 | `Compiler::compile_method`              | `<unknown>` |
|  0.9% |      28 | `KlassFactory::create_from_stream`      | `<unknown>` |

##### Standard library

|     % | Samples | Function           | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 87.7% |   2,706 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| 87.6% |   2,705 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| 68.0% |   2,098 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| 67.3% |   2,078 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| 67.3% |   2,078 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 67.1% |   2,072 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| 65.6% |   2,024 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| 65.6% |   2,024 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| 62.1% |   1,918 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 27.6% |     853 | `park`             | `jdk.internal.misc.Unsafe`                          |
| 24.8% |     766 | `park`             | `java.util.concurrent.locks.LockSupport`            |
| 20.3% |     627 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
| 19.5% |     603 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                 |
| 12.2% |     376 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| 11.9% |     368 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  4.6% |     143 | `get`              | `java.util.ArrayList`                               |
|  4.3% |     134 | `elementData`      | `java.util.ArrayList`                               |
|  3.4% |     104 | `forEach`          | `java.util.HashMap`                                 |
|  3.3% |     101 | `merge`            | `java.util.HashMap`                                 |
|  3.1% |      97 | `invokeExact_MT`   | `java.lang.invoke.Invokers$Holder`                  |

##### Compiler

|    % | Samples | Function                                   | Location    |
| ---: | ------: | ------------------------------------------ | ----------- |
| 5.4% |     168 | `CompileBroker::compiler_thread_loop`      | `<unknown>` |
| 4.0% |     124 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
| 3.0% |      92 | `C2Compiler::compile_method`               | `<unknown>` |
| 3.0% |      92 | `Compile::Compile`                         | `<unknown>` |
| 1.7% |      54 | `Compile::Code_Gen`                        | `<unknown>` |
| 1.2% |      37 | `CompileQueue::get`                        | `<unknown>` |
| 1.0% |      31 | `PhaseChaitin::Register_Allocate`          | `<unknown>` |
| 0.9% |      28 | `Compilation::Compilation`                 | `<unknown>` |
| 0.9% |      28 | `Compilation::compile_method`              | `<unknown>` |
| 0.9% |      27 | `Compilation::compile_java_method`         | `<unknown>` |
| 0.8% |      25 | `Compile::Optimize`                        | `<unknown>` |
| 0.5% |      16 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
| 0.4% |      12 | `PhaseIdealLoop::PhaseIdealLoop`           | `<unknown>` |
| 0.4% |      11 | `Compilation::emit_lir`                    | `<unknown>` |
| 0.4% |      11 | `PhaseIdealLoop::build_and_optimize`       | `<unknown>` |
| 0.3% |      10 | `Compilation::build_hir`                   | `<unknown>` |
| 0.3% |      10 | `PhaseOutput::Output`                      | `<unknown>` |
| 0.3% |       9 | `Compile::optimize_loops`                  | `<unknown>` |
| 0.3% |       8 | `Matcher::match`                           | `<unknown>` |
| 0.2% |       7 | `LinearScan::do_linear_scan`               | `<unknown>` |

##### Garbage collector

|    % | Samples | Function                                                                                                        | Location    |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 1.0% |      32 | `ShenandoahConcurrentMarkingTask::work`                                                                         | `<unknown>` |
| 1.0% |      32 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>`                                              | `<unknown>` |
| 1.0% |      32 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>`                      | `<unknown>` |
| 1.0% |      30 | `ShenandoahControlThread::run_service`                                                                          | `<unknown>` |
| 0.4% |      12 | `ShenandoahUpdateHeapRefsTask<true>::work`                                                                      | `<unknown>` |
| 0.4% |      12 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>`     | `<unknown>` |
| 0.4% |      12 | `void ShenandoahMark::mark_through_ref<narrowOop>`                                                              | `<unknown>` |
| 0.4% |      12 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>`                             | `<unknown>` |
| 0.2% |       5 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 0.2% |       5 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                                        | `<unknown>` |
| 0.1% |       4 | `ShenandoahCompiledICProtectionBehaviour::lock`                                                                 | `<unknown>` |
| 0.1% |       4 | `ShenandoahEvacuationTask::do_work`                                                                             | `<unknown>` |
| 0.1% |       4 | `ShenandoahEvacuationTask::work`                                                                                | `<unknown>` |
| 0.1% |       4 | `ShenandoahMark::count_liveness`                                                                                | `<unknown>` |
| 0.1% |       4 | `ShenandoahReentrantLock::lock`                                                                                 | `<unknown>` |
| 0.1% |       4 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`                   | `<unknown>` |
| 0.1% |       3 | `ShenandoahMarkBitMap::get_next_marked_addr`                                                                    | `<unknown>` |
| 0.1% |       3 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>`                                              | `<unknown>` |
| 0.1% |       2 | `ShenandoahBarrierSet::load_reference_barrier`                                                                  | `<unknown>` |
| 0.1% |       2 | `ShenandoahHeap::allocate_memory`                                                                               | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   2,705 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,098 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |   2,078 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  92.3% |   1,917 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  30.2% |     627 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
|  17.9% |     371 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   2,078 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |   2,072 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   2,072 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   2,024 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   2,024 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,918 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |   1,057 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 100.0% |   1,057 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 94.4% |     833 | `Parker::park`              | `<unknown>` |
|  5.2% |      46 | `PlatformMonitor::wait`     | `<unknown>` |
|  0.2% |       2 | `PlatformEvent::park`       | `<unknown>` |
|  0.1% |       1 | `PlatformEvent::park_nanos` | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 89.8% |     766 | `park`      | `java.util.concurrent.locks.LockSupport` |
| 10.2% |      87 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     850 | `park` | `jdk.internal.misc.Unsafe` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     841 | `Unsafe_Park` | `<unknown>` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     782 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 67.1% |     514 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
| 32.9% |     252 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 61.4% |     385 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 58.2% |     365 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     609 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
| 100.0% |     609 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     609 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     603 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     426 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     397 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
|  99.5% |     395 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     395 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     388 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     376 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |     368 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     368 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     368 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     331 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     275 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     261 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     260 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     260 | `_pthread_start` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     170 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     168 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 45.5% |      65 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 39.9% |      57 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 14.7% |      21 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |     134 | `get`  | `java.util.ArrayList` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     124 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller | Location                        |
| -----: | ------: | ------ | ------------------------------- |
| 100.0% |     109 | `main` | `org.renaissance.core.Launcher` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Caller           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.1% |     108 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.9% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     108 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 100.0% |     108 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller               | Location                        |
| -----: | ------: | -------------------- | ------------------------------- |
| 100.0% |     106 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     104 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |     101 | `forEach` | `java.util.HashMap` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |     101 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     101 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|     % | Samples | Caller       | Location                                               |
| ----: | ------: | ------------ | ------------------------------------------------------ |
| 95.9% |      93 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor`      |
|  5.2% |       5 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`              |
|  1.0% |       1 | `invokeImpl` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      92 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      92 | `C2Compiler::compile_method` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 84.8% |      56 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 15.2% |      10 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 70.0% |      42 | `copyOf` | `java.util.Arrays`    |
| 20.0% |      12 | `merge`  | `java.util.HashMap`   |
| 10.0% |       6 | `grow`   | `java.util.ArrayList` |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      54 | `Compile::Compile` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      52 | `Thread::call_run` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 79.6% |      39 | `Monitor::wait`                         | `<unknown>` |
| 20.4% |      10 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 94.9% |      37 | `CompileQueue::get`                                | `<unknown>` |
|  2.6% |       1 | `SystemDictionary::resolve_instance_class_or_null` | `<unknown>` |
|  2.6% |       1 | `VMThread::wait_until_executed`                    | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      37 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      33 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

|     % | Samples | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 42.4% |      14 | `Mutex::lock`                         | `<unknown>` |
| 21.2% |       7 | `ThreadCritical::ThreadCritical`      | `<unknown>` |
| 15.2% |       5 | `Mutex::lock_without_safepoint_check` | `<unknown>` |
| 12.1% |       4 | `ShenandoahReentrantLock::lock`       | `<unknown>` |
|  9.1% |       3 | `_pthread_cond_wait`                  | `<unknown>` |

##### `ShenandoahConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      32 | `WorkerThread::run` | `<unknown>` |

##### `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` (`<unknown>`)

|      % | Samples | Caller                                  | Location    |
| -----: | ------: | --------------------------------------- | ----------- |
| 100.0% |      32 | `ShenandoahConcurrentMarkingTask::work` | `<unknown>` |

##### `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` (`<unknown>`)

|      % | Samples | Caller                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |      32 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      31 | `Compile::Code_Gen` | `<unknown>` |

##### `ConcurrentGCThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      30 | `Thread::call_run` | `<unknown>` |

##### `ShenandoahControlThread::run_service` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      30 | `ConcurrentGCThread::run` | `<unknown>` |

##### `__semwait_signal` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      29 | `os::naked_short_sleep` | `<unknown>` |

##### `os::naked_short_sleep` (`<unknown>`)

|     % | Samples | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 96.6% |      28 | `ShenandoahControlThread::run_service`      | `<unknown>` |
|  3.4% |       1 | `SafepointSynchronize::synchronize_threads` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      28 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|     % | Samples | Caller                                               | Location    |
| ----: | ------: | ---------------------------------------------------- | ----------- |
| 85.7% |      24 | `SystemDictionary::resolve_class_from_stream`        | `<unknown>` |
| 10.7% |       3 | `ClassLoader::load_class`                            | `<unknown>` |
|  3.6% |       1 | `SystemDictionary::resolve_hidden_class_from_stream` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      28 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      28 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      27 | `Compilation::compile_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      25 | `Compile::Compile` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 56.3% |       9 | `Compile::optimize_loops`            | `<unknown>` |
| 37.5% |       6 | `Compile::Optimize`                  | `<unknown>` |
|  6.3% |       1 | `ShenandoahBarrierC2Support::expand` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      12 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `ShenandoahUpdateHeapRefsTask<true>::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      12 | `WorkerThread::run` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` (`<unknown>`)

|      % | Samples | Caller                                                                              | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `void ShenandoahMark::mark_through_ref<narrowOop>` (`<unknown>`)

|     % | Samples | Caller                                                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 41.7% |       5 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |
| 33.3% |       4 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                   | `<unknown>` |
| 25.0% |       3 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>`                         | `<unknown>` |

##### `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      12 | `ShenandoahUpdateHeapRefsTask<true>::work` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      11 | `Compilation::compile_java_method` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      10 | `Compilation::compile_java_method` | `<unknown>` |

##### `PhaseOutput::Output` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      10 | `Compile::Code_Gen` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|     % | Samples | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 66.7% |       6 | `Compile::Optimize`                  | `<unknown>` |
| 33.3% |       3 | `ShenandoahBarrierC2Support::expand` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       8 | `Compile::Code_Gen` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |       7 | `Compilation::emit_lir` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                                                      | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       5 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` (`<unknown>`)

|      % | Samples | Caller                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       5 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `ShenandoahCompiledICProtectionBehaviour::lock` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       4 | `CompiledICLocker::CompiledICLocker` | `<unknown>` |

##### `ShenandoahEvacuationTask::do_work` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       4 | `ShenandoahEvacuationTask::work` | `<unknown>` |

##### `ShenandoahEvacuationTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       4 | `WorkerThread::run` | `<unknown>` |

##### `ShenandoahMark::count_liveness` (`<unknown>`)

|      % | Samples | Caller                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       4 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `ShenandoahReentrantLock::lock` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       4 | `ShenandoahCompiledICProtectionBehaviour::lock` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       4 | `ShenandoahEvacuationTask::do_work` | `<unknown>` |

##### `ShenandoahMarkBitMap::get_next_marked_addr` (`<unknown>`)

|     % | Samples | Caller                                                                                                      | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 66.7% |       2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |
| 33.3% |       1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`               | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>` (`<unknown>`)

|      % | Samples | Caller                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       3 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `ShenandoahBarrierSet::load_reference_barrier` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 50.0% |       1 | `JvmtiExport::post_class_prepare` | `<unknown>` |
| 50.0% |       1 | `Unsafe_Park`                     | `<unknown>` |

##### `ShenandoahHeap::allocate_memory` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       2 | `ShenandoahHeap::allocate_new_tlab` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|      % | Samples | Callee             | Location                            |
| -----: | ------: | ------------------ | ----------------------------------- |
| 100.0% |   2,705 | `runWorker`        | `java.util.concurrent.ForkJoinPool` |
|  <0.1% |       1 | `deregisterWorker` | `java.util.concurrent.ForkJoinPool` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 77.6% |   2,098 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| 22.3% |     603 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee             | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
| 99.0% |   2,078 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.1% |       3 | `signalWork`       | `java.util.concurrent.ForkJoinPool`           |
| <0.1% |       1 | `UncommonTrapBlob` | `<unknown>`                                   |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee    | Location                                            |
| ----: | ------: | --------- | --------------------------------------------------- |
| 99.7% |   2,072 | `exec`    | `java.util.concurrent.RecursiveTask`                |
| 17.7% |     368 | `exec`    | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  0.3% |       6 | `setDone` | `java.util.concurrent.ForkJoinTask`                 |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   2,078 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|     % | Samples | Callee            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 97.7% |   2,024 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| 51.0% |   1,057 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 29.4% |     609 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 19.2% |     397 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|  5.2% |     108 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   2,072 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee                     | Location                                      |
| ----: | ------: | -------------------------- | --------------------------------------------- |
| 94.8% |   1,918 | `tryRemoveAndExec`         | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 18.6% |     376 | `helpJoin`                 | `java.util.concurrent.ForkJoinPool`           |
| 12.5% |     252 | `park`                     | `java.util.concurrent.locks.LockSupport`      |
| <0.1% |       1 | `resolve_opt_virtual_call` | `<unknown>`                                   |
| <0.1% |       1 | `wrong_method_stub`        | `<unknown>`                                   |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee         | Location                             |
| -----: | ------: | -------------- | ------------------------------------ |
| 100.0% |   2,024 | `awaitDone`    | `java.util.concurrent.ForkJoinTask`  |
|  <0.1% |       1 | `getRawResult` | `java.util.concurrent.RecursiveTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|     % | Samples | Callee              | Location                            |
| ----: | ------: | ------------------- | ----------------------------------- |
| 99.9% |   1,917 | `doExec`            | `java.util.concurrent.ForkJoinTask` |
|  0.1% |       1 | `wrong_method_stub` | `<unknown>`                         |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |   1,057 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  74.0% |     782 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  26.0% |     275 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 99.6% |     850 | `Unsafe_Park`                         | `<unknown>` |
|  0.1% |       1 | `JavaFrameAnchor::make_walkable`      | `<unknown>` |
|  0.1% |       1 | `java_lang_Thread::set_thread_status` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 98.9% |     841 | `Parker::park`                                 | `<unknown>` |
|  0.5% |       4 | `pthread_jit_write_protect_np`                 | `<unknown>` |
|  0.2% |       2 | `JavaThread::threadObj`                        | `<unknown>` |
|  0.1% |       1 | `ShenandoahBarrierSet::load_reference_barrier` | `<unknown>` |
|  0.1% |       1 | `java_lang_Thread::set_thread_status`          | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 99.0% |     833 | `__psynch_cvwait`             | `<unknown>` |
|  0.6% |       5 | `SafepointMechanism::process` | `<unknown>` |
|  0.1% |       1 | `JavaThread::is_interrupted`  | `<unknown>` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee          | Location                                                   |
| ----: | ------: | --------------- | ---------------------------------------------------------- |
| 54.5% |     426 | `distance`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  8.3% |      65 | `get`           | `java.util.ArrayList`                                      |
|  0.4% |       3 | `zero_blocks`   | `<unknown>`                                                |
|  0.1% |       1 | `SafepointBlob` | `<unknown>`                                                |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     766 | `park` | `jdk.internal.misc.Unsafe` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     627 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Callee            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     609 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 100.0% |     609 | `vectorSum`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee       | Location                                                  |
| ----: | ------: | ------------ | --------------------------------------------------------- |
| 54.4% |     331 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  9.4% |      57 | `get`        | `java.util.ArrayList`                                     |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee              | Location                                 |
| ----: | ------: | ------------------- | ---------------------------------------- |
| 85.2% |     514 | `park`              | `java.util.concurrent.locks.LockSupport` |
| 14.4% |      87 | `parkUntil`         | `java.util.concurrent.locks.LockSupport` |
|  0.3% |       2 | `setCurrentBlocker` | `java.util.concurrent.locks.LockSupport` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|    % | Samples | Callee          | Location           |
| ---: | ------: | --------------- | ------------------ |
| 2.6% |      11 | `doubleValue`   | `java.lang.Double` |
| 1.2% |       5 | `SafepointBlob` | `<unknown>`        |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 99.5% |     395 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 99.5% |     395 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee    | Location                                               |
| ----: | ------: | --------- | ------------------------------------------------------ |
| 98.2% |     388 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  1.8% |       7 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee      | Location                                                  |
| ----: | ------: | ----------- | --------------------------------------------------------- |
| 99.2% |     385 | `invoke`    | `java.util.concurrent.ForkJoinTask`                       |
|  0.5% |       2 | `loadClass` | `java.lang.ClassLoader`                                   |
|  0.3% |       1 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee          | Location                            |
| ----: | ------: | --------------- | ----------------------------------- |
| 98.7% |     371 | `doExec`        | `java.util.concurrent.ForkJoinTask` |
|  1.1% |       4 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8`)

|      % | Samples | Callee         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |     368 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee      | Location                                               |
| ----: | ------: | ----------- | ------------------------------------------------------ |
| 99.2% |     365 | `invoke`    | `java.util.concurrent.ForkJoinTask`                    |
|  0.3% |       1 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  0.3% |       1 | `loadClass` | `java.lang.ClassLoader`                                |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Callee | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     368 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|    % | Samples | Callee          | Location           |
| ---: | ------: | --------------- | ------------------ |
| 6.6% |      22 | `doubleValue`   | `java.lang.Double` |
| 1.8% |       6 | `SafepointBlob` | `<unknown>`        |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee            | Location              |
| ----: | ------: | ----------------- | --------------------- |
| 33.5% |      92 | `add`             | `java.util.ArrayList` |
| 28.7% |      79 | `computeIfAbsent` | `java.util.HashMap`   |
|  7.6% |      21 | `get`             | `java.util.ArrayList` |

##### `_pthread_start` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 99.6% |     260 | `thread_native_entry` | `<unknown>` |
|  0.4% |       1 | `ThreadJavaMain`      | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     261 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 65.4% |     170 | `JavaThread::thread_main_inner` | `<unknown>` |
| 20.0% |      52 | `WorkerThread::run`             | `<unknown>` |
| 11.5% |      30 | `ConcurrentGCThread::run`       | `<unknown>` |
|  1.9% |       5 | `WatcherThread::run`            | `<unknown>` |
|  0.8% |       2 | `VMThread::run`                 | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     260 | `Thread::call_run` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|     % | Samples | Callee                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 98.8% |     168 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|  0.6% |       1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |
|  0.6% |       1 | `ServiceThread::service_thread_entry`                    | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 73.8% |     124 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
| 22.0% |      37 | `CompileQueue::get`                            | `<unknown>` |
|  3.0% |       5 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |
|  0.6% |       1 | `Mutex::lock`                                  | `<unknown>` |
|  0.6% |       1 | `TimeStamp::update`                            | `<unknown>` |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Callee        | Location              |
| ----: | ------: | ------------- | --------------------- |
| 93.7% |     134 | `elementData` | `java.util.ArrayList` |
|  6.3% |       9 | `checkIndex`  | `java.util.Objects`   |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 74.2% |      92 | `C2Compiler::compile_method`  | `<unknown>` |
| 22.6% |      28 | `Compiler::compile_method`    | `<unknown>` |
|  2.4% |       3 | `CompilationLog::log_compile` | `<unknown>` |
|  0.8% |       1 | `TraceTime::~TraceTime`       | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                      | Location                            |
| ----: | ------: | --------------------------- | ----------------------------------- |
| 97.2% |     106 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`     |
|  0.9% |       1 | `create`                    | `org.renaissance.core.ModuleLoader` |
|  0.9% |       1 | `createScratchRoot`         | `org.renaissance.core.Launcher`     |
|  0.9% |       1 | `getKeepScratch`            | `org.renaissance.core.Launcher`     |

##### `main` (`org.renaissance.core.Launcher`)

|      % | Samples | Callee               | Location                        |
| -----: | ------: | -------------------- | ------------------------------- |
| 100.0% |     109 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee               | Location                           |
| ----: | ------: | -------------------- | ---------------------------------- |
| 95.4% |     104 | `forEach`            | `java.util.HashMap`                |
|  3.7% |       4 | `<init>`             | `java.util.HashMap`                |
|  0.9% |       1 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     108 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 100.0% |     108 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                       | Location                            |
| ----: | ------: | ---------------------------- | ----------------------------------- |
| 87.7% |      93 | `invoke`                     | `java.lang.reflect.Method`          |
| 12.3% |      13 | `createClassLoaderForModule` | `org.renaissance.core.ModuleLoader` |

##### `forEach` (`java.util.HashMap`)

|     % | Samples | Callee   | Location                                                               |
| ----: | ------: | -------- | ---------------------------------------------------------------------- |
| 97.1% |     101 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     101 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Callee  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |     101 | `merge` | `java.util.HashMap` |

##### `merge` (`java.util.HashMap`)

|     % | Samples | Callee                                  | Location                                                               |
| ----: | ------: | --------------------------------------- | ---------------------------------------------------------------------- |
| 65.3% |      66 | `apply`                                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3870` |
| 12.9% |      13 | `zero_blocks`                           | `<unknown>`                                                            |
| 11.9% |      12 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`                                                            |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|     % | Samples | Callee             | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 95.9% |      93 | `invoke`           | `java.lang.invoke.LambdaForm$MH.0x000000d801009800` |
|  4.1% |       4 | `invokeStatic`     | `java.lang.invoke.DirectMethodHandle$Holder`        |
|  1.0% |       1 | `delegate`         | `java.lang.invoke.DelegatingMethodHandle$Holder`    |
|  1.0% |       1 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder`        |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      92 | `Compile::Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 58.7% |      54 | `Compile::Code_Gen`         | `<unknown>` |
| 27.2% |      25 | `Compile::Optimize`         | `<unknown>` |
|  9.8% |       9 | `ParseGenerator::generate`  | `<unknown>` |
|  2.2% |       2 | `CallGenerator::for_inline` | `<unknown>` |
|  1.1% |       1 | `Compile::Init`             | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 93.3% |      56 | `forward_copy_longs` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 57.4% |      31 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| 18.5% |      10 | `PhaseOutput::Output`             | `<unknown>` |
| 14.8% |       8 | `Matcher::match`                  | `<unknown>` |
|  9.3% |       5 | `PhaseCFG::do_global_code_motion` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 61.5% |      32 | `ShenandoahConcurrentMarkingTask::work`            | `<unknown>` |
| 23.1% |      12 | `ShenandoahUpdateHeapRefsTask<true>::work`         | `<unknown>` |
|  7.7% |       4 | `ShenandoahEvacuationTask::work`                   | `<unknown>` |
|  5.8% |       3 | `semaphore_wait_trap`                              | `<unknown>` |
|  1.9% |       1 | `ShenandoahConcurrentNMethodIterator::nmethods_do` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 93.9% |      46 | `__psynch_cvwait`    | `<unknown>` |
|  6.1% |       3 | `_pthread_cond_wait` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|      % | Samples | Callee                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      39 | `PlatformMonitor::wait` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Callee          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      37 | `Monitor::wait` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

|      % | Samples | Callee               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      33 | `__psynch_mutexwait` | `<unknown>` |

##### `ShenandoahConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Callee                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |      32 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` (`<unknown>`)

|      % | Samples | Callee                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |      32 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` (`<unknown>`)

|     % | Samples | Callee                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 15.6% |       5 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` | `<unknown>` |
| 15.6% |       5 | `void ShenandoahMark::mark_through_ref<narrowOop>`                       | `<unknown>` |
| 12.5% |       4 | `ShenandoahMark::count_liveness`                                         | `<unknown>` |
|  9.4% |       3 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>`       | `<unknown>` |
|  6.3% |       2 | `ClassLoaderData::oops_do`                                               | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 22.6% |       7 | `PhaseChaitin::build_ifg_physical`         | `<unknown>` |
| 16.1% |       5 | `PhaseChaitin::Split`                      | `<unknown>` |
| 16.1% |       5 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
|  9.7% |       3 | `PhaseChaitin::gather_lrg_masks`           | `<unknown>` |
|  9.7% |       3 | `PhaseLive::compute`                       | `<unknown>` |

##### `ConcurrentGCThread::run` (`<unknown>`)

|      % | Samples | Callee                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |      30 | `ShenandoahControlThread::run_service` | `<unknown>` |

##### `ShenandoahControlThread::run_service` (`<unknown>`)

|     % | Samples | Callee                                                     | Location    |
| ----: | ------: | ---------------------------------------------------------- | ----------- |
| 93.3% |      28 | `os::naked_short_sleep`                                    | `<unknown>` |
|  3.3% |       1 | `ShenandoahControlThread::service_concurrent_normal_cycle` | `<unknown>` |
|  3.3% |       1 | `ShenandoahHeap::entry_uncommit`                           | `<unknown>` |

##### `os::naked_short_sleep` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      29 | `__semwait_signal` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      28 | `Compilation::Compilation` | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 85.7% |      24 | `ClassFileParser::ClassFileParser`       | `<unknown>` |
| 14.3% |       4 | `ClassFileParser::create_instance_klass` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      28 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 96.4% |      27 | `Compilation::compile_java_method` | `<unknown>` |
|  3.6% |       1 | `ciEnv::register_method`           | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 40.7% |      11 | `Compilation::emit_lir`       | `<unknown>` |
| 37.0% |      10 | `Compilation::build_hir`      | `<unknown>` |
| 22.2% |       6 | `Compilation::emit_code_body` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 24.0% |       6 | `Compile::optimize_loops`                 | `<unknown>` |
| 24.0% |       6 | `PhaseIdealLoop::optimize`                | `<unknown>` |
| 16.0% |       4 | `ShenandoahBarrierSetC2::expand_barriers` | `<unknown>` |
|  8.0% |       2 | `PhaseCCP::do_transform`                  | `<unknown>` |
|  8.0% |       2 | `PhaseIterGVN::optimize`                  | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 75.0% |      12 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| 18.8% |       3 | `PhaseIterGVN::optimize`         | `<unknown>` |
|  6.3% |       1 | `Chunk::next_chop`               | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 91.7% |      11 | `PhaseIdealLoop::build_and_optimize`           | `<unknown>` |
|  8.3% |       1 | `PhaseIdealLoop::eliminate_useless_predicates` | `<unknown>` |

##### `ShenandoahUpdateHeapRefsTask<true>::work` (`<unknown>`)

|      % | Samples | Callee                                                                              | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` (`<unknown>`)

|     % | Samples | Callee                                                                                                          | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 41.7% |       5 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 16.7% |       2 | `ShenandoahMarkBitMap::get_next_marked_addr`                                                                    | `<unknown>` |
|  8.3% |       1 | `ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>::do_object`                                      | `<unknown>` |

##### `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` (`<unknown>`)

|      % | Samples | Callee                                                                                                      | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 63.6% |       7 | `LinearScan::do_linear_scan` | `<unknown>` |
| 36.4% |       4 | `BlockList::iterate_forward` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 36.4% |       4 | `PhaseIdealLoop::build_loop_late`  | `<unknown>` |
| 27.3% |       3 | `PhaseIdealLoop::build_loop_early` | `<unknown>` |
|  9.1% |       1 | `CProjNode::is_CFG`                | `<unknown>` |
|  9.1% |       1 | `IdealLoopTree::iteration_split`   | `<unknown>` |
|  9.1% |       1 | `PhaseIdealLoop::Dominators`       | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 60.0% |       6 | `IR::IR`                                     | `<unknown>` |
| 20.0% |       2 | `IR::eliminate_null_checks`                  | `<unknown>` |
| 10.0% |       1 | `GlobalValueNumbering::GlobalValueNumbering` | `<unknown>` |
| 10.0% |       1 | `IR::compute_use_counts`                     | `<unknown>` |

##### `PhaseOutput::Output` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 40.0% |       4 | `Scheduling::DoScheduling`          | `<unknown>` |
| 20.0% |       2 | `PhaseOutput::BuildOopMaps`         | `<unknown>` |
| 20.0% |       2 | `PhaseOutput::fill_buffer`          | `<unknown>` |
| 10.0% |       1 | `PhaseOutput::estimate_buffer_size` | `<unknown>` |
| 10.0% |       1 | `PhaseOutput::init_buffer`          | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       9 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|     % | Samples | Callee                 | Location    |
| ----: | ------: | ---------------------- | ----------- |
| 87.5% |       7 | `Matcher::xform`       | `<unknown>` |
| 12.5% |       1 | `Matcher::find_shared` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 57.1% |       4 | `LinearScan::allocate_registers` | `<unknown>` |
| 28.6% |       2 | `LinearScan::resolve_data_flow`  | `<unknown>` |
| 14.3% |       1 | `LinearScan::assign_reg_num`     | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` (`<unknown>`)

|     % | Samples | Callee                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 80.0% |       4 | `void ShenandoahMark::mark_through_ref<narrowOop>` | `<unknown>` |

##### `ShenandoahCompiledICProtectionBehaviour::lock` (`<unknown>`)

|      % | Samples | Callee                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       4 | `ShenandoahReentrantLock::lock` | `<unknown>` |

##### `ShenandoahEvacuationTask::do_work` (`<unknown>`)

|      % | Samples | Callee                                                                                        | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       4 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` | `<unknown>` |

##### `ShenandoahEvacuationTask::work` (`<unknown>`)

|      % | Samples | Callee                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       4 | `ShenandoahEvacuationTask::do_work` | `<unknown>` |

##### `ShenandoahReentrantLock::lock` (`<unknown>`)

|      % | Samples | Callee                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       4 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` (`<unknown>`)

|     % | Samples | Callee                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 50.0% |       2 | `ShenandoahHeap::evacuate_object`            | `<unknown>` |
| 25.0% |       1 | `ShenandoahMarkBitMap::get_next_marked_addr` | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>` (`<unknown>`)

|      % | Samples | Callee                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% |       3 | `void ShenandoahMark::mark_through_ref<narrowOop>` | `<unknown>` |

##### `ShenandoahHeap::allocate_memory` (`<unknown>`)

|      % | Samples | Callee                                               | Location    |
| -----: | ------: | ---------------------------------------------------- | ----------- |
| 100.0% |       2 | `void ShenandoahLock::contended_lock_internal<true>` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 16.3% |     504 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.8% |      86 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  2.6% |      80 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  2.4% |      73 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.0% |      61 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.9% |      60 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  1.7% |      53 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  1.7% |      52 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.5% |      47 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.5% |      46 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.3% |      39 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.1% |      35 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.1% |      34 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  1.0% |      32 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  1.0% |      30 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.9% |      28 | `__semwait_signal` ← `os::naked_short_sleep` ← `ShenandoahControlThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.9% |      28 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.9% |      27 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.8% |      24 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.7% |      22 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
