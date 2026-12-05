# Sampling profile

Collected 2,940 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Native            | 43.7% |   1,286 |
| Ours              | 31.9% |     939 |
| Garbage collector |  9.0% |     264 |
| Standard library  |  8.2% |     240 |
| JIT               |  5.3% |     157 |
| Compiler          |  1.8% |      54 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2,630 samples (89.5%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 2,630 samples (89.5%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 2,181 samples (74.2%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 2,160 samples (73.5%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 2,160 samples (73.5%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── 767 samples (26.1%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 496 samples (16.9%, self 5.2%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 303 samples (10.3%, self 10.2%) distance
│       │   │       │   │   └── 33 samples (1.1%) get at java.util.ArrayList
│       │   │       │   │       └── 32 samples (1.1%, self 2.7% globally) elementData
│       │   │       │   └── … 270 samples (9.2%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask …
│       │   │       ├── … 606 samples (20.6%) merge at java.util.HashMap
│       │   │       │   ├── 502 samples (17.1%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a3620
│       │   │       │   │   └── 502 samples (17.1%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │   │       ├── 371 samples (12.6%) addAll at java.util.ArrayList
│       │   │       │   │       │   ├── 168 samples (5.7%) toArray
│       │   │       │   │       │   │   └── 167 samples (5.7%) copyOf at java.util.Arrays
│       │   │       │   │       │   │       ├── 122 samples (4.1%) arrayof_oop_disjoint_arraycopy_uninit
│       │   │       │   │       │   │       │   ├── 73 samples (2.5%, self 6.0% globally) forward_copy_longs
│       │   │       │   │       │   │       │   └── 48 samples (1.6%, self 5.3% globally) XBarrierSetRuntime::load_barrier_on_oop_array
│       │   │       │   │       │   │       └── 45 samples (1.5%) _new_array_Java …
│       │   │       │   │       │   ├── 158 samples (5.4%) grow
│       │   │       │   │       │   │   └── 158 samples (5.4%, self 0.6% globally) copyOf at java.util.Arrays
│       │   │       │   │       │   │       ├── … 98 samples (3.3%) MemAllocator::allocate
│       │   │       │   │       │   │       │   ├── 71 samples (2.4%, self 3.9% globally) __bzero
│       │   │       │   │       │   │       │   └── 27 samples (0.9%) 5 more callees, led by (0.3%) ObjArrayAllocator::initialize
│       │   │       │   │       │   │       └── 57 samples (1.9%) arrayof_oop_disjoint_arraycopy_uninit …
│       │   │       │   │       │   └── 44 samples (1.5%) arrayof_oop_disjoint_arraycopy …
│       │   │       │   │       └── 130 samples (4.4%) <init> at java.util.ArrayList …
│       │   │       │   └── 98 samples (3.3%, self 5.3% globally) zero_blocks
│       │   │       ├── 428 samples (14.6%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 428 samples (14.6%, self 4.4%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 270 samples (9.2%) accumulate
│       │   │       │       └── 30 samples (1.0%) 3 more callees, led by (1.0%) get at java.util.ArrayList
│       │   │       └── 348 samples (11.8%) 8 more callees, led by (10.9%) join at java.util.concurrent.ForkJoinTask
│       │   └── … 11 samples (0.4%, self 1.2% globally) __psynch_cvsignal
│       └── 435 samples (14.8%) awaitWork
│           ├── … 377 samples (12.8%, self 25.9% globally) __psynch_cvwait
│           └── 52 samples (1.8%) 2 more callees, led by (1.7%) parkUntil at java.util.concurrent.locks.LockSupport
└── 310 samples (10.5%) 7 more root frames, led by (7.3%) thread_start
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                        | Location                                                   |
| ----: | ------: | ----------------------------------------------- | ---------------------------------------------------------- |
| 25.9% |     762 | `__psynch_cvwait`                               | `<unknown>`                                                |
| 10.2% |     300 | `distance`                                      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  9.2% |     270 | `accumulate`                                    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  6.0% |     177 | `forward_copy_longs`                            | `<unknown>`                                                |
|  5.3% |     157 | `findNearestCentroid`                           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.3% |     156 | `XBarrierSetRuntime::load_barrier_on_oop_array` | `<unknown>`                                                |
|  5.3% |     155 | `zero_blocks`                                   | `<unknown>`                                                |
|  4.4% |     128 | `vectorSum`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  3.9% |     114 | `__bzero`                                       | `<unknown>`                                                |
|  2.7% |      80 | `elementData`                                   | `java.util.ArrayList`                                      |
|  2.0% |      60 | `collectClusters`                               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.7% |      49 | `computeIfAbsent`                               | `java.util.HashMap`                                        |
|  1.2% |      34 | `__psynch_cvsignal`                             | `<unknown>`                                                |
|  1.1% |      31 | `XMark::mark_and_follow`                        | `<unknown>`                                                |
|  0.9% |      27 | `ObjArrayAllocator::initialize`                 | `<unknown>`                                                |
|  0.8% |      24 | `__psynch_mutexwait`                            | `<unknown>`                                                |
|  0.6% |      17 | `copyOf`                                        | `java.util.Arrays`                                         |
|  0.6% |      17 | `add`                                           | `java.util.ArrayList`                                      |
|  0.6% |      17 | `mach_msg2_trap`                                | `<unknown>`                                                |
|  0.4% |      11 | `semaphore_wait_trap`                           | `<unknown>`                                                |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 25.9% |     762 | `__psynch_cvwait`                       | `<unknown>` |
|  6.0% |     177 | `forward_copy_longs`                    | `<unknown>` |
|  3.9% |     114 | `__bzero`                               | `<unknown>` |
|  1.2% |      34 | `__psynch_cvsignal`                     | `<unknown>` |
|  0.9% |      27 | `ObjArrayAllocator::initialize`         | `<unknown>` |
|  0.8% |      24 | `__psynch_mutexwait`                    | `<unknown>` |
|  0.6% |      17 | `mach_msg2_trap`                        | `<unknown>` |
|  0.4% |      11 | `semaphore_wait_trap`                   | `<unknown>` |
|  0.3% |       9 | `inflate_fast`                          | `<unknown>` |
|  0.3% |       8 | `_platform_memset`                      | `<unknown>` |
|  0.2% |       7 | `pthread_jit_write_protect_np`          | `<unknown>` |
|  0.2% |       6 | `_tlv_get_addr`                         | `<unknown>` |
|  0.2% |       5 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  0.2% |       5 | `__semwait_signal`                      | `<unknown>` |
|  0.1% |       4 | `__psynch_mutexdrop`                    | `<unknown>` |
|  0.1% |       3 | `Unsafe_Park`                           | `<unknown>` |
|  0.1% |       3 | `write`                                 | `<unknown>` |
|  0.1% |       3 | `InstanceKlass::find_method_index`      | `<unknown>` |
|  0.1% |       2 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|  0.1% |       2 | `inflate`                               | `<unknown>` |

##### Ours

|     % | Samples | Function                 | Location                                                               |
| ----: | ------: | ------------------------ | ---------------------------------------------------------------------- |
| 10.2% |     300 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  9.2% |     270 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  5.3% |     157 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  4.4% |     128 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  2.0% |      60 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  0.3% |       8 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  0.1% |       3 | `lambda$generateData$3`  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| <0.1% |       1 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| <0.1% |       1 | `compute`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| <0.1% |       1 | `lambda$merge$6`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| <0.1% |       1 | `accept`                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |
| <0.1% |       1 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| <0.1% |       1 | `lambda$generateData$5`  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| <0.1% |       1 | `combineResults`         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| <0.1% |       1 | `<init>`                 | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| <0.1% |       1 | `createSubtask`          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| <0.1% |       1 | `boxed`                  | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| <0.1% |       1 | `forkThreshold`          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| <0.1% |       1 | `createSubtask`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| <0.1% |       1 | `add`                    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |

##### Garbage collector

|     % | Samples | Function                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------ | ----------- |
|  5.3% |     156 | `XBarrierSetRuntime::load_barrier_on_oop_array`              | `<unknown>` |
|  1.1% |      31 | `XMark::mark_and_follow`                                     | `<unknown>` |
|  0.3% |       9 | `XMark::follow_small_array`                                  | `<unknown>` |
|  0.3% |       8 | `XBarrier::mark_barrier_on_oop_slow_path`                    | `<unknown>` |
|  0.3% |       8 | `XObjArrayAllocator::initialize`                             | `<unknown>` |
|  0.3% |       8 | `XMark::follow_object`                                       | `<unknown>` |
|  0.2% |       7 | `XBarrier::relocate_or_mark`                                 | `<unknown>` |
|  0.2% |       7 | `XRelocateClosure<XRelocateSmallAllocator>::relocate_object` | `<unknown>` |
|  0.2% |       6 | `void XMark::mark_object<true, true, false, false>`          | `<unknown>` |
|  0.2% |       5 | `void XMark::mark_object<false, true, false, true>`          | `<unknown>` |
|  0.1% |       4 | `XRelocate::relocate_object`                                 | `<unknown>` |
|  0.1% |       3 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded`    | `<unknown>` |
|  0.1% |       2 | `XMark::work_without_timeout`                                | `<unknown>` |
|  0.1% |       2 | `XRelocateClosure<XRelocateSmallAllocator>::do_object`       | `<unknown>` |
| <0.1% |       1 | `XCollectedHeap::array_allocate`                             | `<unknown>` |
| <0.1% |       1 | `XMark::follow_array_object`                                 | `<unknown>` |
| <0.1% |       1 | `XHeap::unsafe_max_tlab_alloc`                               | `<unknown>` |
| <0.1% |       1 | `XLiveMap::iterate_segment`                                  | `<unknown>` |
| <0.1% |       1 | `XHeap::select_relocation_set`                               | `<unknown>` |
| <0.1% |       1 | `XBarrierSetNMethod::nmethod_entry_barrier`                  | `<unknown>` |

##### Standard library

|    % | Samples | Function          | Location                                      |
| ---: | ------: | ----------------- | --------------------------------------------- |
| 2.7% |      80 | `elementData`     | `java.util.ArrayList`                         |
| 1.7% |      49 | `computeIfAbsent` | `java.util.HashMap`                           |
| 0.6% |      17 | `copyOf`          | `java.util.Arrays`                            |
| 0.6% |      17 | `add`             | `java.util.ArrayList`                         |
| 0.3% |      10 | `checkIndex`      | `java.util.Objects`                           |
| 0.2% |       6 | `merge`           | `java.util.HashMap`                           |
| 0.2% |       5 | `hash`            | `java.util.HashMap`                           |
| 0.1% |       4 | `helpJoin`        | `java.util.concurrent.ForkJoinPool`           |
| 0.1% |       4 | `runWorker`       | `java.util.concurrent.ForkJoinPool`           |
| 0.1% |       3 | `grow`            | `java.util.ArrayList`                         |
| 0.1% |       3 | `doExec`          | `java.util.concurrent.ForkJoinTask`           |
| 0.1% |       3 | `signalWaiters`   | `java.util.concurrent.ForkJoinTask`           |
| 0.1% |       3 | `<init>`          | `java.util.stream.AbstractPipeline`           |
| 0.1% |       2 | `forEach`         | `java.util.HashMap`                           |
| 0.1% |       2 | `nextNode`        | `java.util.HashMap$HashIterator`              |
| 0.1% |       2 | `newNode`         | `java.util.HashMap`                           |
| 0.1% |       2 | `newLength`       | `jdk.internal.util.ArraysSupport`             |
| 0.1% |       2 | `getAndSetAccess` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 0.1% |       2 | `add`             | `java.util.ArrayDeque`                        |
| 0.1% |       2 | `valueOf`         | `java.lang.Double`                            |

##### JIT

|     % | Samples | Function                 | Location    |
| ----: | ------: | ------------------------ | ----------- |
|  5.3% |     155 | `zero_blocks`            | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xb)`  | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xba)` | `<unknown>` |

##### Compiler

|     % | Samples | Function                                      | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
|  0.1% |       2 | `PhaseChaitin::build_ifg_physical`            | `<unknown>` |
|  0.1% |       2 | `PhaseIdealLoop::split_if_with_blocks_post`   | `<unknown>` |
|  0.1% |       2 | `PhaseIdealLoop::build_loop_early`            | `<unknown>` |
|  0.1% |       2 | `IndexSet::IndexSet`                          | `<unknown>` |
| <0.1% |       1 | `LinearScan::build_intervals`                 | `<unknown>` |
| <0.1% |       1 | `Scheduling::ComputeRegisterAntidependencies` | `<unknown>` |
| <0.1% |       1 | `Node_Backward_Iterator::next`                | `<unknown>` |
| <0.1% |       1 | `IfFalseNode::Opcode`                         | `<unknown>` |
| <0.1% |       1 | `PhaseIdealLoop::split_if_with_blocks`        | `<unknown>` |
| <0.1% |       1 | `GraphBuilder::try_inline_full`               | `<unknown>` |
| <0.1% |       1 | `ciObjectFactory::get_metadata`               | `<unknown>` |
| <0.1% |       1 | `MemNode::Ideal_common`                       | `<unknown>` |
| <0.1% |       1 | `JVMState::JVMState`                          | `<unknown>` |
| <0.1% |       1 | `MacroAssembler::legitimize_address`          | `<unknown>` |
| <0.1% |       1 | `MachProjNode::bottom_type`                   | `<unknown>` |
| <0.1% |       1 | `ciInstanceKlass::get_canonical_holder`       | `<unknown>` |
| <0.1% |       1 | `NodeHash::hash_delete`                       | `<unknown>` |
| <0.1% |       1 | `MacroAssembler::pd_patch_instruction_size`   | `<unknown>` |
| <0.1% |       1 | `PhaseOutput::fill_buffer`                    | `<unknown>` |
| <0.1% |       1 | `GraphBuilder::ScopeData::add_to_work_list`   | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 94.8% |     722 | `Parker::park`              | `<unknown>` |
|  5.1% |      39 | `PlatformMonitor::wait`     | `<unknown>` |
|  0.1% |       1 | `PlatformEvent::park_nanos` | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     300 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     270 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 91.5% |     162 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  8.5% |      15 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 96.8% |     152 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  3.2% |       5 | `[unknown]`       | `<unknown>`                                                |

##### `XBarrierSetRuntime::load_barrier_on_oop_array` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 82.7% |     129 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 17.3% |      27 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 63.2% |      98 | `merge`               | `java.util.HashMap`                                        |
| 33.5% |      52 | `copyOf`              | `java.util.Arrays`                                         |
|  2.6% |       4 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.6% |       1 | `grow`                | `java.util.ArrayList`                                      |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     128 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `__bzero` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 99.1% |     113 | `MemAllocator::allocate`                | `<unknown>` |
|  0.9% |       1 | `ComputeLinearScanOrder::compute_order` | `<unknown>` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      80 | `get`  | `java.util.ArrayList` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      60 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      49 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      34 | `Unsafe_Unpark` | `<unknown>` |

##### `XMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 96.8% |      30 | `XMark::work_without_timeout` | `<unknown>` |
|  3.2% |       1 | `XMark::work`                 | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      27 | `MemAllocator::allocate` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      24 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `copyOf` (`java.util.Arrays`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      17 | `grow` | `java.util.ArrayList` |

##### `add` (`java.util.ArrayList`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 76.5% |      13 | `add`             | `java.util.ArrayList`                                      |
| 23.5% |       4 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `mach_msg2_trap` (`<unknown>`)

|     % | Samples | Caller                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 52.9% |       9 | `_kernelrpc_mach_vm_remap` | `<unknown>` |
| 41.2% |       7 | `semaphore_create`         | `<unknown>` |
|  5.9% |       1 | `semaphore_destroy`        | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      11 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      10 | `get`  | `java.util.ArrayList` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       9 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `XMark::follow_small_array` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 55.6% |       5 | `XMark::follow_array_object`  | `<unknown>` |
| 44.4% |       4 | `XMark::work_without_timeout` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 62.5% |       5 | `MemAllocator::allocate`         | `<unknown>` |
| 12.5% |       1 | `XLiveMap::reset_segment`        | `<unknown>` |
| 12.5% |       1 | `Matcher::Label_Root`            | `<unknown>` |
| 12.5% |       1 | `InstanceKlass::link_class_impl` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% |       8 | `[unknown]` | `<unknown>` |

##### `XBarrier::mark_barrier_on_oop_slow_path` (`<unknown>`)

|     % | Samples | Caller                                                                                                       | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
| 50.0% |       4 | `XMark::follow_small_array`                                                                                  | `<unknown>` |
| 12.5% |       1 | `XMark::follow_object`                                                                                       | `<unknown>` |
| 12.5% |       1 | `XMark::follow_array_object`                                                                                 | `<unknown>` |
| 12.5% |       1 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
| 12.5% |       1 | `XMark::work_without_timeout`                                                                                | `<unknown>` |

##### `XObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       8 | `MemAllocator::allocate` | `<unknown>` |

##### `XMark::follow_object` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       8 | `XMark::mark_and_follow` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 28.6% |       2 | `Unsafe_Park`              | `<unknown>` |
| 28.6% |       2 | `OptoRuntime::new_array_C` | `<unknown>` |
| 14.3% |       1 | `JVM_IHashCode`            | `<unknown>` |
| 14.3% |       1 | `_new_array_Java`          | `<unknown>` |
| 14.3% |       1 | `Unsafe_Unpark`            | `<unknown>` |

##### `XBarrier::relocate_or_mark` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 85.7% |       6 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
| 14.3% |       1 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `XRelocateClosure<XRelocateSmallAllocator>::relocate_object` (`<unknown>`)

|     % | Samples | Caller                                                 | Location    |
| ----: | ------: | ------------------------------------------------------ | ----------- |
| 85.7% |       6 | `XRelocateClosure<XRelocateSmallAllocator>::do_object` | `<unknown>` |
| 14.3% |       1 | `XLiveMap::iterate_segment`                            | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 33.3% |       2 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |
| 33.3% |       2 | `XBarrier::relocate_or_mark`              | `<unknown>` |
| 16.7% |       1 | `TypeInterfaces::intersection_with`       | `<unknown>` |
| 16.7% |       1 | `LIRGenerator::do_Invoke`                 | `<unknown>` |

##### `void XMark::mark_object<true, true, false, false>` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 83.3% |       5 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |
| 16.7% |       1 | `XMark::follow_small_array`               | `<unknown>` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |       6 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       5 | `copyOf` | `java.util.Arrays` |

##### `__semwait_signal` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |       5 | `os::naked_short_sleep` | `<unknown>` |

##### `void XMark::mark_object<false, true, false, true>` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       5 | `XBarrier::relocate_or_mark` | `<unknown>` |

##### `hash` (`java.util.HashMap`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |       5 | `computeIfAbsent` | `java.util.HashMap` |

##### `__psynch_mutexdrop` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       4 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `XRelocate::relocate_object` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 75.0% |       3 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
| 25.0% |       1 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       4 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       4 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |       3 | `park` | `jdk.internal.misc.Unsafe` |

##### `write` (`<unknown>`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |       3 | `write0` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       3 | `InstanceKlass::find_method` | `<unknown>` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       3 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a1980` |

##### `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 33.3% |       1 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 33.3% |       1 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

##### `grow` (`java.util.ArrayList`)

|     % | Samples | Caller | Location              |
| ----: | ------: | ------ | --------------------- |
| 66.7% |       2 | `grow` | `java.util.ArrayList` |
| 33.3% |       1 | `add`  | `java.util.ArrayList` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller             | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
| 66.7% |       2 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 33.3% |       1 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `signalWaiters` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 66.7% |       2 | `setDone`   | `java.util.concurrent.ForkJoinTask` |
| 33.3% |       1 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `<init>` (`java.util.stream.AbstractPipeline`)

|     % | Samples | Caller   | Location                             |
| ----: | ------: | -------- | ------------------------------------ |
| 66.7% |       2 | `<init>` | `java.util.stream.ReferencePipeline` |
| 33.3% |       1 | `<init>` | `java.util.stream.IntPipeline`       |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location              |
| -----: | ------: | -------- | --------------------- |
| 100.0% |       2 | `addAll` | `java.util.ArrayList` |

##### `inflate` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       2 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `XMark::work_without_timeout` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |       2 | `XMark::work` | `<unknown>` |

##### `XRelocateClosure<XRelocateSmallAllocator>::do_object` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 50.0% |       1 | `XPage::object_iterate`     | `<unknown>` |
| 50.0% |       1 | `XLiveMap::iterate_segment` | `<unknown>` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       2 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `nextNode` (`java.util.HashMap$HashIterator`)

|      % | Samples | Caller | Location                          |
| -----: | ------: | ------ | --------------------------------- |
| 100.0% |       2 | `next` | `java.util.HashMap$EntryIterator` |

##### `newNode` (`java.util.HashMap`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |       2 | `computeIfAbsent` | `java.util.HashMap` |

##### `newLength` (`jdk.internal.util.ArraysSupport`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       2 | `grow` | `java.util.ArrayList` |

##### `getAndSetAccess` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                                      |
| -----: | ------: | ------ | --------------------------------------------- |
| 100.0% |       2 | `push` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `add` (`java.util.ArrayDeque`)

|      % | Samples | Caller            | Location                                  |
| -----: | ------: | ----------------- | ----------------------------------------- |
| 100.0% |       2 | `releaseInflater` | `java.util.zip.ZipFile$CleanableResource` |

##### `valueOf` (`java.lang.Double`)

|      % | Samples | Caller                  | Location                                    |
| -----: | ------: | ----------------------- | ------------------------------------------- |
| 100.0% |       2 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks_post` (`<unknown>`)

|      % | Samples | Caller                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |       2 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       2 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `IndexSet::IndexSet` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       2 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |       1 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a3620` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |       1 | `forEach` | `java.util.HashMap` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |       1 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `lambda$generateData$5` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a1748` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller   | Location                                                   |
| -----: | ------: | -------- | ---------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `boxed` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |       1 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller           | Location                                                  |
| -----: | ------: | ---------------- | --------------------------------------------------------- |
| 100.0% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `XCollectedHeap::array_allocate` (`<unknown>`)

|      % | Samples | Caller            | Location    |
| -----: | ------: | ----------------- | ----------- |
| 100.0% |       1 | `_new_array_Java` | `<unknown>` |

##### `XMark::follow_array_object` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `XMark::work_without_timeout` | `<unknown>` |

##### `XHeap::unsafe_max_tlab_alloc` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `MemAllocator::allocate` | `<unknown>` |

##### `XLiveMap::iterate_segment` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |       1 | `XPage::object_iterate` | `<unknown>` |

##### `XHeap::select_relocation_set` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |       1 | `XDriver::gc` | `<unknown>` |

##### `XBarrierSetNMethod::nmethod_entry_barrier` (`<unknown>`)

|      % | Samples | Caller    | Location         |
| -----: | ------: | --------- | ---------------- |
| 100.0% |       1 | `ordinal` | `java.lang.Enum` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|      % | Samples | Caller | Location                 |
| -----: | ------: | ------ | ------------------------ |
| 100.0% |       1 | `read` | `java.util.jar.Manifest` |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `hashCode` | `jdk.internal.jimage.ImageStringsReader` |

##### `LinearScan::build_intervals` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `Scheduling::ComputeRegisterAntidependencies` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `Scheduling::DoScheduling` | `<unknown>` |

##### `Node_Backward_Iterator::next` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       1 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `IfFalseNode::Opcode` (`<unknown>`)

|      % | Samples | Caller                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `GraphBuilder::try_inline_full` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `GraphBuilder::try_inline` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `ciEnv::get_klass_by_name_impl` | `<unknown>` |

##### `MemNode::Ideal_common` (`<unknown>`)

|      % | Samples | Caller            | Location    |
| -----: | ------: | ----------------- | ----------- |
| 100.0% |       1 | `LoadNode::Ideal` | `<unknown>` |

##### `JVMState::JVMState` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       1 | `Compile::Compile` | `<unknown>` |

##### `MacroAssembler::legitimize_address` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `LIR_Assembler::reg2stack` | `<unknown>` |

##### `MachProjNode::bottom_type` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |       1 | `PhaseCFG::schedule_late` | `<unknown>` |

##### `ciInstanceKlass::get_canonical_holder` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `Compile::flatten_alias_type` | `<unknown>` |

##### `NodeHash::hash_delete` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       1 | `PhaseIterGVN::rehash_node_delayed` | `<unknown>` |

##### `MacroAssembler::pd_patch_instruction_size` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |       1 | `AbstractAssembler::bind` | `<unknown>` |

##### `PhaseOutput::fill_buffer` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `PhaseOutput::Output` | `<unknown>` |

##### `GraphBuilder::ScopeData::add_to_work_list` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function           | Location                                                               |
| ----: | ------: | ------------------ | ---------------------------------------------------------------------- |
| 89.5% |   2,630 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                                    |
| 89.5% |   2,630 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`                            |
| 74.5% |   2,191 | `scan`             | `java.util.concurrent.ForkJoinPool`                                    |
| 74.2% |   2,181 | `doExec`           | `java.util.concurrent.ForkJoinTask`                                    |
| 74.2% |   2,181 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
| 73.9% |   2,172 | `compute`          | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 73.9% |   2,172 | `exec`             | `java.util.concurrent.RecursiveTask`                                   |
| 66.9% |   1,967 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                                    |
| 66.9% |   1,967 | `join`             | `java.util.concurrent.ForkJoinTask`                                    |
| 62.4% |   1,834 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
| 26.1% |     768 | `computeDirectly`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 25.9% |     762 | `__psynch_cvwait`  | `<unknown>`                                                            |
| 25.0% |     735 | `park`             | `jdk.internal.misc.Unsafe`                                             |
| 24.9% |     732 | `Unsafe_Park`      | `<unknown>`                                                            |
| 24.7% |     727 | `Parker::park`     | `<unknown>`                                                            |
| 23.3% |     684 | `park`             | `java.util.concurrent.locks.LockSupport`                               |
| 21.0% |     617 | `merge`            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 21.0% |     616 | `combineResults`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 20.7% |     610 | `forEach`          | `java.util.HashMap`                                                    |
| 20.7% |     608 | `accept`           | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 25.9% |     762 | `__psynch_cvwait`                       | `<unknown>` |
| 24.9% |     732 | `Unsafe_Park`                           | `<unknown>` |
| 24.7% |     727 | `Parker::park`                          | `<unknown>` |
| 10.1% |     296 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  7.3% |     214 | `_pthread_start`                        | `<unknown>` |
|  7.3% |     214 | `thread_start`                          | `<unknown>` |
|  7.2% |     212 | `Thread::call_run`                      | `<unknown>` |
|  7.2% |     212 | `thread_native_entry`                   | `<unknown>` |
|  6.4% |     189 | `_new_array_Java`                       | `<unknown>` |
|  6.4% |     187 | `OptoRuntime::new_array_C`              | `<unknown>` |
|  6.2% |     183 | `MemAllocator::allocate`                | `<unknown>` |
|  6.2% |     182 | `InstanceKlass::allocate_objArray`      | `<unknown>` |
|  6.0% |     177 | `forward_copy_longs`                    | `<unknown>` |
|  3.9% |     114 | `__bzero`                               | `<unknown>` |
|  3.7% |     108 | `JavaThread::thread_main_inner`         | `<unknown>` |
|  3.0% |      89 | `WorkerThread::run`                     | `<unknown>` |
|  1.5% |      44 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|  1.4% |      40 | `PlatformMonitor::wait`                 | `<unknown>` |
|  1.3% |      37 | `Unsafe_Unpark`                         | `<unknown>` |
|  1.2% |      34 | `__psynch_cvsignal`                     | `<unknown>` |

##### Ours

|     % | Samples | Function                 | Location                                                               |
| ----: | ------: | ------------------------ | ---------------------------------------------------------------------- |
| 73.9% |   2,172 | `compute`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 26.1% |     768 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 21.0% |     617 | `merge`                  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 21.0% |     616 | `combineResults`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 20.7% |     608 | `accept`                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |
| 20.6% |     607 | `lambda$merge$7`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 17.4% |     512 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 17.1% |     502 | `lambda$merge$6`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 17.1% |     502 | `apply`                  | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a3620` |
| 15.1% |     444 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 14.6% |     428 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 12.6% |     371 | `lambda$run$0`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 12.6% |     371 | `call`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8` |
| 10.3% |     303 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 10.3% |     302 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 10.3% |     302 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| 10.1% |     296 | `average`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  9.2% |     270 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  9.2% |     270 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  1.9% |      56 | `launchHarnessClass`     | `org.renaissance.core.Launcher`                                        |

##### Garbage collector

|    % | Samples | Function                                                   | Location    |
| ---: | ------: | ---------------------------------------------------------- | ----------- |
| 6.3% |     184 | `XCollectedHeap::array_allocate`                           | `<unknown>` |
| 5.3% |     156 | `XBarrierSetRuntime::load_barrier_on_oop_array`            | `<unknown>` |
| 3.0% |      89 | `XTask::Task::work`                                        | `<unknown>` |
| 2.6% |      75 | `XMark::work`                                              | `<unknown>` |
| 2.5% |      74 | `XMark::work_without_timeout`                              | `<unknown>` |
| 1.5% |      44 | `XMark::mark_and_follow`                                   | `<unknown>` |
| 0.9% |      25 | `XObjectAllocator::alloc_object_in_shared_page`            | `<unknown>` |
| 0.7% |      22 | `XHeap::alloc_page`                                        | `<unknown>` |
| 0.7% |      21 | `XMark::follow_small_array`                                | `<unknown>` |
| 0.7% |      21 | `XPageAllocator::alloc_page`                               | `<unknown>` |
| 0.6% |      19 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded`  | `<unknown>` |
| 0.6% |      18 | `XMark::follow_array_object`                               | `<unknown>` |
| 0.5% |      16 | `XCollectedHeap::allocate_new_tlab`                        | `<unknown>` |
| 0.5% |      15 | `XBarrier::mark_barrier_on_oop_slow_path`                  | `<unknown>` |
| 0.5% |      14 | `XBarrier::relocate_or_mark`                               | `<unknown>` |
| 0.4% |      12 | `XMark::follow_object`                                     | `<unknown>` |
| 0.3% |      10 | `XPage::object_iterate`                                    | `<unknown>` |
| 0.3% |      10 | `XRelocateClosure<XRelocateSmallAllocator>::do_forwarding` | `<unknown>` |
| 0.3% |      10 | `XRelocateTask::work`                                      | `<unknown>` |
| 0.3% |       9 | `XCollectedHeap::mem_allocate`                             | `<unknown>` |

##### Standard library

|     % | Samples | Function           | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 89.5% |   2,630 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| 89.5% |   2,630 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| 74.5% |   2,191 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| 74.2% |   2,181 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| 74.2% |   2,181 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 73.9% |   2,172 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| 66.9% |   1,967 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| 66.9% |   1,967 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| 62.4% |   1,834 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 25.0% |     735 | `park`             | `jdk.internal.misc.Unsafe`                          |
| 23.3% |     684 | `park`             | `java.util.concurrent.locks.LockSupport`            |
| 20.7% |     610 | `forEach`          | `java.util.HashMap`                                 |
| 20.6% |     606 | `merge`            | `java.util.HashMap`                                 |
| 19.5% |     574 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
| 18.7% |     550 | `copyOf`           | `java.util.Arrays`                                  |
| 15.3% |     449 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| 14.8% |     435 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                 |
| 12.6% |     371 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
| 12.6% |     371 | `addAll`           | `java.util.ArrayList`                               |
| 10.1% |     298 | `toArray`          | `java.util.ArrayList`                               |

##### JIT

|     % | Samples | Function                 | Location    |
| ----: | ------: | ------------------------ | ----------- |
|  5.3% |     155 | `zero_blocks`            | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xb)`  | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xba)` | `<unknown>` |

##### Compiler

|    % | Samples | Function                                   | Location    |
| ---: | ------: | ------------------------------------------ | ----------- |
| 3.6% |     107 | `CompileBroker::compiler_thread_loop`      | `<unknown>` |
| 2.7% |      78 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
| 1.9% |      55 | `Compile::Compile`                         | `<unknown>` |
| 1.9% |      55 | `C2Compiler::compile_method`               | `<unknown>` |
| 1.0% |      29 | `CompileQueue::get`                        | `<unknown>` |
| 0.8% |      23 | `Compile::Code_Gen`                        | `<unknown>` |
| 0.6% |      19 | `Compilation::compile_method`              | `<unknown>` |
| 0.6% |      19 | `Compilation::Compilation`                 | `<unknown>` |
| 0.6% |      17 | `Compilation::compile_java_method`         | `<unknown>` |
| 0.5% |      16 | `Compile::Optimize`                        | `<unknown>` |
| 0.4% |      13 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
| 0.4% |      12 | `PhaseIdealLoop::build_and_optimize`       | `<unknown>` |
| 0.4% |      12 | `PhaseIdealLoop::PhaseIdealLoop`           | `<unknown>` |
| 0.3% |       9 | `Compilation::build_hir`                   | `<unknown>` |
| 0.3% |       8 | `PhaseChaitin::Register_Allocate`          | `<unknown>` |
| 0.2% |       7 | `PhaseCFG::do_global_code_motion`          | `<unknown>` |
| 0.2% |       7 | `GraphBuilder::GraphBuilder`               | `<unknown>` |
| 0.2% |       6 | `PhaseOutput::Output`                      | `<unknown>` |
| 0.2% |       6 | `PhaseCFG::global_code_motion`             | `<unknown>` |
| 0.2% |       6 | `PhaseIdealLoop::split_if_with_blocks`     | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   2,630 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,191 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |   2,181 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  84.1% |   1,834 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  26.3% |     574 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
|  20.2% |     440 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   2,181 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |   2,172 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   2,172 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   1,967 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   1,967 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,834 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 99.9% |     767 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 99.7% |     766 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.1% |       1 | `[unknown]`       | `<unknown>`                                                |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 94.8% |     722 | `Parker::park`              | `<unknown>` |
|  5.1% |      39 | `PlatformMonitor::wait`     | `<unknown>` |
|  0.1% |       1 | `PlatformEvent::park_nanos` | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 93.1% |     684 | `park`      | `java.util.concurrent.locks.LockSupport` |
|  6.9% |      51 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     732 | `park` | `jdk.internal.misc.Unsafe` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     727 | `Unsafe_Park` | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 55.8% |     382 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
| 44.2% |     302 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Caller           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.8% |     616 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.2% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     616 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 100.0% |     616 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     610 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |     608 | `forEach` | `java.util.HashMap` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |     607 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     606 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 64.1% |     368 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |
| 51.2% |     294 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 54.0% |     297 | `toArray` | `java.util.ArrayList` |
| 46.0% |     253 | `grow`    | `java.util.ArrayList` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 96.9% |     496 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  3.1% |      16 | `[unknown]`       | `<unknown>`                                                |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |     502 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a3620` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a3620`)

|      % | Samples | Caller  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |     502 | `merge` | `java.util.HashMap` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     449 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Caller            | Location                                                  |
| ----: | ------: | ----------------- | --------------------------------------------------------- |
| 96.4% |     428 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 96.4% |     428 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
|  3.6% |      16 | `[unknown]`       | `<unknown>`                                               |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     435 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     428 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     371 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |     371 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     371 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `addAll` (`java.util.ArrayList`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     371 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     303 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     302 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     302 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 100.0% |     302 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 56.4% |     168 | `addAll` | `java.util.ArrayList` |
| 43.6% |     130 | `<init>` | `java.util.ArrayList` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |     296 | `copyOf` | `java.util.Arrays` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     296 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     270 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     270 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     214 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     212 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     212 | `_pthread_start` | `<unknown>` |

##### `_new_array_Java` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 97.9% |     185 | `copyOf`              | `java.util.Arrays`                                         |
|  1.1% |       2 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.5% |       1 | `resize`              | `java.util.HashMap`                                        |
|  0.5% |       1 | `grow`                | `java.util.ArrayList`                                      |

##### `OptoRuntime::new_array_C` (`<unknown>`)

|      % | Samples | Caller            | Location    |
| -----: | ------: | ----------------- | ----------- |
| 100.0% |     187 | `_new_array_Java` | `<unknown>` |

##### `XCollectedHeap::array_allocate` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 98.9% |     182 | `InstanceKlass::allocate_objArray` | `<unknown>` |
|  0.5% |       1 | `_new_array_Java`                  | `<unknown>` |
|  0.5% |       1 | `OptoRuntime::new_array_C`         | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     183 | `XCollectedHeap::array_allocate` | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     182 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 91.5% |     162 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  8.5% |      15 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_array` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 82.7% |     129 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 17.3% |      27 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 63.2% |      98 | `merge`               | `java.util.HashMap`                                        |
| 33.5% |      52 | `copyOf`              | `java.util.Arrays`                                         |
|  2.6% |       4 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.6% |       1 | `grow`                | `java.util.ArrayList`                                      |

##### `__bzero` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 99.1% |     113 | `MemAllocator::allocate`                | `<unknown>` |
|  0.9% |       1 | `ComputeLinearScanOrder::compute_order` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     108 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     107 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      89 | `Thread::call_run` | `<unknown>` |

##### `XTask::Task::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      89 | `WorkerThread::run` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      78 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `XMark::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      75 | `XTask::Task::work` | `<unknown>` |

##### `XMark::work_without_timeout` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |      74 | `XMark::work` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller | Location                        |
| -----: | ------: | ------ | ------------------------------- |
| 100.0% |      56 | `main` | `org.renaissance.core.Launcher` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      55 | `C2Compiler::compile_method` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      55 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location              |
| -----: | ------: | -------- | --------------------- |
| 100.0% |      44 | `addAll` | `java.util.ArrayList` |

##### `XMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 97.7% |      43 | `XMark::work_without_timeout` | `<unknown>` |
|  2.3% |       1 | `XMark::work`                 | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 70.0% |      28 | `Monitor::wait`                         | `<unknown>` |
| 30.0% |      12 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |      37 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      34 | `Unsafe_Unpark` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      29 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `XObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|     % | Samples | Caller                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 64.0% |      16 | `XCollectedHeap::allocate_new_tlab` | `<unknown>` |
| 36.0% |       9 | `XCollectedHeap::mem_allocate`      | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      23 | `Compile::Compile` | `<unknown>` |

##### `XHeap::alloc_page` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      22 | `XObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `XMark::follow_small_array` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 76.2% |      16 | `XMark::follow_array_object`  | `<unknown>` |
| 23.8% |       5 | `XMark::work_without_timeout` | `<unknown>` |

##### `XPageAllocator::alloc_page` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      21 | `XHeap::alloc_page` | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 47.4% |       9 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 42.1% |       8 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  5.3% |       1 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      19 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      19 | `Compiler::compile_method` | `<unknown>` |

##### `XMark::follow_array_object` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      18 | `XMark::work_without_timeout` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      17 | `Compilation::compile_method` | `<unknown>` |

##### `XCollectedHeap::allocate_new_tlab` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |      16 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      16 | `Compile::Compile` | `<unknown>` |

##### `XBarrier::mark_barrier_on_oop_slow_path` (`<unknown>`)

|     % | Samples | Caller                                                                                                       | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
| 73.3% |      11 | `XMark::follow_small_array`                                                                                  | `<unknown>` |
|  6.7% |       1 | `XMark::follow_object`                                                                                       | `<unknown>` |
|  6.7% |       1 | `XMark::follow_array_object`                                                                                 | `<unknown>` |
|  6.7% |       1 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
|  6.7% |       1 | `XMark::work_without_timeout`                                                                                | `<unknown>` |

##### `XBarrier::relocate_or_mark` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 92.9% |      13 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
|  7.1% |       1 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 69.2% |       9 | `Compile::Optimize`       | `<unknown>` |
| 30.8% |       4 | `Compile::optimize_loops` | `<unknown>` |

##### `XMark::follow_object` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      12 | `XMark::mark_and_follow` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      12 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      12 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `XPage::object_iterate` (`<unknown>`)

|      % | Samples | Caller                                                     | Location    |
| -----: | ------: | ---------------------------------------------------------- | ----------- |
| 100.0% |      10 | `XRelocateClosure<XRelocateSmallAllocator>::do_forwarding` | `<unknown>` |

##### `XRelocateClosure<XRelocateSmallAllocator>::do_forwarding` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      10 | `XRelocateTask::work` | `<unknown>` |

##### `XRelocateTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      10 | `XTask::Task::work` | `<unknown>` |

##### `XCollectedHeap::mem_allocate` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       9 | `MemAllocator::allocate` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       9 | `Compilation::compile_java_method` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       8 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       7 | `Compile::Code_Gen` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       7 | `IRScope::IRScope` | `<unknown>` |

##### `PhaseOutput::Output` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       6 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseCFG::global_code_motion` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       6 | `PhaseCFG::do_global_code_motion` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       6 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|      % | Samples | Caller | Location                 |
| -----: | ------: | ------ | ------------------------ |
| 100.0% |       1 | `read` | `java.util.jar.Manifest` |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

|      % | Samples | Caller     | Location                                 |
| -----: | ------: | ---------- | ---------------------------------------- |
| 100.0% |       1 | `hashCode` | `jdk.internal.jimage.ImageStringsReader` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 83.3% |   2,191 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| 16.5% |     435 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|      % | Samples | Callee      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,630 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee         | Location                                      |
| ----: | ------: | -------------- | --------------------------------------------- |
| 99.5% |   2,181 | `topLevelExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.5% |      10 | `signalWork`   | `java.util.concurrent.ForkJoinPool`           |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee         | Location                                            |
| ----: | ------: | -------------- | --------------------------------------------------- |
| 99.6% |   2,172 | `exec`         | `java.util.concurrent.RecursiveTask`                |
| 17.0% |     371 | `exec`         | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  0.6% |      14 | `setDone`      | `java.util.concurrent.ForkJoinTask`                 |
| <0.1% |       1 | `ic_miss_stub` | `<unknown>`                                         |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   2,181 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|     % | Samples | Callee            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 90.6% |   1,967 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| 35.3% |     767 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 28.4% |     616 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 19.7% |     428 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 13.9% |     302 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   2,172 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee                     | Location                                      |
| ----: | ------: | -------------------------- | --------------------------------------------- |
| 93.2% |   1,834 | `tryRemoveAndExec`         | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 22.8% |     449 | `helpJoin`                 | `java.util.concurrent.ForkJoinPool`           |
| 15.4% |     302 | `park`                     | `java.util.concurrent.locks.LockSupport`      |
|  0.1% |       1 | `interrupted`              | `java.lang.Thread`                            |
|  0.1% |       1 | `resolve_opt_virtual_call` | `<unknown>`                                   |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee                     | Location                             |
| -----: | ------: | -------------------------- | ------------------------------------ |
| 100.0% |   1,967 | `awaitDone`                | `java.util.concurrent.ForkJoinTask`  |
|   0.2% |       3 | `resolve_opt_virtual_call` | `<unknown>`                          |
|   0.1% |       1 | `getRawResult`             | `java.util.concurrent.RecursiveTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee                     | Location                            |
| -----: | ------: | -------------------------- | ----------------------------------- |
| 100.0% |   1,834 | `doExec`                   | `java.util.concurrent.ForkJoinTask` |
|   0.1% |       1 | `resolve_opt_virtual_call` | `<unknown>`                         |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 99.7% |     766 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 64.6% |     496 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 35.2% |     270 | `collectClusters`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.1% |       1 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 99.6% |     732 | `Unsafe_Park`                                  | `<unknown>` |
|  0.1% |       1 | `JavaThreadParkedState::JavaThreadParkedState` | `<unknown>` |
|  0.1% |       1 | `JavaThread::threadObj`                        | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 99.3% |     727 | `Parker::park`                 | `<unknown>` |
|  0.3% |       2 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 99.3% |     722 | `__psynch_cvwait`             | `<unknown>` |
|  0.4% |       3 | `SafepointMechanism::process` | `<unknown>` |
|  0.1% |       1 | `JavaThread::is_interrupted`  | `<unknown>` |
|  0.1% |       1 | `_pthread_cond_wait`          | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     684 | `park` | `jdk.internal.misc.Unsafe` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee               | Location                           |
| ----: | ------: | -------------------- | ---------------------------------- |
| 98.9% |     610 | `forEach`            | `java.util.HashMap`                |
|  1.0% |       6 | `<init>`             | `java.util.HashMap`                |
|  0.2% |       1 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     616 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| 100.0% |     616 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forEach` (`java.util.HashMap`)

|     % | Samples | Callee   | Location                                                               |
| ----: | ------: | -------- | ---------------------------------------------------------------------- |
| 99.7% |     608 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`)

|     % | Samples | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 99.8% |     607 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee          | Location            |
| ----: | ------: | --------------- | ------------------- |
| 99.8% |     606 | `merge`         | `java.util.HashMap` |
|  0.2% |       1 | `SafepointBlob` | `<unknown>`         |

##### `merge` (`java.util.HashMap`)

|     % | Samples | Callee        | Location                                                               |
| ----: | ------: | ------------- | ---------------------------------------------------------------------- |
| 82.8% |     502 | `apply`       | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a3620` |
| 16.2% |      98 | `zero_blocks` | `<unknown>`                                                            |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     574 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 53.8% |     296 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 33.6% |     185 | `_new_array_Java`                       | `<unknown>` |
|  9.5% |      52 | `zero_blocks`                           | `<unknown>` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 59.2% |     303 | `distance`                                                | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  6.4% |      33 | `get`                                                     | `java.util.ArrayList`                                      |
|  1.8% |       9 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
|  0.8% |       4 | `zero_blocks`                                             | `<unknown>`                                                |
|  0.4% |       2 | `_new_array_Java`                                         | `<unknown>`                                                |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee   | Location              |
| ----: | ------: | -------- | --------------------- |
| 73.9% |     371 | `addAll` | `java.util.ArrayList` |
| 25.9% |     130 | `<init>` | `java.util.ArrayList` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a3620`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     502 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee          | Location                            |
| ----: | ------: | --------------- | ----------------------------------- |
| 98.0% |     440 | `doExec`        | `java.util.concurrent.ForkJoinTask` |
|  1.3% |       6 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                                                    | Location                                                  |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------- |
| 96.4% |     428 | `vectorSum`                                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 96.4% |     428 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  1.8% |       8 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                               |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee        | Location                                 |
| ----: | ------: | ------------- | ---------------------------------------- |
| 87.8% |     382 | `park`        | `java.util.concurrent.locks.LockSupport` |
| 11.7% |      51 | `parkUntil`   | `java.util.concurrent.locks.LockSupport` |
|  0.2% |       1 | `interrupted` | `java.lang.Thread`                       |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                                           | Location                                                  |
| ----: | ------: | ------------------------------------------------ | --------------------------------------------------------- |
| 63.1% |     270 | `accumulate`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  6.5% |      28 | `get`                                            | `java.util.ArrayList`                                     |
|  0.2% |       1 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`                                               |
|  0.2% |       1 | `DeoptimizationBlob`                             | `<unknown>`                                               |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee         | Location                                    |
| ----: | ------: | -------------- | ------------------------------------------- |
| 99.2% |     368 | `invoke`       | `java.util.concurrent.ForkJoinTask`         |
|  0.3% |       1 | `randomSample` | `org.renaissance.jdk.concurrent.JavaKMeans` |
|  0.3% |       1 | `<init>`       | `java.util.ArrayList`                       |
|  0.3% |       1 | `loadClass`    | `java.lang.ClassLoader`                     |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`)

|      % | Samples | Callee         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |     371 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Callee | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     371 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8` |

##### `addAll` (`java.util.ArrayList`)

|     % | Samples | Callee                           | Location              |
| ----: | ------: | -------------------------------- | --------------------- |
| 45.3% |     168 | `toArray`                        | `java.util.ArrayList` |
| 42.6% |     158 | `grow`                           | `java.util.ArrayList` |
| 11.9% |      44 | `arrayof_oop_disjoint_arraycopy` | `<unknown>`           |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|    % | Samples | Callee          | Location           |
| ---: | ------: | --------------- | ------------------ |
| 0.7% |       2 | `SafepointBlob` | `<unknown>`        |
| 0.3% |       1 | `doubleValue`   | `java.lang.Double` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee    | Location                                               |
| ----: | ------: | --------- | ------------------------------------------------------ |
| 98.0% |     296 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  1.7% |       5 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     302 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 100.0% |     302 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Callee   | Location           |
| ----: | ------: | -------- | ------------------ |
| 99.7% |     297 | `copyOf` | `java.util.Arrays` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Callee                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 54.7% |     162 | `forward_copy_longs`                            | `<unknown>` |
| 43.6% |     129 | `XBarrierSetRuntime::load_barrier_on_oop_array` | `<unknown>` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee      | Location                                                  |
| ----: | ------: | ----------- | --------------------------------------------------------- |
| 99.3% |     294 | `invoke`    | `java.util.concurrent.ForkJoinTask`                       |
|  0.3% |       1 | `loadClass` | `java.lang.ClassLoader`                                   |
|  0.3% |       1 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                     | Location              |
| ----: | ------: | -------------------------- | --------------------- |
| 44.1% |     119 | `add`                      | `java.util.ArrayList` |
| 21.5% |      58 | `computeIfAbsent`          | `java.util.HashMap`   |
| 10.7% |      29 | `get`                      | `java.util.ArrayList` |
|  0.7% |       2 | `SafepointBlob`            | `<unknown>`           |
|  0.7% |       2 | `resolve_opt_virtual_call` | `<unknown>`           |

##### `_pthread_start` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 99.1% |     212 | `thread_native_entry` | `<unknown>` |
|  0.5% |       1 | `_pthread_exit`       | `<unknown>` |
|  0.5% |       1 | `ThreadJavaMain`      | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     214 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 50.9% |     108 | `JavaThread::thread_main_inner` | `<unknown>` |
| 42.0% |      89 | `WorkerThread::run`             | `<unknown>` |
|  2.8% |       6 | `WatcherThread::run`            | `<unknown>` |
|  2.4% |       5 | `ConcurrentGCThread::run`       | `<unknown>` |
|  1.9% |       4 | `VMThread::run`                 | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     212 | `Thread::call_run` | `<unknown>` |

##### `_new_array_Java` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 98.9% |     187 | `OptoRuntime::new_array_C`       | `<unknown>` |
|  0.5% |       1 | `XCollectedHeap::array_allocate` | `<unknown>` |
|  0.5% |       1 | `pthread_jit_write_protect_np`   | `<unknown>` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 97.3% |     182 | `InstanceKlass::allocate_objArray` | `<unknown>` |
|  1.1% |       2 | `pthread_jit_write_protect_np`     | `<unknown>` |
|  0.5% |       1 | `SafepointMechanism::process`      | `<unknown>` |
|  0.5% |       1 | `XCollectedHeap::array_allocate`   | `<unknown>` |

##### `XCollectedHeap::array_allocate` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 99.5% |     183 | `MemAllocator::allocate` | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 61.7% |     113 | `__bzero`                                     | `<unknown>` |
| 14.8% |      27 | `ObjArrayAllocator::initialize`               | `<unknown>` |
| 10.4% |      19 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |
|  4.9% |       9 | `XCollectedHeap::mem_allocate`                | `<unknown>` |
|  4.4% |       8 | `XObjArrayAllocator::initialize`              | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     182 | `XCollectedHeap::array_allocate` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|     % | Samples | Callee                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 99.1% |     107 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|  0.9% |       1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 72.9% |      78 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
| 27.1% |      29 | `CompileQueue::get`                        | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Callee              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      89 | `XTask::Task::work` | `<unknown>` |

##### `XTask::Task::work` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 84.3% |      75 | `XMark::work`                         | `<unknown>` |
| 11.2% |      10 | `XRelocateTask::work`                 | `<unknown>` |
|  3.4% |       3 | `XNMethodTableIteration::nmethods_do` | `<unknown>` |
|  1.1% |       1 | `XProcessWeakRootsTask::work`         | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 70.5% |      55 | `C2Compiler::compile_method`    | `<unknown>` |
| 24.4% |      19 | `Compiler::compile_method`      | `<unknown>` |
|  2.6% |       2 | `ciEnv::get_method_from_handle` | `<unknown>` |
|  1.3% |       1 | `ciEnv::~ciEnv`                 | `<unknown>` |
|  1.3% |       1 | `CompilationLog::log_compile`   | `<unknown>` |

##### `XMark::work` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 98.7% |      74 | `XMark::work_without_timeout` | `<unknown>` |
|  1.3% |       1 | `XMark::mark_and_follow`      | `<unknown>` |

##### `XMark::work_without_timeout` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 58.1% |      43 | `XMark::mark_and_follow`           | `<unknown>` |
| 24.3% |      18 | `XMark::follow_array_object`       | `<unknown>` |
|  6.8% |       5 | `XMark::follow_small_array`        | `<unknown>` |
|  5.4% |       4 | `XMark::try_terminate`             | `<unknown>` |
|  1.4% |       1 | `XMarkThreadLocalStacks::pop_slow` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                      | Location                        |
| ----: | ------: | --------------------------- | ------------------------------- |
| 98.2% |      55 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher` |
|  1.8% |       1 | `createScratchRoot`         | `org.renaissance.core.Launcher` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 41.8% |      23 | `Compile::Code_Gen`          | `<unknown>` |
| 29.1% |      16 | `Compile::Optimize`          | `<unknown>` |
| 21.8% |      12 | `ParseGenerator::generate`   | `<unknown>` |
|  1.8% |       1 | `JVMState::JVMState`         | `<unknown>` |
|  1.8% |       1 | `PhaseIterGVN::PhaseIterGVN` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      55 | `Compile::Compile` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|     % | Samples | Callee                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 61.4% |      27 | `XBarrierSetRuntime::load_barrier_on_oop_array` | `<unknown>` |
| 34.1% |      15 | `forward_copy_longs`                            | `<unknown>` |

##### `XMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Callee                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 27.3% |      12 | `XMark::follow_object`    | `<unknown>` |
|  2.3% |       1 | `XLiveMap::reset_segment` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 97.5% |      39 | `__psynch_cvwait`    | `<unknown>` |
|  2.5% |       1 | `_pthread_cond_wait` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 91.9% |      34 | `__psynch_cvsignal`                     | `<unknown>` |
|  2.7% |       1 | `Parker::unpark`                        | `<unknown>` |
|  2.7% |       1 | `pthread_jit_write_protect_np`          | `<unknown>` |
|  2.7% |       1 | `ThreadsListHandle::~ThreadsListHandle` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Callee          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      29 | `Monitor::wait` | `<unknown>` |

##### `XObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 88.0% |      22 | `XHeap::alloc_page`         | `<unknown>` |
| 12.0% |       3 | `XPageAllocator::free_page` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 34.8% |       8 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| 30.4% |       7 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
| 26.1% |       6 | `PhaseOutput::Output`             | `<unknown>` |
|  8.7% |       2 | `Matcher::match`                  | `<unknown>` |

##### `XHeap::alloc_page` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 95.5% |      21 | `XPageAllocator::alloc_page` | `<unknown>` |
|  4.5% |       1 | `is_init_completed`          | `<unknown>` |

##### `XMark::follow_small_array` (`<unknown>`)

|     % | Samples | Callee                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 52.4% |      11 | `XBarrier::mark_barrier_on_oop_slow_path`           | `<unknown>` |
|  4.8% |       1 | `void XMark::mark_object<true, true, false, false>` | `<unknown>` |

##### `XPageAllocator::alloc_page` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 42.9% |       9 | `XPageAllocator::alloc_page_finalize` | `<unknown>` |
| 33.3% |       7 | `OSXSemaphore::OSXSemaphore`          | `<unknown>` |
|  9.5% |       2 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |
|  4.8% |       1 | `XPageAllocator::alloc_page_common`   | `<unknown>` |
|  4.8% |       1 | `_pthread_mutex_firstfit_lock_slow`   | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 68.4% |      13 | `XBarrier::relocate_or_mark` | `<unknown>` |
| 15.8% |       3 | `XRelocate::relocate_object` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 89.5% |      17 | `Compilation::compile_java_method` | `<unknown>` |
| 10.5% |       2 | `ciEnv::register_method`           | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      19 | `Compilation::compile_method` | `<unknown>` |

##### `XMark::follow_array_object` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 88.9% |      16 | `XMark::follow_small_array`               | `<unknown>` |
|  5.6% |       1 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 52.9% |       9 | `Compilation::build_hir`      | `<unknown>` |
| 29.4% |       5 | `Compilation::emit_lir`       | `<unknown>` |
| 17.6% |       3 | `Compilation::emit_code_body` | `<unknown>` |

##### `XCollectedHeap::allocate_new_tlab` (`<unknown>`)

|      % | Samples | Callee                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      16 | `XObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 56.3% |       9 | `PhaseIdealLoop::optimize`                | `<unknown>` |
| 25.0% |       4 | `Compile::optimize_loops`                 | `<unknown>` |
|  6.3% |       1 | `PhaseMacroExpand::expand_macro_nodes`    | `<unknown>` |
|  6.3% |       1 | `PhaseMacroExpand::eliminate_macro_nodes` | `<unknown>` |
|  6.3% |       1 | `PhaseCCP::PhaseCCP`                      | `<unknown>` |

##### `XBarrier::mark_barrier_on_oop_slow_path` (`<unknown>`)

|     % | Samples | Callee                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 33.3% |       5 | `void XMark::mark_object<true, true, false, false>` | `<unknown>` |
| 13.3% |       2 | `_tlv_get_addr`                                     | `<unknown>` |

##### `XBarrier::relocate_or_mark` (`<unknown>`)

|     % | Samples | Callee                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 35.7% |       5 | `void XMark::mark_object<false, true, false, true>` | `<unknown>` |
| 14.3% |       2 | `_tlv_get_addr`                                     | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 92.3% |      12 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
|  7.7% |       1 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `XMark::follow_object` (`<unknown>`)

|    % | Samples | Callee                                                                                                       | Location    |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
| 8.3% |       1 | `XBarrier::mark_barrier_on_oop_slow_path`                                                                    | `<unknown>` |
| 8.3% |       1 | `void InstanceMirrorKlass::oop_oop_iterate<oopDesc*, XMarkBarrierOopClosure<false>>`                         | `<unknown>` |
| 8.3% |       1 | `ClassLoaderData::oops_do`                                                                                   | `<unknown>` |
| 8.3% |       1 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 50.0% |       6 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| 25.0% |       3 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
|  8.3% |       1 | `IdealLoopTree::policy_range_check`    | `<unknown>` |
|  8.3% |       1 | `RegionNode::is_CFG`                   | `<unknown>` |
|  8.3% |       1 | `PhaseIdealLoop::build_loop_tree`      | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      12 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `XPage::object_iterate` (`<unknown>`)

|     % | Samples | Callee                                                 | Location    |
| ----: | ------: | ------------------------------------------------------ | ----------- |
| 90.0% |       9 | `XLiveMap::iterate_segment`                            | `<unknown>` |
| 10.0% |       1 | `XRelocateClosure<XRelocateSmallAllocator>::do_object` | `<unknown>` |

##### `XRelocateClosure<XRelocateSmallAllocator>::do_forwarding` (`<unknown>`)

|      % | Samples | Callee                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      10 | `XPage::object_iterate` | `<unknown>` |

##### `XRelocateTask::work` (`<unknown>`)

|      % | Samples | Callee                                                     | Location    |
| -----: | ------: | ---------------------------------------------------------- | ----------- |
| 100.0% |      10 | `XRelocateClosure<XRelocateSmallAllocator>::do_forwarding` | `<unknown>` |

##### `XCollectedHeap::mem_allocate` (`<unknown>`)

|      % | Samples | Callee                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       9 | `XObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 77.8% |       7 | `IR::IR`                           | `<unknown>` |
| 11.1% |       1 | `IR::compute_code`                 | `<unknown>` |
| 11.1% |       1 | `RangeCheckElimination::eliminate` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 62.5% |       5 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |
| 12.5% |       1 | `PhaseChaitin::gather_lrg_masks`   | `<unknown>` |
| 12.5% |       1 | `PhaseChaitin::merge_multidefs`    | `<unknown>` |
| 12.5% |       1 | `PhaseChaitin::build_ifg_virtual`  | `<unknown>` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 85.7% |       6 | `PhaseCFG::global_code_motion`   | `<unknown>` |
| 14.3% |       1 | `PhaseCFG::build_dominator_tree` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 85.7% |       6 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
| 14.3% |       1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `PhaseOutput::Output` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 50.0% |       3 | `PhaseOutput::fill_buffer`      | `<unknown>` |
| 16.7% |       1 | `Scheduling::DoScheduling`      | `<unknown>` |
| 16.7% |       1 | `PhaseOutput::init_buffer`      | `<unknown>` |
| 16.7% |       1 | `PhaseOutput::shorten_branches` | `<unknown>` |

##### `PhaseCFG::global_code_motion` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 50.0% |       3 | `PhaseCFG::schedule_late`           | `<unknown>` |
| 16.7% |       1 | `Node_Backward_Iterator::next`      | `<unknown>` |
| 16.7% |       1 | `PhaseCFG::schedule_pinned_nodes`   | `<unknown>` |
| 16.7% |       1 | `PhaseCFG::partial_latency_of_defs` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks` (`<unknown>`)

|     % | Samples | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 33.3% |       2 | `PhaseIdealLoop::split_if_with_blocks_post` | `<unknown>` |
| 16.7% |       1 | `IfFalseNode::Opcode`                       | `<unknown>` |
| 16.7% |       1 | `IfNode::Opcode`                            | `<unknown>` |
| 16.7% |       1 | `PhaseIdealLoop::split_if_with_blocks_pre`  | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 12.8% |     377 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.9% |      84 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  2.0% |      58 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.7% |      49 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.7% |      49 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.4% |      40 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  1.3% |      37 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  1.0% |      30 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  1.0% |      30 | `XMark::mark_and_follow` ← `XMark::work_without_timeout` ← `XMark::work` ← `XTask::Task::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  1.0% |      28 | `__bzero` ← `MemAllocator::allocate` ← `XCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a3620`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.9% |      27 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.9% |      27 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.9% |      26 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.9% |      26 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.9% |      25 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.8% |      23 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.7% |      22 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.7% |      20 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)              |
|  0.7% |      20 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.6% |      19 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
