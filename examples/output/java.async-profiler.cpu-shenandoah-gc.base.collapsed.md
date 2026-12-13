# Sampling profile

Collected 3,026 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Native            | 39.4% |   1,192 |
| Ours              | 36.5% |   1,106 |
| Standard library  | 15.4% |     466 |
| JIT               |  4.8% |     144 |
| Garbage collector |  2.2% |      67 |
| Compiler          |  1.7% |      51 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2,709 samples (89.5%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 2,709 samples (89.5%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── 2,219 samples (73.3%) scan
│       │   └── 2,205 samples (72.9%) topLevelExec at java.util.concurrent.ForkJoinPool$WorkQueue
│       │       └── 2,203 samples (72.8%) doExec at java.util.concurrent.ForkJoinTask
│       │           ├── … 2,181 samples (72.1%) exec at java.util.concurrent.RecursiveTask
│       │           │   └── 2,179 samples (72.0%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │           │       ├── 989 samples (32.7%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │           │       │   ├── … 654 samples (21.6%, self 8.5%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │           │       │   │   ├── 324 samples (10.7%, self 10.1%) distance
│       │           │       │   │   │   └── 16 samples (0.5%) doubleValue at java.lang.Double
│       │           │       │   │   └── 74 samples (2.4%) 3 more callees, led by (2.2%) get at java.util.ArrayList
│       │           │       │   └── … 334 samples (11.0%, self 2.6%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │           │       │       ├── 132 samples (4.4%, self 2.3%) add at java.util.ArrayList
│       │           │       │       │   └── … 62 samples (2.0%, self 0.9%) grow at java.util.ArrayList
│       │           │       │       │       └── … 29 samples (1.0%) zero_blocks
│       │           │       │       ├── 102 samples (3.4%, self 2.9%) computeIfAbsent at java.util.HashMap
│       │           │       │       └── 22 samples (0.7%) 3 more callees, led by (0.7%) get at java.util.ArrayList
│       │           │       ├── 548 samples (18.1%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │           │       │   └── … 547 samples (18.1%, self 5.5%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │           │       │       ├── 314 samples (10.4%, self 9.5%) accumulate
│       │           │       │       │   └── 27 samples (0.9%, self 1.4% globally) doubleValue at java.lang.Double
│       │           │       │       └── 66 samples (2.2%) get at java.util.ArrayList
│       │           │       │           └── 66 samples (2.2%, self 4.8% globally) elementData
│       │           │       ├── … 312 samples (10.3%) merge at java.util.HashMap
│       │           │       │   ├── 178 samples (5.9%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186798
│       │           │       │   │   └── 178 samples (5.9%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │           │       │   │       ├── 89 samples (2.9%) addAll at java.util.ArrayList …
│       │           │       │   │       └── … 77 samples (2.5%, self 5.5% globally) forward_copy_longs
│       │           │       │   ├── 107 samples (3.5%, self 4.7% globally) zero_blocks
│       │           │       │   └── 20 samples (0.7%) 2 more callees, led by (0.6%) arrayof_oop_disjoint_arraycopy_uninit
│       │           │       └── 321 samples (10.6%) 8 more callees, led by (9.4%) join at java.util.concurrent.ForkJoinTask
│       │           └── … 15 samples (0.5%, self 1.4% globally) __psynch_cvsignal
│       └── 487 samples (16.1%) awaitWork
│           ├── … 429 samples (14.2%, self 25.7% globally) __psynch_cvwait
│           └── 48 samples (1.6%) 2 more callees, led by (1.5%) parkUntil at java.util.concurrent.locks.LockSupport
├── … 264 samples (8.7%) Thread::call_run
│   ├── … 69 samples (2.3%) __semwait_signal
│   └── 194 samples (6.4%) 5 more callees, led by (3.0%) JavaThread::thread_main_inner
└── 52 samples (1.7%) 7 more root frames, led by (1.4%) main at org.renaissance.core.Launcher
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                                                                        | Location                                                   |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 25.7% |     778 | `__psynch_cvwait`                                                                                               | `<unknown>`                                                |
| 10.1% |     307 | `distance`                                                                                                      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  9.5% |     286 | `accumulate`                                                                                                    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  8.5% |     256 | `findNearestCentroid`                                                                                           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.5% |     166 | `vectorSum`                                                                                                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  5.5% |     165 | `forward_copy_longs`                                                                                            | `<unknown>`                                                |
|  4.8% |     144 | `elementData`                                                                                                   | `java.util.ArrayList`                                      |
|  4.7% |     141 | `zero_blocks`                                                                                                   | `<unknown>`                                                |
|  2.9% |      87 | `computeIfAbsent`                                                                                               | `java.util.HashMap`                                        |
|  2.6% |      78 | `collectClusters`                                                                                               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.4% |      72 | `__semwait_signal`                                                                                              | `<unknown>`                                                |
|  2.3% |      70 | `add`                                                                                                           | `java.util.ArrayList`                                      |
|  1.4% |      43 | `doubleValue`                                                                                                   | `java.lang.Double`                                         |
|  1.4% |      41 | `__psynch_cvsignal`                                                                                             | `<unknown>`                                                |
|  0.9% |      26 | `grow`                                                                                                          | `java.util.ArrayList`                                      |
|  0.6% |      19 | `void ShenandoahMark::mark_through_ref<narrowOop>`                                                              | `<unknown>`                                                |
|  0.4% |      13 | `__bzero`                                                                                                       | `<unknown>`                                                |
|  0.4% |      13 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>`                                                |
|  0.3% |      10 | `__psynch_mutexwait`                                                                                            | `<unknown>`                                                |
|  0.3% |      10 | `arrayof_oop_disjoint_arraycopy_uninit`                                                                         | `<unknown>`                                                |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                                                                                                                                 | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 25.7% |     778 | `__psynch_cvwait`                                                                                                                                        | `<unknown>` |
|  5.5% |     165 | `forward_copy_longs`                                                                                                                                     | `<unknown>` |
|  2.4% |      72 | `__semwait_signal`                                                                                                                                       | `<unknown>` |
|  1.4% |      41 | `__psynch_cvsignal`                                                                                                                                      | `<unknown>` |
|  0.4% |      13 | `__bzero`                                                                                                                                                | `<unknown>` |
|  0.3% |      10 | `__psynch_mutexwait`                                                                                                                                     | `<unknown>` |
|  0.3% |      10 | `arrayof_oop_disjoint_arraycopy_uninit`                                                                                                                  | `<unknown>` |
|  0.2% |       7 | `pthread_jit_write_protect_np`                                                                                                                           | `<unknown>` |
|  0.2% |       7 | `semaphore_wait_trap`                                                                                                                                    | `<unknown>` |
|  0.2% |       5 | `Unsafe_Park`                                                                                                                                            | `<unknown>` |
|  0.2% |       5 | `inflate_fast`                                                                                                                                           | `<unknown>` |
|  0.1% |       4 | `InstanceKlass::find_method_index`                                                                                                                       | `<unknown>` |
|  0.1% |       3 | `ObjArrayAllocator::initialize`                                                                                                                          | `<unknown>` |
|  0.1% |       3 | `_tlv_get_addr`                                                                                                                                          | `<unknown>` |
|  0.1% |       2 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
|  0.1% |       2 | `Klass::check_array_allocation_length`                                                                                                                   | `<unknown>` |
|  0.1% |       2 | `ObjAllocator::initialize`                                                                                                                               | `<unknown>` |
|  0.1% |       2 | `Parker::park`                                                                                                                                           | `<unknown>` |
|  0.1% |       2 | `__mmap`                                                                                                                                                 | `<unknown>` |
|  0.1% |       2 | `_platform_memset`                                                                                                                                       | `<unknown>` |

##### Ours

|     % | Samples | Function                | Location                                                   |
| ----: | ------: | ----------------------- | ---------------------------------------------------------- |
| 10.1% |     307 | `distance`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  9.5% |     286 | `accumulate`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  8.5% |     256 | `findNearestCentroid`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.5% |     166 | `vectorSum`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  2.6% |      78 | `collectClusters`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.1% |       4 | `createSubtask`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.1% |       2 | `add`                   | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  0.1% |       2 | `createSubtask`         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  0.1% |       2 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| <0.1% |       1 | `lambda$merge$6`        | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| <0.1% |       1 | `lambda$run$0`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| <0.1% |       1 | `merge`                 | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### Standard library

|    % | Samples | Function             | Location                                      |
| ---: | ------: | -------------------- | --------------------------------------------- |
| 4.8% |     144 | `elementData`        | `java.util.ArrayList`                         |
| 2.9% |      87 | `computeIfAbsent`    | `java.util.HashMap`                           |
| 2.3% |      70 | `add`                | `java.util.ArrayList`                         |
| 1.4% |      43 | `doubleValue`        | `java.lang.Double`                            |
| 0.9% |      26 | `grow`               | `java.util.ArrayList`                         |
| 0.3% |       9 | `checkIndex`         | `java.util.Objects`                           |
| 0.3% |       8 | `helpJoin`           | `java.util.concurrent.ForkJoinPool`           |
| 0.2% |       7 | `hash`               | `java.util.HashMap`                           |
| 0.2% |       7 | `merge`              | `java.util.HashMap`                           |
| 0.1% |       4 | `newNode`            | `java.util.HashMap`                           |
| 0.1% |       3 | `getAndBitwiseOrInt` | `jdk.internal.misc.Unsafe`                    |
| 0.1% |       3 | `runWorker`          | `java.util.concurrent.ForkJoinPool`           |
| 0.1% |       3 | `tryRemoveAndExec`   | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 0.1% |       2 | `<init>`             | `java.util.stream.AbstractPipeline`           |
| 0.1% |       2 | `awaitDone`          | `java.util.concurrent.ForkJoinTask`           |
| 0.1% |       2 | `copyOf`             | `java.util.Arrays`                            |
| 0.1% |       2 | `exec`               | `java.util.concurrent.RecursiveTask`          |
| 0.1% |       2 | `getAndSetAccess`    | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 0.1% |       2 | `getRawResult`       | `java.util.concurrent.RecursiveTask`          |
| 0.1% |       2 | `nextNode`           | `java.util.HashMap$HashIterator`              |

##### JIT

|     % | Samples | Function                 | Location    |
| ----: | ------: | ------------------------ | ----------- |
|  4.7% |     141 | `zero_blocks`            | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xba)` | `<unknown>` |
| <0.1% |       1 | `itable stub`            | `<unknown>` |
| <0.1% |       1 | `vtable stub`            | `<unknown>` |

##### Garbage collector

|     % | Samples | Function                                                                                                        | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
|  0.6% |      19 | `void ShenandoahMark::mark_through_ref<narrowOop>`                                                              | `<unknown>` |
|  0.4% |      13 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
|  0.2% |       7 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>`                      | `<unknown>` |
|  0.2% |       5 | `ShenandoahMarkBitMap::get_next_marked_addr`                                                                    | `<unknown>` |
|  0.1% |       4 | `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`       | `<unknown>` |
|  0.1% |       4 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                                        | `<unknown>` |
|  0.1% |       3 | `ShenandoahMark::count_liveness`                                                                                | `<unknown>` |
|  0.1% |       2 | `ShenandoahBarrierSet::load_reference_barrier`                                                                  | `<unknown>` |
|  0.1% |       2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`                   | `<unknown>` |
| <0.1% |       1 | `ShenandoahHeap::evacuate_object`                                                                               | `<unknown>` |
| <0.1% |       1 | `ShenandoahIsNMethodAliveClosure::do_nmethod`                                                                   | `<unknown>` |
| <0.1% |       1 | `ShenandoahIsUnloadingBehaviour::has_dead_oop`                                                                  | `<unknown>` |
| <0.1% |       1 | `ShenandoahMonitoringSupport::update_counters`                                                                  | `<unknown>` |
| <0.1% |       1 | `ShenandoahNMethod::detect_reloc_oops`                                                                          | `<unknown>` |
| <0.1% |       1 | `ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>::do_object`                                      | `<unknown>` |
| <0.1% |       1 | `ShenandoahReentrantLock::lock`                                                                                 | `<unknown>` |
| <0.1% |       1 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### Compiler

|     % | Samples | Function                                    | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
|  0.1% |       3 | `PhaseLive::add_liveout`                    | `<unknown>` |
|  0.1% |       2 | `GraphBuilder::invoke`                      | `<unknown>` |
| <0.1% |       1 | `AndINode::Opcode`                          | `<unknown>` |
| <0.1% |       1 | `CProjNode::is_CFG`                         | `<unknown>` |
| <0.1% |       1 | `Compile::call_generator`                   | `<unknown>` |
| <0.1% |       1 | `Compile::disconnect_useless_nodes`         | `<unknown>` |
| <0.1% |       1 | `Compile::find_alias_type`                  | `<unknown>` |
| <0.1% |       1 | `IndexSet::lrg_union`                       | `<unknown>` |
| <0.1% |       1 | `IndexSetIterator::advance_and_next`        | `<unknown>` |
| <0.1% |       1 | `LIR_Op2::emit_code`                        | `<unknown>` |
| <0.1% |       1 | `LinearScan::build_intervals`               | `<unknown>` |
| <0.1% |       1 | `LinearScanWalker::alloc_free_reg`          | `<unknown>` |
| <0.1% |       1 | `MachNode::Opcode`                          | `<unknown>` |
| <0.1% |       1 | `MachProjNode::bottom_type`                 | `<unknown>` |
| <0.1% |       1 | `MacroAssembler::decode_klass_not_null`     | `<unknown>` |
| <0.1% |       1 | `MacroAssembler::pd_patch_instruction_size` | `<unknown>` |
| <0.1% |       1 | `Matcher::Label_Root`                       | `<unknown>` |
| <0.1% |       1 | `Node::add_req`                             | `<unknown>` |
| <0.1% |       1 | `Node_Array::insert`                        | `<unknown>` |
| <0.1% |       1 | `Node_Array::remove`                        | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 94.1% |     732 | `Parker::park`          | `<unknown>` |
|  5.9% |      46 | `PlatformMonitor::wait` | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     307 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     286 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     256 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     166 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 92.1% |     152 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  7.9% |      13 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |     144 | `get`  | `java.util.ArrayList` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 75.9% |     107 | `merge`               | `java.util.HashMap`                                        |
| 20.6% |      29 | `grow`                | `java.util.ArrayList`                                      |
|  3.5% |       5 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      87 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      78 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__semwait_signal` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 97.2% |      70 | `os::naked_short_sleep`     | `<unknown>` |
|  2.8% |       2 | `os::naked_short_nanosleep` | `<unknown>` |

##### `add` (`java.util.ArrayList`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 95.7% |      67 | `add`             | `java.util.ArrayList`                                      |
|  4.3% |       3 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `doubleValue` (`java.lang.Double`)

|     % | Samples | Caller       | Location                                                   |
| ----: | ------: | ------------ | ---------------------------------------------------------- |
| 62.8% |      27 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 37.2% |      16 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      41 | `Unsafe_Unpark` | `<unknown>` |

##### `grow` (`java.util.ArrayList`)

|     % | Samples | Caller | Location              |
| ----: | ------: | ------ | --------------------- |
| 88.5% |      23 | `grow` | `java.util.ArrayList` |
| 11.5% |       3 | `add`  | `java.util.ArrayList` |

##### `void ShenandoahMark::mark_through_ref<narrowOop>` (`<unknown>`)

|     % | Samples | Caller                                                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 47.4% |       9 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                   | `<unknown>` |
| 47.4% |       9 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |
|  5.3% |       1 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>`                         | `<unknown>` |

##### `__bzero` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      13 | `MemAllocator::allocate` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                                                      | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      13 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      10 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 40.0% |       4 | `grow`   | `java.util.ArrayList` |
| 30.0% |       3 | `copyOf` | `java.util.Arrays`    |
| 30.0% |       3 | `merge`  | `java.util.HashMap`   |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       9 | `get`  | `java.util.ArrayList` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       8 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller          | Location    |
| ----: | ------: | --------------- | ----------- |
| 57.1% |       4 | `JVM_IHashCode` | `<unknown>` |
| 42.9% |       3 | `Unsafe_Park`   | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 85.7% |       6 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
| 14.3% |       1 | `WorkerThread::run`              | `<unknown>` |

##### `hash` (`java.util.HashMap`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |       7 | `computeIfAbsent` | `java.util.HashMap` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |       7 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` (`<unknown>`)

|      % | Samples | Caller                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |       7 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |       5 | `park` | `jdk.internal.misc.Unsafe` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       5 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `ShenandoahMarkBitMap::get_next_marked_addr` (`<unknown>`)

|     % | Samples | Caller                                                                                                      | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 60.0% |       3 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |
| 40.0% |       2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`               | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 75.0% |       3 | `InstanceKlass::find_method`            | `<unknown>` |
| 25.0% |       1 | `InstanceKlass::uncached_lookup_method` | `<unknown>` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       4 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `newNode` (`java.util.HashMap`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |       4 | `computeIfAbsent` | `java.util.HashMap` |

##### `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |       4 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` (`<unknown>`)

|      % | Samples | Caller                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       4 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 66.7% |       2 | `MemAllocator::allocate`        | `<unknown>` |
| 33.3% |       1 | `CollectedHeap::array_allocate` | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|     % | Samples | Caller                                                                                        | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
| 33.3% |       1 | `CatchNode::CatchNode`                                                                        | `<unknown>` |
| 33.3% |       1 | `Matcher::xform`                                                                              | `<unknown>` |
| 33.3% |       1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` | `<unknown>` |

##### `getAndBitwiseOrInt` (`jdk.internal.misc.Unsafe`)

|      % | Samples | Caller                  | Location                            |
| -----: | ------: | ----------------------- | ----------------------------------- |
| 100.0% |       3 | `getAndBitwiseOrStatus` | `java.util.concurrent.ForkJoinTask` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       3 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       3 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `ShenandoahMark::count_liveness` (`<unknown>`)

|     % | Samples | Caller                                                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 66.7% |       2 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |
| 33.3% |       1 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>`                         | `<unknown>` |

##### `PhaseLive::add_liveout` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |       3 | `PhaseLive::compute` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 50.0% |       1 | `DebugInformationRecorder::describe_scope`         | `<unknown>` |
| 50.0% |       1 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |

##### `Klass::check_array_allocation_length` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       2 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `ObjAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       2 | `MemAllocator::allocate` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |       2 | `Unsafe_Park` | `<unknown>` |

##### `__mmap` (`<unknown>`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |       2 | `os::pd_commit_memory` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 50.0% |       1 | `MemAllocator::allocate` | `<unknown>` |
| 50.0% |       1 | `MethodData::allocate`   | `<unknown>` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller           | Location                                                  |
| -----: | ------: | ---------------- | --------------------------------------------------------- |
| 100.0% |       2 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       2 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001125b10` |

##### `<init>` (`java.util.stream.AbstractPipeline`)

|      % | Samples | Caller   | Location                             |
| -----: | ------: | -------- | ------------------------------------ |
| 100.0% |       2 | `<init>` | `java.util.stream.ReferencePipeline` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       2 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 50.0% |       1 | `grow`    | `java.util.ArrayList` |
| 50.0% |       1 | `toArray` | `java.util.ArrayList` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |       2 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `getAndSetAccess` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                                      |
| -----: | ------: | ------ | --------------------------------------------- |
| 100.0% |       2 | `push` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `getRawResult` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       2 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `nextNode` (`java.util.HashMap$HashIterator`)

|      % | Samples | Caller | Location                          |
| -----: | ------: | ------ | --------------------------------- |
| 100.0% |       2 | `next` | `java.util.HashMap$EntryIterator` |

##### `ShenandoahBarrierSet::load_reference_barrier` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 50.0% |       1 | `AccessInternal::PostRuntimeDispatch<ShenandoahBarrierSet::AccessBarrier<548964ull, ShenandoahBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
| 50.0% |       1 | `Unsafe_Park`                                                                                                                                                              | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       2 | `ShenandoahEvacuationTask::do_work` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       2 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186798` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |       1 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001183398` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `itable stub` (`<unknown>`)

|      % | Samples | Caller   | Location                           |
| -----: | ------: | -------- | ---------------------------------- |
| 100.0% |       1 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `vtable stub` (`<unknown>`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `ShenandoahHeap::evacuate_object` (`<unknown>`)

|      % | Samples | Caller                                                                                        | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` | `<unknown>` |

##### `ShenandoahIsNMethodAliveClosure::do_nmethod` (`<unknown>`)

|      % | Samples | Caller                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% |       1 | `ShenandoahConcurrentNMethodIterator::nmethods_do` | `<unknown>` |

##### `ShenandoahIsUnloadingBehaviour::has_dead_oop` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `IsUnloadingBehaviour::is_unloading` | `<unknown>` |

##### `ShenandoahMonitoringSupport::update_counters` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |       1 | `WatcherThread::run` | `<unknown>` |

##### `ShenandoahNMethod::detect_reloc_oops` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       1 | `ShenandoahNMethod::for_nmethod` | `<unknown>` |

##### `ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>::do_object` (`<unknown>`)

|      % | Samples | Caller                                                                                                      | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |

##### `ShenandoahReentrantLock::lock` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       1 | `ShenandoahIsUnloadingBehaviour::has_dead_oop` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                              | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `AndINode::Opcode` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `CProjNode::is_CFG` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |       1 | `NTarjan::DFS` | `<unknown>` |

##### `Compile::call_generator` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       1 | `Parse::do_call` | `<unknown>` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `Compile::find_alias_type` (`<unknown>`)

|      % | Samples | Caller                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |       1 | `LibraryCallKit::inline_unsafe_access` | `<unknown>` |

##### `IndexSet::lrg_union` (`<unknown>`)

|      % | Samples | Caller                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseConservativeCoalesce::copy_copy` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `LIR_Op2::emit_code` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `LIR_Assembler::emit_code` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `LinearScanWalker::alloc_free_reg` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `MachNode::Opcode` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `MachProjNode::bottom_type` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       1 | `Node::needs_anti_dependence_check` | `<unknown>` |

##### `MacroAssembler::decode_klass_not_null` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `MacroAssembler::load_klass` | `<unknown>` |

##### `MacroAssembler::pd_patch_instruction_size` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       1 | `CompiledDirectStaticCall::set_to_interpreted` | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `Matcher::match_tree` | `<unknown>` |

##### `Node::add_req` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `MergeMemNode::iteration_setup` | `<unknown>` |

##### `Node_Array::insert` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::insert_proj` | `<unknown>` |

##### `Node_Array::remove` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `Scheduling::AddNodeToBundle` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function              | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 89.5% |   2,709 | `run`                 | `java.util.concurrent.ForkJoinWorkerThread`                |
| 89.5% |   2,709 | `runWorker`           | `java.util.concurrent.ForkJoinPool`                        |
| 73.3% |   2,219 | `scan`                | `java.util.concurrent.ForkJoinPool`                        |
| 72.9% |   2,205 | `topLevelExec`        | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 72.8% |   2,203 | `doExec`              | `java.util.concurrent.ForkJoinTask`                        |
| 72.4% |   2,190 | `exec`                | `java.util.concurrent.RecursiveTask`                       |
| 72.3% |   2,188 | `compute`             | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 68.1% |   2,061 | `awaitDone`           | `java.util.concurrent.ForkJoinTask`                        |
| 68.1% |   2,061 | `join`                | `java.util.concurrent.ForkJoinTask`                        |
| 64.4% |   1,950 | `tryRemoveAndExec`    | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 32.7% |     989 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 25.7% |     778 | `__psynch_cvwait`     | `<unknown>`                                                |
| 24.8% |     750 | `Unsafe_Park`         | `<unknown>`                                                |
| 24.8% |     750 | `park`                | `jdk.internal.misc.Unsafe`                                 |
| 24.4% |     739 | `Parker::park`        | `<unknown>`                                                |
| 23.3% |     704 | `park`                | `java.util.concurrent.locks.LockSupport`                   |
| 21.6% |     654 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 19.1% |     578 | `invoke`              | `java.util.concurrent.ForkJoinTask`                        |
| 18.1% |     548 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 18.1% |     547 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 25.7% |     778 | `__psynch_cvwait`                       | `<unknown>` |
| 24.8% |     750 | `Unsafe_Park`                           | `<unknown>` |
| 24.4% |     739 | `Parker::park`                          | `<unknown>` |
|  8.8% |     265 | `_pthread_start`                        | `<unknown>` |
|  8.8% |     265 | `thread_native_entry`                   | `<unknown>` |
|  8.8% |     265 | `thread_start`                          | `<unknown>` |
|  8.7% |     264 | `Thread::call_run`                      | `<unknown>` |
|  5.5% |     165 | `forward_copy_longs`                    | `<unknown>` |
|  5.4% |     162 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  3.0% |      91 | `JavaThread::thread_main_inner`         | `<unknown>` |
|  2.4% |      72 | `__semwait_signal`                      | `<unknown>` |
|  2.3% |      70 | `ConcurrentGCThread::run`               | `<unknown>` |
|  2.3% |      70 | `WorkerThread::run`                     | `<unknown>` |
|  2.3% |      70 | `os::naked_short_sleep`                 | `<unknown>` |
|  1.6% |      47 | `PlatformMonitor::wait`                 | `<unknown>` |
|  1.4% |      43 | `Unsafe_Unpark`                         | `<unknown>` |
|  1.4% |      41 | `__psynch_cvsignal`                     | `<unknown>` |
|  0.9% |      28 | `Monitor::wait_without_safepoint_check` | `<unknown>` |
|  0.9% |      27 | `WatcherThread::run`                    | `<unknown>` |
|  0.8% |      24 | `WatcherThread::sleep`                  | `<unknown>` |

##### Ours

|     % | Samples | Function                 | Location                                                               |
| ----: | ------: | ------------------------ | ---------------------------------------------------------------------- |
| 72.3% |   2,188 | `compute`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 32.7% |     989 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 21.6% |     654 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 18.1% |     548 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 18.1% |     547 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 11.4% |     346 | `call`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001183398` |
| 11.4% |     346 | `lambda$run$0`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 11.2% |     339 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 11.2% |     339 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 11.0% |     334 | `average`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 11.0% |     334 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 10.7% |     324 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 10.6% |     322 | `merge`                  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 10.6% |     321 | `combineResults`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 10.4% |     314 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 10.3% |     313 | `accept`                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186550` |
| 10.3% |     313 | `lambda$merge$7`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  5.9% |     178 | `apply`                  | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186798` |
|  5.9% |     178 | `lambda$merge$6`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  1.4% |      42 | `launchHarnessClass`     | `org.renaissance.core.Launcher`                                        |

##### Standard library

|     % | Samples | Function           | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 89.5% |   2,709 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| 89.5% |   2,709 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| 73.3% |   2,219 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| 72.9% |   2,205 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 72.8% |   2,203 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| 72.4% |   2,190 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| 68.1% |   2,061 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| 68.1% |   2,061 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| 64.4% |   1,950 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 24.8% |     750 | `park`             | `jdk.internal.misc.Unsafe`                          |
| 23.3% |     704 | `park`             | `java.util.concurrent.locks.LockSupport`            |
| 19.1% |     578 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
| 16.1% |     487 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                 |
| 15.9% |     482 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| 11.4% |     346 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
| 10.4% |     314 | `forEach`          | `java.util.HashMap`                                 |
| 10.3% |     312 | `merge`            | `java.util.HashMap`                                 |
|  5.4% |     162 | `copyOf`           | `java.util.Arrays`                                  |
|  5.1% |     153 | `get`              | `java.util.ArrayList`                               |
|  5.0% |     152 | `toArray`          | `java.util.ArrayList`                               |

##### JIT

|     % | Samples | Function                 | Location    |
| ----: | ------: | ------------------------ | ----------- |
|  4.7% |     141 | `zero_blocks`            | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xba)` | `<unknown>` |
| <0.1% |       1 | `itable stub`            | `<unknown>` |
| <0.1% |       1 | `vtable stub`            | `<unknown>` |

##### Garbage collector

|    % | Samples | Function                                                                                                        | Location    |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 2.3% |      70 | `ShenandoahControlThread::run_service`                                                                          | `<unknown>` |
| 1.3% |      38 | `ShenandoahConcurrentMarkingTask::work`                                                                         | `<unknown>` |
| 1.3% |      38 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>`                                              | `<unknown>` |
| 1.1% |      33 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>`                      | `<unknown>` |
| 0.6% |      19 | `void ShenandoahMark::mark_through_ref<narrowOop>`                                                              | `<unknown>` |
| 0.6% |      18 | `ShenandoahUpdateHeapRefsTask<true>::work`                                                                      | `<unknown>` |
| 0.6% |      18 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>`                             | `<unknown>` |
| 0.6% |      17 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>`     | `<unknown>` |
| 0.4% |      13 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 0.4% |      13 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                                        | `<unknown>` |
| 0.2% |       7 | `ShenandoahConcurrentNMethodIterator::nmethods_do`                                                              | `<unknown>` |
| 0.2% |       6 | `ShenandoahEvacuationTask::do_work`                                                                             | `<unknown>` |
| 0.2% |       6 | `ShenandoahEvacuationTask::work`                                                                                | `<unknown>` |
| 0.2% |       6 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`                   | `<unknown>` |
| 0.2% |       5 | `ShenandoahMarkBitMap::get_next_marked_addr`                                                                    | `<unknown>` |
| 0.1% |       4 | `ShenandoahConcurrentWeakRootsEvacUpdateTask::work`                                                             | `<unknown>` |
| 0.1% |       4 | `ShenandoahHeap::allocate_memory`                                                                               | `<unknown>` |
| 0.1% |       4 | `ShenandoahHeap::allocate_new_tlab`                                                                             | `<unknown>` |
| 0.1% |       4 | `ShenandoahReentrantLock::lock`                                                                                 | `<unknown>` |
| 0.1% |       4 | `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`       | `<unknown>` |

##### Compiler

|    % | Samples | Function                                    | Location    |
| ---: | ------: | ------------------------------------------- | ----------- |
| 3.0% |      90 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
| 2.3% |      71 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
| 1.8% |      55 | `C2Compiler::compile_method`                | `<unknown>` |
| 1.8% |      54 | `Compile::Compile`                          | `<unknown>` |
| 1.0% |      30 | `Compile::Code_Gen`                         | `<unknown>` |
| 0.6% |      19 | `CompileQueue::get`                         | `<unknown>` |
| 0.5% |      16 | `Compilation::Compilation`                  | `<unknown>` |
| 0.5% |      16 | `Compilation::compile_method`               | `<unknown>` |
| 0.5% |      16 | `PhaseChaitin::Register_Allocate`           | `<unknown>` |
| 0.5% |      15 | `Compilation::compile_java_method`          | `<unknown>` |
| 0.5% |      15 | `Compile::Optimize`                         | `<unknown>` |
| 0.4% |      13 | `PhaseIdealLoop::optimize`                  | `<unknown>` |
| 0.4% |      12 | `PhaseIdealLoop::PhaseIdealLoop`            | `<unknown>` |
| 0.4% |      12 | `PhaseIdealLoop::build_and_optimize`        | `<unknown>` |
| 0.2% |       7 | `Compilation::build_hir`                    | `<unknown>` |
| 0.2% |       7 | `Compile::optimize_loops`                   | `<unknown>` |
| 0.2% |       6 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
| 0.2% |       6 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
| 0.2% |       5 | `GraphBuilder::invoke`                      | `<unknown>` |
| 0.2% |       5 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   2,709 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,219 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   2,205 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |   2,203 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  88.5% |   1,950 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  26.2% |     578 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
|  21.6% |     475 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   2,190 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |   2,188 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   2,061 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   2,061 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,950 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     989 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 100.0% |     989 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 94.1% |     732 | `Parker::park`          | `<unknown>` |
|  5.9% |      46 | `PlatformMonitor::wait` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     750 | `park` | `jdk.internal.misc.Unsafe` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 93.9% |     704 | `park`      | `java.util.concurrent.locks.LockSupport` |
|  6.1% |      46 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     739 | `Unsafe_Park` | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 62.2% |     438 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
| 37.8% |     266 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     654 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 59.5% |     344 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |
| 57.8% |     334 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     548 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
| 100.0% |     548 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     547 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     487 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     482 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001183398`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |     346 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     346 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001183398` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     346 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     339 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     339 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
| 100.0% |     339 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     334 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     334 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     324 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Caller           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.7% |     321 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.3% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     321 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 100.0% |     321 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     314 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     314 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186550`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |     313 | `forEach` | `java.util.HashMap` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |     313 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186550` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     312 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     265 | `thread_start` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     265 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     264 | `thread_native_entry` | `<unknown>` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186798`)

|      % | Samples | Caller  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |     178 | `merge` | `java.util.HashMap` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |     178 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186798` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 92.1% |     152 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  7.9% |      13 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 85.8% |     139 | `copyOf` | `java.util.Arrays`    |
| 11.7% |      19 | `merge`  | `java.util.HashMap`   |
|  2.5% |       4 | `grow`   | `java.util.ArrayList` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 93.2% |     151 | `toArray` | `java.util.ArrayList` |
|  6.8% |      11 | `grow`    | `java.util.ArrayList` |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 43.8% |      67 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 43.1% |      66 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 13.1% |      20 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 56.6% |      86 | `<init>` | `java.util.ArrayList` |
| 43.4% |      66 | `addAll` | `java.util.ArrayList` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 75.9% |     107 | `merge`               | `java.util.HashMap`                                        |
| 20.6% |      29 | `grow`                | `java.util.ArrayList`                                      |
|  3.5% |       5 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      91 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      90 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `__semwait_signal` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 97.2% |      70 | `os::naked_short_sleep`     | `<unknown>` |
|  2.8% |       2 | `os::naked_short_nanosleep` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      71 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `ConcurrentGCThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      70 | `Thread::call_run` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      70 | `Thread::call_run` | `<unknown>` |

##### `os::naked_short_sleep` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 98.6% |      69 | `ShenandoahControlThread::run_service` | `<unknown>` |
|  1.4% |       1 | `HandshakeSpinYield::process`          | `<unknown>` |

##### `ShenandoahControlThread::run_service` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      70 | `ConcurrentGCThread::run` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      55 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      54 | `C2Compiler::compile_method` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 59.6% |      28 | `Monitor::wait_without_safepoint_check` | `<unknown>` |
| 40.4% |      19 | `Monitor::wait`                         | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |      43 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller | Location                        |
| -----: | ------: | ------ | ------------------------------- |
| 100.0% |      42 | `main` | `org.renaissance.core.Launcher` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      41 | `Unsafe_Unpark` | `<unknown>` |

##### `ShenandoahConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      38 | `WorkerThread::run` | `<unknown>` |

##### `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` (`<unknown>`)

|      % | Samples | Caller                                  | Location    |
| -----: | ------: | --------------------------------------- | ----------- |
| 100.0% |      38 | `ShenandoahConcurrentMarkingTask::work` | `<unknown>` |

##### `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` (`<unknown>`)

|      % | Samples | Caller                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |      33 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      30 | `Compile::Compile` | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

|     % | Samples | Caller                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 85.7% |      24 | `WatcherThread::sleep`                                   | `<unknown>` |
|  3.6% |       1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |
|  3.6% |       1 | `VMThread::wait_until_executed`                          | `<unknown>` |
|  3.6% |       1 | `os::create_thread`                                      | `<unknown>` |
|  3.6% |       1 | `thread_native_entry`                                    | `<unknown>` |

##### `WatcherThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      27 | `Thread::call_run` | `<unknown>` |

##### `WatcherThread::sleep` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      24 | `WatcherThread::run` | `<unknown>` |

##### `void ShenandoahMark::mark_through_ref<narrowOop>` (`<unknown>`)

|     % | Samples | Caller                                                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 47.4% |       9 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                   | `<unknown>` |
| 47.4% |       9 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |
|  5.3% |       1 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>`                         | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      19 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `ShenandoahUpdateHeapRefsTask<true>::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      18 | `WorkerThread::run` | `<unknown>` |

##### `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      18 | `ShenandoahUpdateHeapRefsTask<true>::work` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` (`<unknown>`)

|      % | Samples | Caller                                                                              | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| 100.0% |      17 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      16 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      16 | `Compilation::Compilation` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      16 | `Compile::Code_Gen` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      15 | `Compilation::compile_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      15 | `Compile::Compile` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                                                      | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      13 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` (`<unknown>`)

|      % | Samples | Caller                                                                                     | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |      13 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 53.8% |       7 | `Compile::optimize_loops`            | `<unknown>` |
| 38.5% |       5 | `Compile::Optimize`                  | `<unknown>` |
|  7.7% |       1 | `ShenandoahBarrierC2Support::expand` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      12 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      12 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `ShenandoahConcurrentNMethodIterator::nmethods_do` (`<unknown>`)

|     % | Samples | Caller                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 57.1% |       4 | `ShenandoahConcurrentWeakRootsEvacUpdateTask::work` | `<unknown>` |
| 42.9% |       3 | `WorkerThread::run`                                 | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       7 | `Compilation::compile_java_method` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|     % | Samples | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 85.7% |       6 | `Compile::Optimize`                  | `<unknown>` |
| 14.3% |       1 | `ShenandoahBarrierC2Support::expand` | `<unknown>` |

##### `ShenandoahEvacuationTask::do_work` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       6 | `ShenandoahEvacuationTask::work` | `<unknown>` |

##### `ShenandoahEvacuationTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       6 | `WorkerThread::run` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       6 | `ShenandoahEvacuationTask::do_work` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       6 | `IRScope::IRScope` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       6 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
|  50.0% |       3 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `ShenandoahMarkBitMap::get_next_marked_addr` (`<unknown>`)

|     % | Samples | Caller                                                                                                      | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| 60.0% |       3 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |
| 40.0% |       2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`               | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       5 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       5 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `ShenandoahConcurrentWeakRootsEvacUpdateTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       4 | `WorkerThread::run` | `<unknown>` |

##### `ShenandoahHeap::allocate_memory` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       4 | `ShenandoahHeap::allocate_new_tlab` | `<unknown>` |

##### `ShenandoahHeap::allocate_new_tlab` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |       4 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `ShenandoahReentrantLock::lock` (`<unknown>`)

|     % | Samples | Caller                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 75.0% |       3 | `ShenandoahCompiledICProtectionBehaviour::lock` | `<unknown>` |
| 25.0% |       1 | `ShenandoahIsUnloadingBehaviour::has_dead_oop`  | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |       4 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `itable stub` (`<unknown>`)

|      % | Samples | Caller   | Location                           |
| -----: | ------: | -------- | ---------------------------------- |
| 100.0% |       1 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `vtable stub` (`<unknown>`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|      % | Samples | Callee      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,709 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 81.9% |   2,219 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| 18.0% |     487 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee                           | Location                                      |
| ----: | ------: | -------------------------------- | --------------------------------------------- |
| 99.4% |   2,205 | `topLevelExec`                   | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.5% |      11 | `signalWork`                     | `java.util.concurrent.ForkJoinPool`           |
| <0.1% |       1 | `counter_overflow Runtime1 stub` | `<unknown>`                                   |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|     % | Samples | Callee    | Location                                      |
| ----: | ------: | --------- | --------------------------------------------- |
| 99.9% |   2,203 | `doExec`  | `java.util.concurrent.ForkJoinTask`           |
| <0.1% |       1 | `tryPoll` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee    | Location                                            |
| ----: | ------: | --------- | --------------------------------------------------- |
| 99.4% |   2,190 | `exec`    | `java.util.concurrent.RecursiveTask`                |
| 15.7% |     346 | `exec`    | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  0.9% |      20 | `setDone` | `java.util.concurrent.ForkJoinTask`                 |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|     % | Samples | Callee    | Location                                               |
| ----: | ------: | --------- | ------------------------------------------------------ |
| 99.9% |   2,188 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|     % | Samples | Callee            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 94.2% |   2,061 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| 45.2% |     989 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 25.0% |     548 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 15.5% |     339 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| 14.7% |     321 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee             | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
| 94.6% |   1,950 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 23.4% |     482 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| 12.9% |     266 | `park`             | `java.util.concurrent.locks.LockSupport`      |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee         | Location                             |
| -----: | ------: | -------------- | ------------------------------------ |
| 100.0% |   2,061 | `awaitDone`    | `java.util.concurrent.ForkJoinTask`  |
|   0.1% |       2 | `getRawResult` | `java.util.concurrent.RecursiveTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   1,950 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee                   | Location                                                   |
| -----: | ------: | ------------------------ | ---------------------------------------------------------- |
| 100.0% |     989 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  66.1% |     654 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  33.8% |     334 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|   0.1% |       1 | `I2C/C2I adapters(0xba)` | `<unknown>`                                                |

##### `Unsafe_Park` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 98.5% |     739 | `Parker::park`                                                                                                                                                             | `<unknown>` |
|  0.4% |       3 | `pthread_jit_write_protect_np`                                                                                                                                             | `<unknown>` |
|  0.1% |       1 | `AccessInternal::PostRuntimeDispatch<ShenandoahBarrierSet::AccessBarrier<548964ull, ShenandoahBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
|  0.1% |       1 | `ShenandoahBarrierSet::load_reference_barrier`                                                                                                                             | `<unknown>` |
|  0.1% |       1 | `pthread_mutex_unlock`                                                                                                                                                     | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|      % | Samples | Callee        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     750 | `Unsafe_Park` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 99.1% |     732 | `__psynch_cvwait`             | `<unknown>` |
|  0.3% |       2 | `_pthread_cond_wait`          | `<unknown>` |
|  0.3% |       2 | `pthread_testcancel`          | `<unknown>` |
|  0.1% |       1 | `SafepointMechanism::process` | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     704 | `park` | `jdk.internal.misc.Unsafe` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee          | Location                                                   |
| ----: | ------: | --------------- | ---------------------------------------------------------- |
| 49.5% |     324 | `distance`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 10.2% |      67 | `get`           | `java.util.ArrayList`                                      |
|  0.8% |       5 | `zero_blocks`   | `<unknown>`                                                |
|  0.3% |       2 | `SafepointBlob` | `<unknown>`                                                |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     578 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Callee                     | Location                                                  |
| -----: | ------: | -------------------------- | --------------------------------------------------------- |
| 100.0% |     548 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  99.8% |     547 | `vectorSum`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|   0.2% |       1 | `resolve_opt_virtual_call` | `<unknown>`                                               |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                                           | Location                                                  |
| ----: | ------: | ------------------------------------------------ | --------------------------------------------------------- |
| 57.4% |     314 | `accumulate`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 12.1% |      66 | `get`                                            | `java.util.ArrayList`                                     |
|  0.2% |       1 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`                                               |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee          | Location                                 |
| ----: | ------: | --------------- | ---------------------------------------- |
| 89.9% |     438 | `park`          | `java.util.concurrent.locks.LockSupport` |
|  9.4% |      46 | `parkUntil`     | `java.util.concurrent.locks.LockSupport` |
|  0.4% |       2 | `clock_gettime` | `<unknown>`                              |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee          | Location                            |
| ----: | ------: | --------------- | ----------------------------------- |
| 98.5% |     475 | `doExec`        | `java.util.concurrent.ForkJoinTask` |
|  0.6% |       3 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001183398`)

|      % | Samples | Callee         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |     346 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee   | Location                            |
| ----: | ------: | -------- | ----------------------------------- |
| 99.4% |     344 | `invoke` | `java.util.concurrent.ForkJoinTask` |
|  0.3% |       1 | `<init>` | `java.util.ArrayList`               |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Callee | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     346 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001183398` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee    | Location                                               |
| ----: | ------: | --------- | ------------------------------------------------------ |
| 98.5% |     334 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  1.5% |       5 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  0.3% |       1 | `put`     | `java.util.HashMap`                                    |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     339 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 100.0% |     339 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     334 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee               | Location                           |
| ----: | ------: | -------------------- | ---------------------------------- |
| 39.5% |     132 | `add`                | `java.util.ArrayList`              |
| 30.5% |     102 | `computeIfAbsent`    | `java.util.HashMap`                |
|  6.0% |      20 | `get`                | `java.util.ArrayList`              |
|  0.3% |       1 | `SafepointBlob`      | `<unknown>`                        |
|  0.3% |       1 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|    % | Samples | Callee          | Location           |
| ---: | ------: | --------------- | ------------------ |
| 4.9% |      16 | `doubleValue`   | `java.lang.Double` |
| 0.3% |       1 | `SafepointBlob` | `<unknown>`        |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee               | Location                           |
| ----: | ------: | -------------------- | ---------------------------------- |
| 97.5% |     314 | `forEach`            | `java.util.HashMap`                |
|  1.9% |       6 | `<init>`             | `java.util.HashMap`                |
|  0.3% |       1 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     321 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 100.0% |     321 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|    % | Samples | Callee          | Location           |
| ---: | ------: | --------------- | ------------------ |
| 8.6% |      27 | `doubleValue`   | `java.lang.Double` |
| 0.3% |       1 | `SafepointBlob` | `<unknown>`        |

##### `forEach` (`java.util.HashMap`)

|     % | Samples | Callee   | Location                                                               |
| ----: | ------: | -------- | ---------------------------------------------------------------------- |
| 99.7% |     313 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186550` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186550`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     313 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee          | Location            |
| ----: | ------: | --------------- | ------------------- |
| 99.7% |     312 | `merge`         | `java.util.HashMap` |
|  0.3% |       1 | `SafepointBlob` | `<unknown>`         |

##### `merge` (`java.util.HashMap`)

|     % | Samples | Callee                                  | Location                                                               |
| ----: | ------: | --------------------------------------- | ---------------------------------------------------------------------- |
| 57.1% |     178 | `apply`                                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186798` |
| 34.3% |     107 | `zero_blocks`                           | `<unknown>`                                                            |
|  6.1% |      19 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`                                                            |
|  0.3% |       1 | `hash`                                  | `java.util.HashMap`                                                    |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     265 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 99.6% |     264 | `Thread::call_run`                      | `<unknown>` |
|  0.4% |       1 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     265 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 34.5% |      91 | `JavaThread::thread_main_inner` | `<unknown>` |
| 26.5% |      70 | `ConcurrentGCThread::run`       | `<unknown>` |
| 26.5% |      70 | `WorkerThread::run`             | `<unknown>` |
| 10.2% |      27 | `WatcherThread::run`            | `<unknown>` |
|  1.9% |       5 | `VMThread::run`                 | `<unknown>` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186798`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     178 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee   | Location              |
| ----: | ------: | -------- | --------------------- |
| 50.0% |      89 | `addAll` | `java.util.ArrayList` |
| 49.4% |      88 | `<init>` | `java.util.ArrayList` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 93.8% |     152 | `forward_copy_longs` | `<unknown>` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 85.8% |     139 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 13.0% |      21 | `_new_array_Java`                       | `<unknown>` |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Callee        | Location              |
| ----: | ------: | ------------- | --------------------- |
| 94.1% |     144 | `elementData` | `java.util.ArrayList` |
|  5.9% |       9 | `checkIndex`  | `java.util.Objects`   |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Callee                                           | Location           |
| ----: | ------: | ------------------------------------------------ | ------------------ |
| 99.3% |     151 | `copyOf`                                         | `java.util.Arrays` |
|  0.7% |       1 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`        |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|     % | Samples | Callee                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 98.9% |      90 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|  1.1% |       1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 78.9% |      71 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
| 21.1% |      19 | `CompileQueue::get`                        | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 77.5% |      55 | `C2Compiler::compile_method` | `<unknown>` |
| 22.5% |      16 | `Compiler::compile_method`   | `<unknown>` |

##### `ConcurrentGCThread::run` (`<unknown>`)

|      % | Samples | Callee                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |      70 | `ShenandoahControlThread::run_service` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 54.3% |      38 | `ShenandoahConcurrentMarkingTask::work`             | `<unknown>` |
| 25.7% |      18 | `ShenandoahUpdateHeapRefsTask<true>::work`          | `<unknown>` |
|  8.6% |       6 | `ShenandoahEvacuationTask::work`                    | `<unknown>` |
|  5.7% |       4 | `ShenandoahConcurrentWeakRootsEvacUpdateTask::work` | `<unknown>` |
|  4.3% |       3 | `ShenandoahConcurrentNMethodIterator::nmethods_do`  | `<unknown>` |

##### `os::naked_short_sleep` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      70 | `__semwait_signal` | `<unknown>` |

##### `ShenandoahControlThread::run_service` (`<unknown>`)

|     % | Samples | Callee                                                     | Location    |
| ----: | ------: | ---------------------------------------------------------- | ----------- |
| 98.6% |      69 | `os::naked_short_sleep`                                    | `<unknown>` |
|  1.4% |       1 | `ShenandoahControlThread::service_concurrent_normal_cycle` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|     % | Samples | Callee              | Location    |
| ----: | ------: | ------------------- | ----------- |
| 98.2% |      54 | `Compile::Compile`  | `<unknown>` |
|  1.8% |       1 | `Compile::~Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 55.6% |      30 | `Compile::Code_Gen`                      | `<unknown>` |
| 27.8% |      15 | `Compile::Optimize`                      | `<unknown>` |
| 14.8% |       8 | `ParseGenerator::generate`               | `<unknown>` |
|  1.9% |       1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 97.9% |      46 | `__psynch_cvwait`    | `<unknown>` |
|  2.1% |       1 | `_pthread_cond_wait` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 95.3% |      41 | `__psynch_cvsignal`                     | `<unknown>` |
|  2.3% |       1 | `ThreadsListHandle::~ThreadsListHandle` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                                   | Location                        |
| ----: | ------: | ---------------------------------------- | ------------------------------- |
| 97.6% |      41 | `loadAndInvokeHarnessClass`              | `org.renaissance.core.Launcher` |
|  2.4% |       1 | `InterpreterRuntime::resolve_from_cache` | `<unknown>`                     |

##### `ShenandoahConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Callee                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |      38 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` (`<unknown>`)

|     % | Samples | Callee                                                                                                    | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ----------- |
| 86.8% |      33 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>`                | `<unknown>` |
| 10.5% |       4 | `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|  2.6% |       1 | `ShenandoahMark::count_liveness`                                                                          | `<unknown>` |

##### `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` (`<unknown>`)

|     % | Samples | Callee                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 39.4% |      13 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` | `<unknown>` |
| 27.3% |       9 | `void ShenandoahMark::mark_through_ref<narrowOop>`                       | `<unknown>` |
|  6.1% |       2 | `ShenandoahMark::count_liveness`                                         | `<unknown>` |
|  3.0% |       1 | `ClassLoaderData::oops_do`                                               | `<unknown>` |
|  3.0% |       1 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>`       | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 53.3% |      16 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| 16.7% |       5 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
| 10.0% |       3 | `Matcher::match`                  | `<unknown>` |
|  6.7% |       2 | `PhaseOutput::Output`             | `<unknown>` |
|  6.7% |       2 | `PhaseOutput::install_code`       | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

|      % | Samples | Callee                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      28 | `PlatformMonitor::wait` | `<unknown>` |

##### `WatcherThread::run` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 88.9% |      24 | `WatcherThread::sleep`                         | `<unknown>` |
|  7.4% |       2 | `PeriodicTask::real_time_tick`                 | `<unknown>` |
|  3.7% |       1 | `ShenandoahMonitoringSupport::update_counters` | `<unknown>` |

##### `WatcherThread::sleep` (`<unknown>`)

|      % | Samples | Callee                                  | Location    |
| -----: | ------: | --------------------------------------- | ----------- |
| 100.0% |      24 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Callee          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      19 | `Monitor::wait` | `<unknown>` |

##### `ShenandoahUpdateHeapRefsTask<true>::work` (`<unknown>`)

|      % | Samples | Callee                                                                              | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| 100.0% |      18 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` (`<unknown>`)

|     % | Samples | Callee                                                                                                          | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 94.4% |      17 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>`     | `<unknown>` |
|  5.6% |       1 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` (`<unknown>`)

|     % | Samples | Callee                                                                                                          | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 76.5% |      13 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 17.6% |       3 | `ShenandoahMarkBitMap::get_next_marked_addr`                                                                    | `<unknown>` |
|  5.9% |       1 | `ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>::do_object`                                      | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      16 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 93.8% |      15 | `Compilation::compile_java_method` | `<unknown>` |
|  6.3% |       1 | `ciEnv::register_method`           | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 25.0% |       4 | `PhaseChaitin::Split`              | `<unknown>` |
| 18.8% |       3 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |
| 18.8% |       3 | `PhaseLive::compute`               | `<unknown>` |
| 12.5% |       2 | `PhaseChaitin::Select`             | `<unknown>` |
|  6.3% |       1 | `MachNode::Opcode`                 | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 46.7% |       7 | `Compilation::build_hir`       | `<unknown>` |
| 26.7% |       4 | `Compilation::emit_code_body`  | `<unknown>` |
| 20.0% |       3 | `Compilation::emit_lir`        | `<unknown>` |
|  6.7% |       1 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 40.0% |       6 | `Compile::optimize_loops`                 | `<unknown>` |
| 33.3% |       5 | `PhaseIdealLoop::optimize`                | `<unknown>` |
| 13.3% |       2 | `ShenandoahBarrierSetC2::expand_barriers` | `<unknown>` |
|  6.7% |       1 | `PhaseCCP::PhaseCCP`                      | `<unknown>` |
|  6.7% |       1 | `PhaseMacroExpand::expand_macro_nodes`    | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` (`<unknown>`)

|     % | Samples | Callee                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 69.2% |       9 | `void ShenandoahMark::mark_through_ref<narrowOop>` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 92.3% |      12 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
|  7.7% |       1 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      12 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 33.3% |       4 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
| 16.7% |       2 | `PhaseIdealLoop::Dominators`           | `<unknown>` |
| 16.7% |       2 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
|  8.3% |       1 | `IdealLoopTree::counted_loop`          | `<unknown>` |
|  8.3% |       1 | `IdealLoopTree::loop_predication`      | `<unknown>` |

##### `ShenandoahConcurrentNMethodIterator::nmethods_do` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 42.9% |       3 | `ShenandoahNMethodUnlinkClosure::do_nmethod`  | `<unknown>` |
| 42.9% |       3 | `nmethod::is_unloading`                       | `<unknown>` |
| 14.3% |       1 | `ShenandoahIsNMethodAliveClosure::do_nmethod` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 85.7% |       6 | `IR::IR`                    | `<unknown>` |
| 14.3% |       1 | `IR::eliminate_null_checks` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `ShenandoahEvacuationTask::do_work` (`<unknown>`)

|      % | Samples | Callee                                                                                        | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       6 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` | `<unknown>` |

##### `ShenandoahEvacuationTask::work` (`<unknown>`)

|      % | Samples | Callee                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       6 | `ShenandoahEvacuationTask::do_work` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` (`<unknown>`)

|     % | Samples | Callee                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 33.3% |       2 | `ShenandoahMarkBitMap::get_next_marked_addr` | `<unknown>` |
| 16.7% |       1 | `ShenandoahHeap::evacuate_object`            | `<unknown>` |
| 16.7% |       1 | `_tlv_get_addr`                              | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Callee                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       6 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|     % | Samples | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 83.3% |       5 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| 16.7% |       1 | `Goto::Goto`                                | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|     % | Samples | Callee                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 80.0% |       4 | `GraphBuilder::try_inline` | `<unknown>` |
| 20.0% |       1 | `ciMethod::resolve_invoke` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Callee                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       5 | `GraphBuilder::invoke`          | `<unknown>` |
|  20.0% |       1 | `GraphBuilder::append_with_bci` | `<unknown>` |

##### `ShenandoahConcurrentWeakRootsEvacUpdateTask::work` (`<unknown>`)

|      % | Samples | Callee                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% |       4 | `ShenandoahConcurrentNMethodIterator::nmethods_do` | `<unknown>` |

##### `ShenandoahHeap::allocate_memory` (`<unknown>`)

|     % | Samples | Callee                                               | Location    |
| ----: | ------: | ---------------------------------------------------- | ----------- |
| 50.0% |       2 | `ShenandoahFreeSet::allocate_single`                 | `<unknown>` |
| 50.0% |       2 | `void ShenandoahLock::contended_lock_internal<true>` | `<unknown>` |

##### `ShenandoahHeap::allocate_new_tlab` (`<unknown>`)

|      % | Samples | Callee                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       4 | `ShenandoahHeap::allocate_memory` | `<unknown>` |

##### `ShenandoahReentrantLock::lock` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 75.0% |       3 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.2% |     429 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.3% |      69 | `__semwait_signal` ← `os::naked_short_sleep` ← `ShenandoahControlThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  2.2% |      68 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  1.6% |      48 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.5% |      44 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.4% |      43 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.4% |      43 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.3% |      38 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.2% |      37 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.2% |      35 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.0% |      31 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.9% |      28 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.9% |      27 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.9% |      26 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001183398`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  0.8% |      25 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.8% |      25 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001183398`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)              |
|  0.8% |      24 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait_without_safepoint_check` ← `WatcherThread::sleep` ← `WatcherThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.8% |      24 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.8% |      24 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.8% |      24 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
