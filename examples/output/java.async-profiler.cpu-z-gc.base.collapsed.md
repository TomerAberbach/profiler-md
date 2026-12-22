# Sampling profile

Collected 4,013 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Native            | 45.2% |   1,812 |
| Ours              | 24.8% |     996 |
| JIT               | 11.4% |     459 |
| Garbage collector |  8.6% |     346 |
| Standard library  |  8.3% |     335 |
| Compiler          |  1.5% |      61 |
| Unknown           |  0.1% |       4 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 3,539 samples (88.2%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 3,539 samples (88.2%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 3,139 samples (78.2%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 3,103 samples (77.3%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 3,102 samples (77.3%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── … 1,213 samples (30.2%) merge at java.util.HashMap
│       │   │       │   ├── 941 samples (23.4%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0
│       │   │       │   │   └── 941 samples (23.4%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │   │       ├── 640 samples (15.9%) addAll at java.util.ArrayList
│       │   │       │   │       │   ├── 315 samples (7.8%) toArray
│       │   │       │   │       │   │   └── 314 samples (7.8%) copyOf at java.util.Arrays
│       │   │       │   │       │   │       ├── 222 samples (5.5%) arrayof_oop_disjoint_arraycopy_uninit
│       │   │       │   │       │   │       │   ├── 180 samples (4.5%, self 9.8% globally) forward_copy_longs
│       │   │       │   │       │   │       │   └── 41 samples (1.0%, self 4.1% globally) XBarrierSetRuntime::load_barrier_on_oop_array
│       │   │       │   │       │   │       └── 90 samples (2.2%) 2 more callees, led by (2.2%) _new_array_Java
│       │   │       │   │       │   ├── 279 samples (7.0%) grow
│       │   │       │   │       │   │   └── 279 samples (7.0%, self 1.2% globally) copyOf at java.util.Arrays
│       │   │       │   │       │   │       ├── … 211 samples (5.3%) MemAllocator::allocate
│       │   │       │   │       │   │       │   ├── 144 samples (3.6%, self 5.9% globally) __bzero
│       │   │       │   │       │   │       │   └── 67 samples (1.7%) 5 more callees, led by (0.7%) ObjArrayAllocator::initialize
│       │   │       │   │       │   │       └── 63 samples (1.6%) arrayof_oop_disjoint_arraycopy_uninit …
│       │   │       │   │       │   └── 46 samples (1.1%) arrayof_oop_disjoint_arraycopy …
│       │   │       │   │       └── 298 samples (7.4%) <init> at java.util.ArrayList …
│       │   │       │   └── 265 samples (6.6%, self 11.3% globally) zero_blocks
│       │   │       ├── 1,102 samples (27.5%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 633 samples (15.8%, self 4.3%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 393 samples (9.8%, self 9.7%) distance
│       │   │       │   │   └── 67 samples (1.7%) 5 more callees, led by (0.9%) get at java.util.ArrayList
│       │   │       │   └── … 468 samples (11.7%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask …
│       │   │       ├── 364 samples (9.1%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 362 samples (9.0%, self 2.7%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 225 samples (5.6%) accumulate
│       │   │       │       └── 29 samples (0.7%) get at java.util.ArrayList …
│       │   │       ├── … 353 samples (8.8%) Unsafe_Park
│       │   │       │   └── 350 samples (8.7%) Parker::park
│       │   │       │       └── 348 samples (8.7%, self 19.7% globally) __psynch_cvwait
│       │   │       └── 13 samples (0.3%) fork at java.util.concurrent.ForkJoinTask
│       │   └── … 28 samples (0.7%) __psynch_cvsignal
│       └── 390 samples (9.7%) awaitWork …
└── 474 samples (11.8%) 8 more root frames, led by (7.7%) thread_start
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                            | Location                                                   |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------------------- |
| 19.7% |     789 | `__psynch_cvwait`                                   | `<unknown>`                                                |
| 11.3% |     455 | `zero_blocks`                                       | `<unknown>`                                                |
|  9.8% |     394 | `forward_copy_longs`                                | `<unknown>`                                                |
|  9.7% |     389 | `distance`                                          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.9% |     236 | `__bzero`                                           | `<unknown>`                                                |
|  5.6% |     225 | `accumulate`                                        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  4.4% |     178 | `findNearestCentroid`                               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  4.1% |     166 | `XBarrierSetRuntime::load_barrier_on_oop_array`     | `<unknown>`                                                |
|  2.7% |     108 | `vectorSum`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  2.4% |      95 | `ObjArrayAllocator::initialize`                     | `<unknown>`                                                |
|  2.1% |      86 | `elementData`                                       | `java.util.ArrayList`                                      |
|  1.8% |      73 | `computeIfAbsent`                                   | `java.util.HashMap`                                        |
|  1.4% |      57 | `collectClusters`                                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.2% |      48 | `copyOf`                                            | `java.util.Arrays`                                         |
|  1.1% |      45 | `__psynch_cvsignal`                                 | `<unknown>`                                                |
|  0.9% |      35 | `__psynch_mutexwait`                                | `<unknown>`                                                |
|  0.8% |      31 | `XMark::mark_and_follow`                            | `<unknown>`                                                |
|  0.7% |      27 | `add`                                               | `java.util.ArrayList`                                      |
|  0.6% |      24 | `void XMark::mark_object<true, true, false, false>` | `<unknown>`                                                |
|  0.5% |      19 | `_platform_memset`                                  | `<unknown>`                                                |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                                    | Location    |
| ----: | ------: | ----------------------------------------------------------- | ----------- |
| 19.7% |     789 | `__psynch_cvwait`                                           | `<unknown>` |
|  9.8% |     394 | `forward_copy_longs`                                        | `<unknown>` |
|  5.9% |     236 | `__bzero`                                                   | `<unknown>` |
|  2.4% |      95 | `ObjArrayAllocator::initialize`                             | `<unknown>` |
|  1.1% |      45 | `__psynch_cvsignal`                                         | `<unknown>` |
|  0.9% |      35 | `__psynch_mutexwait`                                        | `<unknown>` |
|  0.5% |      19 | `_platform_memset`                                          | `<unknown>` |
|  0.4% |      16 | `mach_msg2_trap`                                            | `<unknown>` |
|  0.4% |      15 | `inflate_fast`                                              | `<unknown>` |
|  0.3% |      13 | `semaphore_wait_trap`                                       | `<unknown>` |
|  0.3% |      11 | `_tlv_get_addr`                                             | `<unknown>` |
|  0.2% |       8 | `pthread_jit_write_protect_np`                              | `<unknown>` |
|  0.1% |       6 | `InstanceKlass::find_method_index`                          | `<unknown>` |
|  0.1% |       6 | `arrayof_oop_disjoint_arraycopy_uninit`                     | `<unknown>` |
|  0.1% |       5 | `Parker::park`                                              | `<unknown>` |
|  0.1% |       5 | `__semwait_signal`                                          | `<unknown>` |
|  0.1% |       4 | `sys_icache_invalidate`                                     | `<unknown>` |
|  0.1% |       3 | `__psynch_mutexdrop`                                        | `<unknown>` |
| <0.1% |       2 | `MemAllocator::Allocation::notify_allocation_jvmti_sampler` | `<unknown>` |
| <0.1% |       2 | `ObjAllocator::initialize`                                  | `<unknown>` |

##### Ours

|     % | Samples | Function                   | Location                                                               |
| ----: | ------: | -------------------------- | ---------------------------------------------------------------------- |
|  9.7% |     389 | `distance`                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  5.6% |     225 | `accumulate`               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  4.4% |     178 | `findNearestCentroid`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  2.7% |     108 | `vectorSum`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  1.4% |      57 | `collectClusters`          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  0.3% |      12 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  0.1% |       6 | `lambda$generateData$3`    | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  0.1% |       3 | `add`                      | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  0.1% |       3 | `createSubtask`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  0.1% |       3 | `lambda$merge$6`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| <0.1% |       2 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| <0.1% |       1 | `<init>`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| <0.1% |       1 | `apply`                    | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801125b10` |
| <0.1% |       1 | `combineResults`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| <0.1% |       1 | `combineResults`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| <0.1% |       1 | `compute`                  | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| <0.1% |       1 | `computeClusterAverages`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| <0.1% |       1 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| <0.1% |       1 | `createSubtask`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| <0.1% |       1 | `div`                      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |

##### JIT

|     % | Samples | Function                | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 11.3% |     455 | `zero_blocks`           | `<unknown>` |
| <0.1% |       2 | `vtable stub`           | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xb)` | `<unknown>` |
| <0.1% |       1 | `itable stub`           | `<unknown>` |

##### Garbage collector

|     % | Samples | Function                                                                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
|  4.1% |     166 | `XBarrierSetRuntime::load_barrier_on_oop_array`                                                              | `<unknown>` |
|  0.8% |      31 | `XMark::mark_and_follow`                                                                                     | `<unknown>` |
|  0.6% |      24 | `void XMark::mark_object<true, true, false, false>`                                                          | `<unknown>` |
|  0.4% |      17 | `XObjArrayAllocator::initialize`                                                                             | `<unknown>` |
|  0.3% |      12 | `XBarrier::relocate_or_mark`                                                                                 | `<unknown>` |
|  0.3% |      12 | `void XMark::mark_object<false, true, false, true>`                                                          | `<unknown>` |
|  0.3% |      11 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
|  0.2% |       9 | `XMark::follow_object`                                                                                       | `<unknown>` |
|  0.2% |       9 | `XRelocate::relocate_object`                                                                                 | `<unknown>` |
|  0.2% |       8 | `XBarrier::mark_barrier_on_oop_slow_path`                                                                    | `<unknown>` |
|  0.2% |       8 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                    | `<unknown>` |
|  0.1% |       6 | `XMark::work_without_timeout`                                                                                | `<unknown>` |
|  0.1% |       5 | `XMark::follow_small_array`                                                                                  | `<unknown>` |
|  0.1% |       5 | `XRelocateClosure<XRelocateSmallAllocator>::relocate_object`                                                 | `<unknown>` |
|  0.1% |       4 | `XLiveMap::iterate_segment`                                                                                  | `<unknown>` |
| <0.1% |       2 | `XHeap::select_relocation_set`                                                                               | `<unknown>` |
| <0.1% |       2 | `XMarkStackAllocator::alloc_magazine`                                                                        | `<unknown>` |
| <0.1% |       2 | `XObjectAllocator::alloc_object`                                                                             | `<unknown>` |
| <0.1% |       2 | `XObjectAllocator::alloc_object_in_shared_page`                                                              | `<unknown>` |
| <0.1% |       1 | `XBarrier::load_barrier_on_oop_slow_path`                                                                    | `<unknown>` |

##### Standard library

|     % | Samples | Function           | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
|  2.1% |      86 | `elementData`      | `java.util.ArrayList`                         |
|  1.8% |      73 | `computeIfAbsent`  | `java.util.HashMap`                           |
|  1.2% |      48 | `copyOf`           | `java.util.Arrays`                            |
|  0.7% |      27 | `add`              | `java.util.ArrayList`                         |
|  0.2% |       9 | `checkIndex`       | `java.util.Objects`                           |
|  0.2% |       9 | `hash`             | `java.util.HashMap`                           |
|  0.2% |       8 | `newNode`          | `java.util.HashMap`                           |
|  0.1% |       6 | `merge`            | `java.util.HashMap`                           |
|  0.1% |       5 | `get`              | `java.util.ArrayList`                         |
|  0.1% |       5 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|  0.1% |       4 | `toArray`          | `java.util.ArrayList`                         |
|  0.1% |       3 | `forEach`          | `java.util.HashMap`                           |
|  0.1% |       3 | `nextNode`         | `java.util.HashMap$HashIterator`              |
|  0.1% |       3 | `runWorker`        | `java.util.concurrent.ForkJoinPool`           |
| <0.1% |       2 | `compareAndSet`    | `java.util.concurrent.atomic.AtomicLong`      |
| <0.1% |       2 | `doubleValue`      | `java.lang.Double`                            |
| <0.1% |       2 | `resize`           | `java.util.HashMap`                           |
| <0.1% |       2 | `scan`             | `java.util.concurrent.ForkJoinPool`           |
| <0.1% |       2 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| <0.1% |       2 | `valueOf`          | `java.lang.Double`                            |

##### Compiler

|     % | Samples | Function                                         | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| <0.1% |       2 | `LinearScan::assign_reg_num`                     | `<unknown>` |
| <0.1% |       2 | `PhaseAggressiveCoalesce::insert_copies`         | `<unknown>` |
| <0.1% |       2 | `PhaseCFG::schedule_early`                       | `<unknown>` |
| <0.1% |       2 | `PhaseChaitin::gather_lrg_masks`                 | `<unknown>` |
| <0.1% |       2 | `PhaseChaitin::post_allocate_copy_removal`       | `<unknown>` |
| <0.1% |       2 | `TypeOopPtr::TypeOopPtr`                         | `<unknown>` |
| <0.1% |       2 | `ciObjectFactory::get_metadata`                  | `<unknown>` |
| <0.1% |       1 | `AddNode::hash`                                  | `<unknown>` |
| <0.1% |       1 | `ArrayCopyNode::connect_outputs`                 | `<unknown>` |
| <0.1% |       1 | `Compile::Init`                                  | `<unknown>` |
| <0.1% |       1 | `Compile::find_alias_type`                       | `<unknown>` |
| <0.1% |       1 | `DebugInformationRecorder::describe_scope`       | `<unknown>` |
| <0.1% |       1 | `GraphBuilder::iterate_bytecodes_for_block`      | `<unknown>` |
| <0.1% |       1 | `GraphBuilder::state_at_entry`                   | `<unknown>` |
| <0.1% |       1 | `IfNode::pinned`                                 | `<unknown>` |
| <0.1% |       1 | `LIRGenerator::do_CheckCast`                     | `<unknown>` |
| <0.1% |       1 | `LIRGenerator::load_immediate`                   | `<unknown>` |
| <0.1% |       1 | `LIR_Assembler::record_non_safepoint_debug_info` | `<unknown>` |
| <0.1% |       1 | `LIR_OpVisitState::do_input`                     | `<unknown>` |
| <0.1% |       1 | `LinearScan::create_interval`                    | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 91.5% |     722 | `Parker::park`          | `<unknown>` |
|  8.5% |      67 | `PlatformMonitor::wait` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 58.2% |     265 | `merge`               | `java.util.HashMap`                                        |
| 33.2% |     151 | `copyOf`              | `java.util.Arrays`                                         |
|  5.9% |      27 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.0% |       9 | `grow`                | `java.util.ArrayList`                                      |
|  0.7% |       3 | `resize`              | `java.util.HashMap`                                        |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 96.2% |     379 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  3.8% |      15 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     389 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__bzero` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |     236 | `MemAllocator::allocate` | `<unknown>` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     225 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 97.2% |     173 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.8% |       5 | `[unknown]`       | `<unknown>`                                                |

##### `XBarrierSetRuntime::load_barrier_on_oop_array` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 80.7% |     134 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 19.3% |      32 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     108 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 97.9% |      93 | `MemAllocator::allocate`          | `<unknown>` |
|  2.1% |       2 | `CollectedHeap::fill_with_object` | `<unknown>` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      86 | `get`  | `java.util.ArrayList` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      73 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      57 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 89.6% |      43 | `grow`    | `java.util.ArrayList` |
| 10.4% |       5 | `toArray` | `java.util.ArrayList` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      45 | `Unsafe_Unpark` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      35 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `XMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 83.9% |      26 | `XMark::work_without_timeout` | `<unknown>` |
| 16.1% |       5 | `XMark::work`                 | `<unknown>` |

##### `add` (`java.util.ArrayList`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 85.2% |      23 | `add`             | `java.util.ArrayList`                                      |
| 14.8% |       4 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `void XMark::mark_object<true, true, false, false>` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 83.3% |      20 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |
| 16.7% |       4 | `XMark::follow_small_array`               | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 78.9% |      15 | `MemAllocator::allocate`          | `<unknown>` |
| 10.5% |       2 | `Matcher::Label_Root`             | `<unknown>` |
|  5.3% |       1 | `GraphBuilder::append_with_bci`   | `<unknown>` |
|  5.3% |       1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `XObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      17 | `MemAllocator::allocate` | `<unknown>` |

##### `mach_msg2_trap` (`<unknown>`)

|     % | Samples | Caller                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 56.3% |       9 | `semaphore_create`         | `<unknown>` |
| 37.5% |       6 | `semaphore_destroy`        | `<unknown>` |
|  6.3% |       1 | `_kernelrpc_mach_vm_remap` | `<unknown>` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      15 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 53.8% |       7 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
| 46.2% |       6 | `WorkerThread::run`              | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Caller      | Location                                               |
| ----: | ------: | ----------- | ------------------------------------------------------ |
| 83.3% |      10 | `[unknown]` | `<unknown>`                                            |
| 16.7% |       2 | `compute`   | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `XBarrier::relocate_or_mark` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 91.7% |      11 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
|  8.3% |       1 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `void XMark::mark_object<false, true, false, true>` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      12 | `XBarrier::relocate_or_mark` | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|     % | Samples | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 27.3% |       3 | `XBarrier::relocate_or_mark`                | `<unknown>` |
| 18.2% |       2 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| 18.2% |       2 | `XBarrier::mark_barrier_on_oop_slow_path`   | `<unknown>` |
|  9.1% |       1 | `Optimizer::eliminate_null_checks`          | `<unknown>` |
|  9.1% |       1 | `TypeAryPtr::add_offset`                    | `<unknown>` |

##### `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 63.6% |       7 | `XMark::follow_object`   | `<unknown>` |
| 36.4% |       4 | `XMark::mark_and_follow` | `<unknown>` |

##### `XMark::follow_object` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       9 | `XMark::mark_and_follow` | `<unknown>` |

##### `XRelocate::relocate_object` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 88.9% |       8 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
| 11.1% |       1 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       9 | `get`  | `java.util.ArrayList` |

##### `hash` (`java.util.HashMap`)

|     % | Samples | Caller            | Location            |
| ----: | ------: | ----------------- | ------------------- |
| 88.9% |       8 | `computeIfAbsent` | `java.util.HashMap` |
| 11.1% |       1 | `merge`           | `java.util.HashMap` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 25.0% |       2 | `Unsafe_Park`             | `<unknown>` |
| 25.0% |       2 | `Unsafe_Unpark`           | `<unknown>` |
| 25.0% |       2 | `_new_array_Java`         | `<unknown>` |
| 12.5% |       1 | `InterpreterRuntime::ldc` | `<unknown>` |
| 12.5% |       1 | `JVM_IHashCode`           | `<unknown>` |

##### `XBarrier::mark_barrier_on_oop_slow_path` (`<unknown>`)

|     % | Samples | Caller                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 75.0% |       6 | `XMark::follow_small_array`  | `<unknown>` |
| 12.5% |       1 | `XMark::follow_array_object` | `<unknown>` |
| 12.5% |       1 | `XMarkOopClosure::do_oop`    | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 37.5% |       3 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 25.0% |       2 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 12.5% |       1 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

##### `newNode` (`java.util.HashMap`)

|     % | Samples | Caller            | Location            |
| ----: | ------: | ----------------- | ------------------- |
| 62.5% |       5 | `computeIfAbsent` | `java.util.HashMap` |
| 25.0% |       2 | `putVal`          | `java.util.HashMap` |
| 12.5% |       1 | `merge`           | `java.util.HashMap` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 66.7% |       4 | `InstanceKlass::uncached_lookup_method` | `<unknown>` |
| 33.3% |       2 | `InstanceKlass::find_method`            | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       6 | `copyOf` | `java.util.Arrays` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       6 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801125b10` |

##### `XMark::work_without_timeout` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |       6 | `XMark::work` | `<unknown>` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |       6 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |       5 | `Unsafe_Park` | `<unknown>` |

##### `__semwait_signal` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 80.0% |       4 | `os::naked_short_sleep`     | `<unknown>` |
| 20.0% |       1 | `os::naked_short_nanosleep` | `<unknown>` |

##### `XMark::follow_small_array` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       5 | `XMark::follow_array_object` | `<unknown>` |

##### `XRelocateClosure<XRelocateSmallAllocator>::relocate_object` (`<unknown>`)

|     % | Samples | Caller                                                 | Location    |
| ----: | ------: | ------------------------------------------------------ | ----------- |
| 80.0% |       4 | `XRelocateClosure<XRelocateSmallAllocator>::do_object` | `<unknown>` |
| 20.0% |       1 | `XLiveMap::iterate_segment`                            | `<unknown>` |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 60.0% |       3 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 40.0% |       2 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       5 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `sys_icache_invalidate` (`<unknown>`)

|     % | Samples | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 50.0% |       2 | `CodeBuffer::copy_code_to`            | `<unknown>` |
| 25.0% |       1 | `XIsUnloadingBehaviour::has_dead_oop` | `<unknown>` |
| 25.0% |       1 | `XNMethodUnlinkClosure::do_nmethod`   | `<unknown>` |

##### `XLiveMap::iterate_segment` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |       4 | `XPage::object_iterate` | `<unknown>` |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 75.0% |       3 | `<init>` | `java.util.ArrayList` |
| 25.0% |       1 | `addAll` | `java.util.ArrayList` |

##### `__psynch_mutexdrop` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       3 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller           | Location                                                  |
| -----: | ------: | ---------------- | --------------------------------------------------------- |
| 100.0% |       3 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       3 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       3 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       3 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `nextNode` (`java.util.HashMap$HashIterator`)

|      % | Samples | Caller | Location                          |
| -----: | ------: | ------ | --------------------------------- |
| 100.0% |       3 | `next` | `java.util.HashMap$EntryIterator` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       3 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `MemAllocator::Allocation::notify_allocation_jvmti_sampler` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       2 | `MemAllocator::allocate` | `<unknown>` |

##### `ObjAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       2 | `MemAllocator::allocate` | `<unknown>` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller  | Location                                                                              |
| -----: | ------: | ------- | ------------------------------------------------------------------------------------- |
| 100.0% |       2 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000d801186b38` |

##### `vtable stub` (`<unknown>`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `XHeap::select_relocation_set` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |       2 | `XDriver::gc` | `<unknown>` |

##### `XMarkStackAllocator::alloc_magazine` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       2 | `XMarkThreadLocalStacks::push_slow` | `<unknown>` |

##### `XObjectAllocator::alloc_object` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |       2 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `XObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       2 | `XCollectedHeap::allocate_new_tlab` | `<unknown>` |

##### `compareAndSet` (`java.util.concurrent.atomic.AtomicLong`)

|      % | Samples | Caller | Location           |
| -----: | ------: | ------ | ------------------ |
| 100.0% |       2 | `next` | `java.util.Random` |

##### `doubleValue` (`java.lang.Double`)

|      % | Samples | Caller     | Location                                                   |
| -----: | ------: | ---------- | ---------------------------------------------------------- |
| 100.0% |       2 | `distance` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `resize` (`java.util.HashMap`)

|     % | Samples | Caller            | Location            |
| ----: | ------: | ----------------- | ------------------- |
| 50.0% |       1 | `computeIfAbsent` | `java.util.HashMap` |
| 50.0% |       1 | `putVal`          | `java.util.HashMap` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       2 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       2 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `valueOf` (`java.lang.Double`)

|      % | Samples | Caller                  | Location                                    |
| -----: | ------: | ----------------------- | ------------------------------------------- |
| 100.0% |       2 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `LinearScan::assign_reg_num` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       2 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseCFG::schedule_early` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       2 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 50.0% |       1 | `Compile::Code_Gen`               | `<unknown>` |
| 50.0% |       1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `TypeOopPtr::TypeOopPtr` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 50.0% |       1 | `TypeAryPtr::TypeAryPtr` | `<unknown>` |
| 50.0% |       1 | `TypeInstPtr::make`      | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|     % | Samples | Caller                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 50.0% |       1 | `ciBytecodeStream::get_method` | `<unknown>` |
| 50.0% |       1 | `ciObjectFactory::get`         | `<unknown>` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |       1 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801125b10`)

|      % | Samples | Caller   | Location                           |
| -----: | ------: | -------- | ---------------------------------- |
| 100.0% |       1 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |       1 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |       1 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `div` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       1 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `itable stub` (`<unknown>`)

|      % | Samples | Caller   | Location                           |
| -----: | ------: | -------- | ---------------------------------- |
| 100.0% |       1 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `XBarrier::load_barrier_on_oop_slow_path` (`<unknown>`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |       1 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `AddNode::hash` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `ArrayCopyNode::connect_outputs` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       1 | `LibraryCallKit::inline_arraycopy` | `<unknown>` |

##### `Compile::Init` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       1 | `Compile::Compile` | `<unknown>` |

##### `Compile::find_alias_type` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |       1 | `MemNode::Ideal_common` | `<unknown>` |

##### `DebugInformationRecorder::describe_scope` (`<unknown>`)

|      % | Samples | Caller                                    | Location    |
| -----: | ------: | ----------------------------------------- | ----------- |
| 100.0% |       1 | `NonSafepointEmitter::emit_non_safepoint` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       1 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `GraphBuilder::state_at_entry` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `GraphBuilder::GraphBuilder` | `<unknown>` |

##### `IfNode::pinned` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `LIRGenerator::do_CheckCast` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `LIRGenerator::block_do` | `<unknown>` |

##### `LIRGenerator::load_immediate` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |       1 | `LIRGenerator::increment_event_counter_impl` | `<unknown>` |

##### `LIR_Assembler::record_non_safepoint_debug_info` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       1 | `LIR_Assembler::process_debug_info` | `<unknown>` |

##### `LIR_OpVisitState::do_input` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |       1 | `LIR_OpVisitState::visit` | `<unknown>` |

##### `LinearScan::create_interval` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `LinearScan::build_intervals` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function           | Location                                                               |
| ----: | ------: | ------------------ | ---------------------------------------------------------------------- |
| 88.2% |   3,539 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`                            |
| 88.2% |   3,539 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                                    |
| 78.4% |   3,146 | `scan`             | `java.util.concurrent.ForkJoinPool`                                    |
| 78.2% |   3,139 | `doExec`           | `java.util.concurrent.ForkJoinTask`                                    |
| 78.2% |   3,139 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
| 77.7% |   3,117 | `compute`          | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 77.7% |   3,117 | `exec`             | `java.util.concurrent.RecursiveTask`                                   |
| 69.5% |   2,790 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                                    |
| 69.5% |   2,790 | `join`             | `java.util.concurrent.ForkJoinTask`                                    |
| 65.3% |   2,619 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
| 30.7% |   1,231 | `merge`            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 30.7% |   1,230 | `combineResults`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 30.3% |   1,217 | `forEach`          | `java.util.HashMap`                                                    |
| 30.3% |   1,214 | `accept`           | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88` |
| 30.3% |   1,214 | `lambda$merge$7`   | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 30.3% |   1,214 | `merge`            | `java.util.HashMap`                                                    |
| 28.3% |   1,135 | `copyOf`           | `java.util.Arrays`                                                     |
| 27.5% |   1,102 | `computeDirectly`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 23.4% |     941 | `apply`            | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0` |
| 23.4% |     941 | `lambda$merge$6`   | `org.renaissance.jdk.concurrent.JavaKMeans`                            |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 19.7% |     789 | `__psynch_cvwait`                       | `<unknown>` |
| 18.5% |     741 | `Unsafe_Park`                           | `<unknown>` |
| 18.3% |     733 | `Parker::park`                          | `<unknown>` |
| 12.9% |     519 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 10.4% |     419 | `_new_array_Java`                       | `<unknown>` |
| 10.4% |     418 | `MemAllocator::allocate`                | `<unknown>` |
| 10.4% |     416 | `OptoRuntime::new_array_C`              | `<unknown>` |
| 10.3% |     413 | `InstanceKlass::allocate_objArray`      | `<unknown>` |
|  9.8% |     394 | `forward_copy_longs`                    | `<unknown>` |
|  7.7% |     308 | `Thread::call_run`                      | `<unknown>` |
|  7.7% |     308 | `_pthread_start`                        | `<unknown>` |
|  7.7% |     308 | `thread_native_entry`                   | `<unknown>` |
|  7.7% |     308 | `thread_start`                          | `<unknown>` |
|  5.9% |     236 | `__bzero`                               | `<unknown>` |
|  3.7% |     147 | `JavaThread::thread_main_inner`         | `<unknown>` |
|  3.2% |     128 | `WorkerThread::run`                     | `<unknown>` |
|  2.4% |      95 | `ObjArrayAllocator::initialize`         | `<unknown>` |
|  1.7% |      69 | `PlatformMonitor::wait`                 | `<unknown>` |
|  1.3% |      51 | `Unsafe_Unpark`                         | `<unknown>` |
|  1.2% |      47 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### Ours

|     % | Samples | Function                 | Location                                                               |
| ----: | ------: | ------------------------ | ---------------------------------------------------------------------- |
| 77.7% |   3,117 | `compute`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 30.7% |   1,231 | `merge`                  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 30.7% |   1,230 | `combineResults`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 30.3% |   1,214 | `accept`                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88` |
| 30.3% |   1,214 | `lambda$merge$7`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 27.5% |   1,102 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 23.4% |     941 | `apply`                  | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0` |
| 23.4% |     941 | `lambda$merge$6`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 16.2% |     649 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 13.3% |     532 | `call`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801183d58` |
| 13.3% |     532 | `lambda$run$0`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 11.7% |     468 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  9.9% |     399 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  9.9% |     398 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  9.1% |     367 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  6.6% |     263 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  6.6% |     263 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  6.5% |     260 | `average`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  5.6% |     225 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  2.3% |      94 | `launchHarnessClass`     | `org.renaissance.core.Launcher`                                        |

##### JIT

|     % | Samples | Function                | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 11.3% |     455 | `zero_blocks`           | `<unknown>` |
| <0.1% |       2 | `vtable stub`           | `<unknown>` |
| <0.1% |       1 | `I2C/C2I adapters(0xb)` | `<unknown>` |
| <0.1% |       1 | `itable stub`           | `<unknown>` |

##### Garbage collector

|     % | Samples | Function                                                                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
| 10.3% |     414 | `XCollectedHeap::array_allocate`                                                                             | `<unknown>` |
|  4.1% |     166 | `XBarrierSetRuntime::load_barrier_on_oop_array`                                                              | `<unknown>` |
|  3.0% |     122 | `XTask::Task::work`                                                                                          | `<unknown>` |
|  2.6% |     105 | `XMark::work`                                                                                                | `<unknown>` |
|  2.5% |     100 | `XMark::work_without_timeout`                                                                                | `<unknown>` |
|  1.3% |      54 | `XMark::mark_and_follow`                                                                                     | `<unknown>` |
|  1.1% |      44 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                    | `<unknown>` |
|  1.0% |      42 | `XObjectAllocator::alloc_object_in_shared_page`                                                              | `<unknown>` |
|  1.0% |      40 | `XHeap::alloc_page`                                                                                          | `<unknown>` |
|  1.0% |      40 | `XPageAllocator::alloc_page`                                                                                 | `<unknown>` |
|  0.9% |      36 | `XCollectedHeap::allocate_new_tlab`                                                                          | `<unknown>` |
|  0.9% |      36 | `XMark::follow_small_array`                                                                                  | `<unknown>` |
|  0.8% |      31 | `XMark::follow_array_object`                                                                                 | `<unknown>` |
|  0.7% |      30 | `XBarrier::mark_barrier_on_oop_slow_path`                                                                    | `<unknown>` |
|  0.7% |      30 | `XBarrier::relocate_or_mark`                                                                                 | `<unknown>` |
|  0.6% |      24 | `void XMark::mark_object<true, true, false, false>`                                                          | `<unknown>` |
|  0.5% |      19 | `XMark::follow_object`                                                                                       | `<unknown>` |
|  0.5% |      19 | `XObjArrayAllocator::initialize`                                                                             | `<unknown>` |
|  0.3% |      12 | `XPageAllocator::alloc_page_finalize`                                                                        | `<unknown>` |
|  0.3% |      12 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### Standard library

|     % | Samples | Function           | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 88.2% |   3,539 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| 88.2% |   3,539 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| 78.4% |   3,146 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| 78.2% |   3,139 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| 78.2% |   3,139 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 77.7% |   3,117 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| 69.5% |   2,790 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| 69.5% |   2,790 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| 65.3% |   2,619 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 30.3% |   1,217 | `forEach`          | `java.util.HashMap`                                 |
| 30.3% |   1,214 | `merge`            | `java.util.HashMap`                                 |
| 28.3% |   1,135 | `copyOf`           | `java.util.Arrays`                                  |
| 18.5% |     742 | `park`             | `jdk.internal.misc.Unsafe`                          |
| 17.7% |     710 | `park`             | `java.util.concurrent.locks.LockSupport`            |
| 17.6% |     707 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
| 16.4% |     660 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| 15.9% |     640 | `addAll`           | `java.util.ArrayList`                               |
| 15.2% |     611 | `toArray`          | `java.util.ArrayList`                               |
| 13.4% |     537 | `grow`             | `java.util.ArrayList`                               |
| 13.3% |     532 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### Compiler

|    % | Samples | Function                                    | Location    |
| ---: | ------: | ------------------------------------------- | ----------- |
| 3.6% |     144 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
| 2.6% |     104 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
| 1.6% |      64 | `C2Compiler::compile_method`                | `<unknown>` |
| 1.6% |      64 | `Compile::Compile`                          | `<unknown>` |
| 0.9% |      37 | `CompileQueue::get`                         | `<unknown>` |
| 0.8% |      33 | `Compilation::Compilation`                  | `<unknown>` |
| 0.8% |      33 | `Compilation::compile_method`               | `<unknown>` |
| 0.8% |      32 | `Compile::Code_Gen`                         | `<unknown>` |
| 0.7% |      29 | `Compilation::compile_java_method`          | `<unknown>` |
| 0.5% |      22 | `Compile::Optimize`                         | `<unknown>` |
| 0.4% |      15 | `Compilation::build_hir`                    | `<unknown>` |
| 0.3% |      13 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
| 0.3% |      13 | `PhaseChaitin::Register_Allocate`           | `<unknown>` |
| 0.3% |      12 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
| 0.3% |      12 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| 0.3% |      11 | `PhaseIdealLoop::optimize`                  | `<unknown>` |
| 0.2% |       9 | `Compilation::emit_lir`                     | `<unknown>` |
| 0.2% |       9 | `PhaseIdealLoop::PhaseIdealLoop`            | `<unknown>` |
| 0.2% |       9 | `PhaseIdealLoop::build_and_optimize`        | `<unknown>` |
| 0.2% |       8 | `PhaseIterGVN::optimize`                    | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   3,539 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   3,146 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |   3,139 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  83.4% |   2,619 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  22.5% |     706 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
|  20.7% |     650 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   3,139 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |   3,117 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   3,117 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   2,790 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   2,790 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,619 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Caller           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.8% |   1,229 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.2% |       2 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |   1,230 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|  99.9% |   1,229 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |   1,217 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |   1,214 | `forEach` | `java.util.HashMap` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |   1,214 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |   1,214 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 53.5% |     607 | `toArray` | `java.util.ArrayList` |
| 46.5% |     528 | `grow`    | `java.util.ArrayList` |
|  0.1% |       1 | `copyOf`  | `java.util.Arrays`    |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |   1,102 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 100.0% |   1,102 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0`)

|      % | Samples | Caller  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |     941 | `merge` | `java.util.HashMap` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |     941 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0` |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 91.5% |     722 | `Parker::park`          | `<unknown>` |
|  8.5% |      67 | `PlatformMonitor::wait` | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 95.7% |     710 | `park`      | `java.util.concurrent.locks.LockSupport` |
|  4.3% |      32 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     741 | `park` | `jdk.internal.misc.Unsafe` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     733 | `Unsafe_Park` | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 50.1% |     356 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
| 49.9% |     354 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 74.7% |     528 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |
| 36.6% |     259 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     660 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 97.5% |     633 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.5% |      16 | `[unknown]`       | `<unknown>`                                                |

##### `addAll` (`java.util.ArrayList`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     640 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 51.6% |     315 | `addAll` | `java.util.ArrayList` |
| 48.4% |     296 | `<init>` | `java.util.ArrayList` |

##### `grow` (`java.util.ArrayList`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 52.0% |     279 | `addAll` | `java.util.ArrayList` |
| 48.0% |     258 | `add`    | `java.util.ArrayList` |
| 48.0% |     258 | `grow`   | `java.util.ArrayList` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801183d58`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |     532 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     532 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801183d58` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     532 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 99.8% |     518 | `copyOf` | `java.util.Arrays`    |
|  0.2% |       1 | `<init>` | `java.util.ArrayList` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     468 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 58.2% |     265 | `merge`               | `java.util.HashMap`                                        |
| 33.2% |     151 | `copyOf`              | `java.util.Arrays`                                         |
|  5.9% |      27 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.0% |       9 | `grow`                | `java.util.ArrayList`                                      |
|  0.7% |       3 | `resize`              | `java.util.HashMap`                                        |

##### `_new_array_Java` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 99.5% |     417 | `copyOf`              | `java.util.Arrays`                                         |
|  0.5% |       2 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `MemAllocator::allocate` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 99.0% |     414 | `XCollectedHeap::array_allocate`   | `<unknown>` |
|  0.7% |       3 | `InstanceKlass::allocate_instance` | `<unknown>` |
|  0.2% |       1 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

|      % | Samples | Caller            | Location    |
| -----: | ------: | ----------------- | ----------- |
| 100.0% |     416 | `_new_array_Java` | `<unknown>` |

##### `XCollectedHeap::array_allocate` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 99.5% |     412 | `InstanceKlass::allocate_objArray` | `<unknown>` |
|  0.5% |       2 | `OptoRuntime::new_array_C`         | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     413 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Caller            | Location                                                  |
| ----: | ------: | ----------------- | --------------------------------------------------------- |
| 91.2% |     364 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
| 90.7% |     362 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  8.8% |      35 | `[unknown]`       | `<unknown>`                                               |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 98.7% |     393 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.3% |       5 | `[unknown]`           | `<unknown>`                                                |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 96.2% |     379 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  3.8% |      15 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Caller            | Location                                                  |
| ----: | ------: | ----------------- | --------------------------------------------------------- |
| 98.6% |     362 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  1.4% |       5 | `[unknown]`       | `<unknown>`                                               |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     308 | `thread_native_entry` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     308 | `thread_start` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     308 | `_pthread_start` | `<unknown>` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     263 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     263 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
| 100.0% |     263 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     260 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `__bzero` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |     236 | `MemAllocator::allocate` | `<unknown>` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     225 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `XBarrierSetRuntime::load_barrier_on_oop_array` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 80.7% |     134 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 19.3% |      32 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     147 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     144 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     128 | `Thread::call_run` | `<unknown>` |

##### `XTask::Task::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |     122 | `WorkerThread::run` | `<unknown>` |

##### `XMark::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |     105 | `XTask::Task::work` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     104 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `XMark::work_without_timeout` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     100 | `XMark::work` | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 97.9% |      93 | `MemAllocator::allocate`          | `<unknown>` |
|  2.1% |       2 | `CollectedHeap::fill_with_object` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller | Location                        |
| -----: | ------: | ------ | ------------------------------- |
| 100.0% |      94 | `main` | `org.renaissance.core.Launcher` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 56.5% |      39 | `Monitor::wait`                         | `<unknown>` |
| 43.5% |      30 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      64 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      64 | `C2Compiler::compile_method` | `<unknown>` |

##### `XMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 90.7% |      49 | `XMark::work_without_timeout` | `<unknown>` |
|  9.3% |       5 | `XMark::work`                 | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |      51 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 97.9% |      46 | `addAll` | `java.util.ArrayList` |
|  2.1% |       1 | `copyOf` | `java.util.Arrays`    |

##### `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|     % | Samples | Caller                                             | Location                                                   |
| ----: | ------: | -------------------------------------------------- | ---------------------------------------------------------- |
| 54.5% |      24 | `computeDirectly`                                  | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 20.5% |       9 | `findNearestCentroid`                              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 11.4% |       5 | `vectorSum`                                        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  6.8% |       3 | `distance`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.3% |       1 | `load_barrier_on_oop_field_preloaded_runtime_stub` | `<unknown>`                                                |

##### `XObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|     % | Samples | Caller                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 83.3% |      35 | `XCollectedHeap::allocate_new_tlab` | `<unknown>` |
| 16.7% |       7 | `XCollectedHeap::mem_allocate`      | `<unknown>` |

##### `XHeap::alloc_page` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      40 | `XObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `XPageAllocator::alloc_page` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      40 | `XHeap::alloc_page` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      37 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `XCollectedHeap::allocate_new_tlab` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |      36 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `XMark::follow_small_array` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 80.6% |      29 | `XMark::follow_array_object`  | `<unknown>` |
| 19.4% |       7 | `XMark::work_without_timeout` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      33 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      33 | `Compilation::Compilation` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      32 | `Compile::Compile` | `<unknown>` |

##### `XMark::follow_array_object` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      31 | `XMark::work_without_timeout` | `<unknown>` |

##### `XBarrier::mark_barrier_on_oop_slow_path` (`<unknown>`)

|     % | Samples | Caller                                                                                                       | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
| 90.0% |      27 | `XMark::follow_small_array`                                                                                  | `<unknown>` |
|  3.3% |       1 | `XMark::follow_array_object`                                                                                 | `<unknown>` |
|  3.3% |       1 | `XMarkOopClosure::do_oop`                                                                                    | `<unknown>` |
|  3.3% |       1 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### `XBarrier::relocate_or_mark` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                   | Location                                                   |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 93.3% |      28 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                                                                | `<unknown>`                                                |
|  3.3% |       1 | `AccessInternal::PostRuntimeDispatch<XBarrierSet::AccessBarrier<286790ull, XBarrierSet>, (AccessInternal::BarrierType)3, 286790ull>::oop_access_barrier` | `<unknown>`                                                |
|  3.3% |       1 | `findNearestCentroid`                                                                                                                                    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      29 | `Compilation::compile_method` | `<unknown>` |

##### `void XMark::mark_object<true, true, false, false>` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 83.3% |      20 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |
| 16.7% |       4 | `XMark::follow_small_array`               | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      22 | `Compile::Compile` | `<unknown>` |

##### `XMark::follow_object` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      19 | `XMark::mark_and_follow` | `<unknown>` |

##### `XObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      19 | `MemAllocator::allocate` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      15 | `Compilation::compile_java_method` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      13 | `IRScope::IRScope` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      13 | `Compile::Code_Gen` | `<unknown>` |

##### `XPageAllocator::alloc_page_finalize` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      12 | `XPageAllocator::alloc_page` | `<unknown>` |

##### `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 66.7% |       8 | `XMark::follow_object`   | `<unknown>` |
| 33.3% |       4 | `XMark::mark_and_follow` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      12 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
|  25.0% |       3 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      12 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 81.8% |       9 | `Compile::Optimize`       | `<unknown>` |
| 18.2% |       2 | `Compile::optimize_loops` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       9 | `Compilation::compile_java_method` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       9 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       9 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 62.5% |       5 | `Compile::Optimize`                    | `<unknown>` |
| 25.0% |       2 | `PhaseIdealLoop::optimize`             | `<unknown>` |
| 12.5% |       1 | `PhaseMacroExpand::expand_macro_nodes` | `<unknown>` |

##### `vtable stub` (`<unknown>`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       1 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `itable stub` (`<unknown>`)

|      % | Samples | Caller   | Location                           |
| -----: | ------: | -------- | ---------------------------------- |
| 100.0% |       1 | `accept` | `java.util.stream.IntPipeline$1$1` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|      % | Samples | Callee      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   3,539 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 88.9% |   3,146 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| 11.0% |     390 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee              | Location                                      |
| ----: | ------: | ------------------- | --------------------------------------------- |
| 99.8% |   3,139 | `topLevelExec`      | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.1% |       4 | `signalWork`        | `java.util.concurrent.ForkJoinPool`           |
| <0.1% |       1 | `wrong_method_stub` | `<unknown>`                                   |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee    | Location                                            |
| ----: | ------: | --------- | --------------------------------------------------- |
| 99.3% |   3,117 | `exec`    | `java.util.concurrent.RecursiveTask`                |
| 16.9% |     532 | `exec`    | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  1.0% |      30 | `setDone` | `java.util.concurrent.ForkJoinTask`                 |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   3,139 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|     % | Samples | Callee            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 89.5% |   2,790 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| 39.5% |   1,230 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 35.4% |   1,102 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 11.7% |     364 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  8.4% |     263 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   3,117 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee             | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
| 93.9% |   2,619 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 23.7% |     660 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| 12.7% |     354 | `park`             | `java.util.concurrent.locks.LockSupport`      |
|  0.1% |       2 | `uncompensate`     | `java.util.concurrent.ForkJoinPool`           |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,790 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee                     | Location                            |
| -----: | ------: | -------------------------- | ----------------------------------- |
| 100.0% |   2,619 | `doExec`                   | `java.util.concurrent.ForkJoinTask` |
|  <0.1% |       1 | `resolve_opt_virtual_call` | `<unknown>`                         |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee                  | Location                           |
| ----: | ------: | ----------------------- | ---------------------------------- |
| 98.9% |   1,217 | `forEach`               | `java.util.HashMap`                |
|  1.0% |      12 | `<init>`                | `java.util.HashMap`                |
|  0.1% |       1 | `I2C/C2I adapters(0xb)` | `<unknown>`                        |
|  0.1% |       1 | `linkToTargetMethod`    | `java.lang.invoke.Invokers$Holder` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.9% |   1,229 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 99.9% |   1,229 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### `forEach` (`java.util.HashMap`)

|     % | Samples | Callee   | Location                                                               |
| ----: | ------: | -------- | ---------------------------------------------------------------------- |
| 99.8% |   1,214 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |   1,214 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Callee  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |   1,214 | `merge` | `java.util.HashMap` |

##### `merge` (`java.util.HashMap`)

|     % | Samples | Callee        | Location                                                               |
| ----: | ------: | ------------- | ---------------------------------------------------------------------- |
| 77.5% |     941 | `apply`       | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0` |
| 21.8% |     265 | `zero_blocks` | `<unknown>`                                                            |
|  0.1% |       1 | `hash`        | `java.util.HashMap`                                                    |
|  0.1% |       1 | `newNode`     | `java.util.HashMap`                                                    |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Callee                                  | Location           |
| ----: | ------: | --------------------------------------- | ------------------ |
| 45.6% |     518 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`        |
| 36.7% |     417 | `_new_array_Java`                       | `<unknown>`        |
| 13.3% |     151 | `zero_blocks`                           | `<unknown>`        |
|  0.1% |       1 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>`        |
|  0.1% |       1 | `copyOf`                                | `java.util.Arrays` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |   1,102 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  57.4% |     633 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  42.5% |     468 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     941 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee   | Location              |
| ----: | ------: | -------- | --------------------- |
| 68.0% |     640 | `addAll` | `java.util.ArrayList` |
| 31.7% |     298 | `<init>` | `java.util.ArrayList` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Callee                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 99.9% |     741 | `Unsafe_Park`           | `<unknown>` |
|  0.1% |       1 | `JavaThread::threadObj` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                                   | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 98.9% |     733 | `Parker::park`                                                                                                                                           | `<unknown>` |
|  0.3% |       2 | `pthread_jit_write_protect_np`                                                                                                                           | `<unknown>` |
|  0.1% |       1 | `AccessInternal::PostRuntimeDispatch<XBarrierSet::AccessBarrier<286790ull, XBarrierSet>, (AccessInternal::BarrierType)3, 286790ull>::oop_access_barrier` | `<unknown>` |
|  0.1% |       1 | `AccessInternal::PostRuntimeDispatch<XBarrierSet::AccessBarrier<548932ull, XBarrierSet>, (AccessInternal::BarrierType)2, 548932ull>::oop_access_barrier` | `<unknown>` |
|  0.1% |       1 | `JavaThreadParkedState::JavaThreadParkedState`                                                                                                           | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 98.5% |     722 | `__psynch_cvwait`             | `<unknown>` |
|  0.4% |       3 | `SafepointMechanism::process` | `<unknown>` |
|  0.1% |       1 | `JavaThread::is_interrupted`  | `<unknown>` |
|  0.1% |       1 | `__gettimeofday`              | `<unknown>` |
|  0.1% |       1 | `_pthread_cond_wait`          | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     710 | `park` | `jdk.internal.misc.Unsafe` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee   | Location                            |
| ----: | ------: | -------- | ----------------------------------- |
| 99.9% |     706 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee              | Location                            |
| ----: | ------: | ------------------- | ----------------------------------- |
| 98.5% |     650 | `doExec`            | `java.util.concurrent.ForkJoinTask` |
|  1.1% |       7 | `tryCompensate`     | `java.util.concurrent.ForkJoinPool` |
|  0.2% |       1 | `wrong_method_stub` | `<unknown>`                         |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 60.6% |     393 | `distance`                                                | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.5% |      36 | `get`                                                     | `java.util.ArrayList`                                      |
|  4.2% |      27 | `zero_blocks`                                             | `<unknown>`                                                |
|  1.4% |       9 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
|  0.3% |       2 | `_new_array_Java`                                         | `<unknown>`                                                |

##### `addAll` (`java.util.ArrayList`)

|     % | Samples | Callee                           | Location              |
| ----: | ------: | -------------------------------- | --------------------- |
| 49.2% |     315 | `toArray`                        | `java.util.ArrayList` |
| 43.6% |     279 | `grow`                           | `java.util.ArrayList` |
|  7.2% |      46 | `arrayof_oop_disjoint_arraycopy` | `<unknown>`           |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Callee   | Location           |
| ----: | ------: | -------- | ------------------ |
| 99.3% |     607 | `copyOf` | `java.util.Arrays` |

##### `grow` (`java.util.ArrayList`)

|     % | Samples | Callee        | Location              |
| ----: | ------: | ------------- | --------------------- |
| 98.3% |     528 | `copyOf`      | `java.util.Arrays`    |
| 48.0% |     258 | `grow`        | `java.util.ArrayList` |
|  1.7% |       9 | `zero_blocks` | `<unknown>`           |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801183d58`)

|      % | Samples | Callee         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |     532 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 99.2% |     528 | `invoke`       | `java.util.concurrent.ForkJoinTask`                    |
|  0.2% |       1 | `<init>`       | `java.util.ArrayList`                                  |
|  0.2% |       1 | `<init>`       | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  0.2% |       1 | `randomSample` | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Callee | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     532 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801183d58` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Callee                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 73.0% |     379 | `forward_copy_longs`                            | `<unknown>` |
| 25.8% |     134 | `XBarrierSetRuntime::load_barrier_on_oop_array` | `<unknown>` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee            | Location              |
| ----: | ------: | ----------------- | --------------------- |
| 60.9% |     285 | `add`             | `java.util.ArrayList` |
| 19.2% |      90 | `computeIfAbsent` | `java.util.HashMap`   |
|  7.5% |      35 | `get`             | `java.util.ArrayList` |
|  0.2% |       1 | `SafepointBlob`   | `<unknown>`           |

##### `_new_array_Java` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 99.3% |     416 | `OptoRuntime::new_array_C`                | `<unknown>` |
|  0.5% |       2 | `pthread_jit_write_protect_np`            | `<unknown>` |
|  0.2% |       1 | `BarrierSet::on_slowpath_allocation_exit` | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 56.5% |     236 | `__bzero`                                     | `<unknown>` |
| 22.2% |      93 | `ObjArrayAllocator::initialize`               | `<unknown>` |
|  9.3% |      39 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |
|  4.5% |      19 | `XObjArrayAllocator::initialize`              | `<unknown>` |
|  3.6% |      15 | `_platform_memset`                            | `<unknown>` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 99.3% |     413 | `InstanceKlass::allocate_objArray` | `<unknown>` |
|  0.5% |       2 | `XCollectedHeap::array_allocate`   | `<unknown>` |
|  0.2% |       1 | `SafepointMechanism::process`      | `<unknown>` |

##### `XCollectedHeap::array_allocate` (`<unknown>`)

|      % | Samples | Callee                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |     414 | `MemAllocator::allocate` | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 99.8% |     412 | `XCollectedHeap::array_allocate` | `<unknown>` |
|  0.2% |       1 | `MemAllocator::allocate`         | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                                                    | Location                                                  |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------- |
| 90.7% |     362 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 90.7% |     362 | `vectorSum`                                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  6.0% |      24 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                               |
|  0.3% |       1 | `XBarrier::load_barrier_on_oop_slow_path`                 | `<unknown>`                                               |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|    % | Samples | Callee                                                    | Location           |
| ---: | ------: | --------------------------------------------------------- | ------------------ |
| 0.8% |       3 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`        |
| 0.5% |       2 | `SafepointBlob`                                           | `<unknown>`        |
| 0.5% |       2 | `doubleValue`                                             | `java.lang.Double` |
| 0.5% |       2 | `load_barrier_on_oop_field_preloaded_runtime_stub`        | `<unknown>`        |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                                                    | Location                                                  |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------- |
| 61.3% |     225 | `accumulate`                                              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  7.9% |      29 | `get`                                                     | `java.util.ArrayList`                                     |
|  1.4% |       5 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                               |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 47.7% |     147 | `JavaThread::thread_main_inner` | `<unknown>` |
| 41.6% |     128 | `WorkerThread::run`             | `<unknown>` |
|  5.2% |      16 | `WatcherThread::run`            | `<unknown>` |
|  4.5% |      14 | `ConcurrentGCThread::run`       | `<unknown>` |
|  1.0% |       3 | `VMThread::run`                 | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     308 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     308 | `Thread::call_run` | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     308 | `_pthread_start` | `<unknown>` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee    | Location                                               |
| ----: | ------: | --------- | ------------------------------------------------------ |
| 98.9% |     260 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  0.8% |       2 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     263 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 100.0% |     263 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee   | Location                                               |
| ----: | ------: | -------- | ------------------------------------------------------ |
| 99.6% |     259 | `invoke` | `java.util.concurrent.ForkJoinTask`                    |
|  0.4% |       1 | `div`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|     % | Samples | Callee                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 98.0% |     144 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|  2.0% |       3 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 72.2% |     104 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
| 25.7% |      37 | `CompileQueue::get`                            | `<unknown>` |
|  2.1% |       3 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 95.3% |     122 | `XTask::Task::work`   | `<unknown>` |
|  4.7% |       6 | `semaphore_wait_trap` | `<unknown>` |

##### `XTask::Task::work` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 86.1% |     105 | `XMark::work`                         | `<unknown>` |
|  9.0% |      11 | `XRelocateTask::work`                 | `<unknown>` |
|  2.5% |       3 | `XMarkRootsTask::work`                | `<unknown>` |
|  2.5% |       3 | `XNMethodTableIteration::nmethods_do` | `<unknown>` |

##### `XMark::work` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 95.2% |     100 | `XMark::work_without_timeout` | `<unknown>` |
|  4.8% |       5 | `XMark::mark_and_follow`      | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 61.5% |      64 | `C2Compiler::compile_method`    | `<unknown>` |
| 31.7% |      33 | `Compiler::compile_method`      | `<unknown>` |
|  3.8% |       4 | `CompilationLog::log_compile`   | `<unknown>` |
|  1.9% |       2 | `ciEnv::get_method_from_handle` | `<unknown>` |
|  1.0% |       1 | `ciEnv::ciEnv`                  | `<unknown>` |

##### `XMark::work_without_timeout` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 49.0% |      49 | `XMark::mark_and_follow`     | `<unknown>` |
| 31.0% |      31 | `XMark::follow_array_object` | `<unknown>` |
|  7.0% |       7 | `XMark::follow_small_array`  | `<unknown>` |
|  5.0% |       5 | `XMark::try_terminate`       | `<unknown>` |
|  1.0% |       1 | `XMark::follow_large_array`  | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                      | Location                            |
| ----: | ------: | --------------------------- | ----------------------------------- |
| 94.7% |      89 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`     |
|  3.2% |       3 | `createScratchRoot`         | `org.renaissance.core.Launcher`     |
|  2.1% |       2 | `create`                    | `org.renaissance.core.ModuleLoader` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 97.1% |      67 | `__psynch_cvwait`    | `<unknown>` |
|  2.9% |       2 | `_pthread_cond_wait` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      64 | `Compile::Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 50.0% |      32 | `Compile::Code_Gen`         | `<unknown>` |
| 34.4% |      22 | `Compile::Optimize`         | `<unknown>` |
| 10.9% |       7 | `ParseGenerator::generate`  | `<unknown>` |
|  1.6% |       1 | `CallGenerator::for_inline` | `<unknown>` |
|  1.6% |       1 | `Compile::Init`             | `<unknown>` |

##### `XMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Callee                                                                                                       | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
| 35.2% |      19 | `XMark::follow_object`                                                                                       | `<unknown>` |
|  7.4% |       4 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 88.2% |      45 | `__psynch_cvsignal`                     | `<unknown>` |
|  3.9% |       2 | `pthread_jit_write_protect_np`          | `<unknown>` |
|  2.0% |       1 | `ThreadsListHandle::~ThreadsListHandle` | `<unknown>` |
|  2.0% |       1 | `_pthread_cond_updateval`               | `<unknown>` |
|  2.0% |       1 | `_tlv_get_addr`                         | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|     % | Samples | Callee                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 68.1% |      32 | `XBarrierSetRuntime::load_barrier_on_oop_array` | `<unknown>` |
| 31.9% |      15 | `forward_copy_longs`                            | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 63.6% |      28 | `XBarrier::relocate_or_mark` | `<unknown>` |
| 18.2% |       8 | `XRelocate::relocate_object` | `<unknown>` |

##### `XObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|     % | Samples | Callee              | Location    |
| ----: | ------: | ------------------- | ----------- |
| 95.2% |      40 | `XHeap::alloc_page` | `<unknown>` |

##### `XHeap::alloc_page` (`<unknown>`)

|      % | Samples | Callee                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      40 | `XPageAllocator::alloc_page` | `<unknown>` |

##### `XPageAllocator::alloc_page` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 30.0% |      12 | `XPageAllocator::alloc_page_finalize` | `<unknown>` |
| 27.5% |      11 | `_pthread_mutex_firstfit_lock_slow`   | `<unknown>` |
| 22.5% |       9 | `OSXSemaphore::OSXSemaphore`          | `<unknown>` |
| 15.0% |       6 | `OSXSemaphore::~OSXSemaphore`         | `<unknown>` |
|  5.0% |       2 | `XPageAllocator::alloc_page_common`   | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Callee          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      37 | `Monitor::wait` | `<unknown>` |

##### `XCollectedHeap::allocate_new_tlab` (`<unknown>`)

|     % | Samples | Callee                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 97.2% |      35 | `XObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `XMark::follow_small_array` (`<unknown>`)

|     % | Samples | Callee                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 75.0% |      27 | `XBarrier::mark_barrier_on_oop_slow_path`           | `<unknown>` |
| 11.1% |       4 | `void XMark::mark_object<true, true, false, false>` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      33 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 87.9% |      29 | `Compilation::compile_java_method` | `<unknown>` |
| 12.1% |       4 | `ciEnv::register_method`           | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 40.6% |      13 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| 25.0% |       8 | `PhaseOutput::Output`             | `<unknown>` |
| 21.9% |       7 | `Matcher::match`                  | `<unknown>` |
|  9.4% |       3 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
|  3.1% |       1 | `PhaseChaitin::gather_lrg_masks`  | `<unknown>` |

##### `XMark::follow_array_object` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 93.5% |      29 | `XMark::follow_small_array`               | `<unknown>` |
|  3.2% |       1 | `ClassLoaderData::oops_do`                | `<unknown>` |
|  3.2% |       1 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |

##### `XBarrier::mark_barrier_on_oop_slow_path` (`<unknown>`)

|     % | Samples | Callee                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 66.7% |      20 | `void XMark::mark_object<true, true, false, false>` | `<unknown>` |
|  6.7% |       2 | `_tlv_get_addr`                                     | `<unknown>` |

##### `XBarrier::relocate_or_mark` (`<unknown>`)

|     % | Samples | Callee                                              | Location    |
| ----: | ------: | --------------------------------------------------- | ----------- |
| 40.0% |      12 | `void XMark::mark_object<false, true, false, true>` | `<unknown>` |
| 10.0% |       3 | `XMarkThreadLocalStacks::push_slow`                 | `<unknown>` |
| 10.0% |       3 | `_tlv_get_addr`                                     | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 51.7% |      15 | `Compilation::build_hir`       | `<unknown>` |
| 31.0% |       9 | `Compilation::emit_lir`        | `<unknown>` |
| 13.8% |       4 | `Compilation::emit_code_body`  | `<unknown>` |
|  3.4% |       1 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 40.9% |       9 | `PhaseIdealLoop::optimize`             | `<unknown>` |
| 22.7% |       5 | `PhaseIterGVN::optimize`               | `<unknown>` |
| 13.6% |       3 | `PhaseCCP::PhaseCCP`                   | `<unknown>` |
|  9.1% |       2 | `Compile::optimize_loops`              | `<unknown>` |
|  9.1% |       2 | `PhaseMacroExpand::expand_macro_nodes` | `<unknown>` |

##### `XMark::follow_object` (`<unknown>`)

|     % | Samples | Callee                                                                                                       | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
| 42.1% |       8 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
|  5.3% |       1 | `java_lang_Class::static_oop_field_count`                                                                    | `<unknown>` |
|  5.3% |       1 | `void InstanceMirrorKlass::oop_oop_iterate<oopDesc*, XMarkBarrierOopClosure<false>>`                         | `<unknown>` |

##### `XObjArrayAllocator::initialize` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 10.5% |       2 | `SafepointMechanism::process` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 86.7% |      13 | `IR::IR`                                     | `<unknown>` |
|  6.7% |       1 | `GlobalValueNumbering::GlobalValueNumbering` | `<unknown>` |
|  6.7% |       1 | `IR::eliminate_null_checks`                  | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 92.3% |      12 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |
|  7.7% |       1 | `GraphBuilder::state_at_entry`     | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 15.4% |       2 | `PhaseAggressiveCoalesce::insert_copies`   | `<unknown>` |
| 15.4% |       2 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
| 15.4% |       2 | `PhaseLive::compute`                       | `<unknown>` |
|  7.7% |       1 | `Chunk::next_chop`                         | `<unknown>` |
|  7.7% |       1 | `PhaseChaitin::Split`                      | `<unknown>` |

##### `XPageAllocator::alloc_page_finalize` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 75.0% |       9 | `XPageAllocator::alloc_page_create` | `<unknown>` |
| 16.7% |       2 | `XPhysicalMemoryManager::map`       | `<unknown>` |
|  8.3% |       1 | `XPhysicalMemoryManager::commit`    | `<unknown>` |

##### `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

|    % | Samples | Callee                                    | Location    |
| ---: | ------: | ----------------------------------------- | ----------- |
| 8.3% |       1 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      12 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 58.3% |       7 | `GraphBuilder::invoke`       | `<unknown>` |
| 16.7% |       2 | `GraphBuilder::access_field` | `<unknown>` |
| 16.7% |       2 | `_tlv_get_addr`              | `<unknown>` |
|  8.3% |       1 | `BlockBegin::try_merge`      | `<unknown>` |
|  8.3% |       1 | `GraphBuilder::if_zero`      | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 81.8% |       9 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| 18.2% |       2 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 55.6% |       5 | `BlockList::iterate_forward` | `<unknown>` |
| 44.4% |       4 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       9 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 22.2% |       2 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
| 22.2% |       2 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| 11.1% |       1 | `IdealLoopTree::loop_predication`      | `<unknown>` |
| 11.1% |       1 | `IfNode::pinned`                       | `<unknown>` |
| 11.1% |       1 | `PhaseIdealLoop::Dominators`           | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       8 | `PhaseIterGVN::transform_old` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8.6% |     346 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2.7% |     110 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.6% |      63 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.5% |      62 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.4% |      56 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.2% |      49 | `__bzero` ← `MemAllocator::allocate` ← `XCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.2% |      49 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801183d58`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
| 1.2% |      48 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0.9% |      37 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.9% |      36 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 0.9% |      36 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.9% |      35 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.8% |      32 | `__bzero` ← `MemAllocator::allocate` ← `XCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.8% |      32 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.7% |      28 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.7% |      28 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.7% |      28 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.7% |      28 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.7% |      28 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.6% |      26 | `XMark::mark_and_follow` ← `XMark::work_without_timeout` ← `XMark::work` ← `XTask::Task::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
