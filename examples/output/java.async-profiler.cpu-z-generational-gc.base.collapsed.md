# Sampling profile

Collected 1,507 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Native            | 44.3% |     667 |
| Ours              | 30.0% |     452 |
| Standard library  | 10.4% |     157 |
| JIT               |  7.2% |     108 |
| Garbage collector |  5.2% |      78 |
| Compiler          |  3.0% |      45 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 1,274 samples (84.5%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 1,274 samples (84.5%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 1,217 samples (80.8%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 1,207 samples (80.1%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 1,207 samples (80.1%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── … 398 samples (26.4%) accept at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88
│       │   │       │   └── 397 samples (26.3%) lambda$merge$7 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │       └── 395 samples (26.2%) merge at java.util.HashMap
│       │   │       │           ├── 326 samples (21.6%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0
│       │   │       │           │   └── 326 samples (21.6%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │           │       ├── 218 samples (14.5%) addAll at java.util.ArrayList …
│       │   │       │           │       └── … 107 samples (7.1%, self 0.6% globally) copyOf at java.util.Arrays
│       │   │       │           │           ├── 75 samples (5.0%) arrayof_oop_disjoint_arraycopy_uninit
│       │   │       │           │           │   └── 74 samples (4.9%, self 13.7% globally) forward_copy_longs
│       │   │       │           │           └── … 29 samples (1.9%) MemAllocator::allocate
│       │   │       │           │               ├── 7 samples (0.5%, self 1.3% globally) ObjArrayAllocator::initialize
│       │   │       │           │               └── 22 samples (1.5%) 4 more callees, led by (0.9%) ZObjArrayAllocator::initialize
│       │   │       │           └── 68 samples (4.5%, self 7.2% globally) zero_blocks
│       │   │       ├── 388 samples (25.7%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 225 samples (14.9%, self 5.2%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 118 samples (7.8%, self 7.5%) distance
│       │   │       │   │   └── 23 samples (1.5%) get at java.util.ArrayList
│       │   │       │   │       └── 22 samples (1.5%, self 3.1% globally) elementData
│       │   │       │   └── … 163 samples (10.8%, self 1.4%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │       ├── 44 samples (2.9%, self 2.4%) computeIfAbsent at java.util.HashMap
│       │   │       │       │   └── … 2 samples (0.1%) pthread_jit_write_protect_np
│       │   │       │       ├── … 2 samples (0.1%, self 0.9% globally) __psynch_mutexwait
│       │   │       │       └── 95 samples (6.3%) 3 more callees, led by (5.5%) add at java.util.ArrayList
│       │   │       ├── 244 samples (16.2%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 244 samples (16.2%, self 4.2%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 158 samples (10.5%) accumulate
│       │   │       │       └── 23 samples (1.5%) 2 more callees, led by (1.4%) get at java.util.ArrayList
│       │   │       ├── 159 samples (10.6%) join at java.util.concurrent.ForkJoinTask
│       │   │       │   └── 156 samples (10.4%) awaitDone
│       │   │       │       ├── … 145 samples (9.6%, self 14.3% globally) __psynch_cvwait
│       │   │       │       └── 6 samples (0.4%) helpJoin at java.util.concurrent.ForkJoinPool
│       │   │       └── 5 samples (0.3%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask
│       │   └── … 6 samples (0.4%) __psynch_cvsignal
│       └── 56 samples (3.7%) awaitWork …
└── 233 samples (15.5%) 7 more root frames, led by (11.6%) thread_start
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                        | Location                                                   |
| ----: | ------: | ------------------------------- | ---------------------------------------------------------- |
| 14.3% |     216 | `__psynch_cvwait`               | `<unknown>`                                                |
| 13.7% |     207 | `forward_copy_longs`            | `<unknown>`                                                |
| 10.5% |     158 | `accumulate`                    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  7.5% |     113 | `distance`                      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  7.2% |     108 | `zero_blocks`                   | `<unknown>`                                                |
|  5.2% |      79 | `findNearestCentroid`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.0% |      75 | `ZUtils::fill`                  | `<unknown>`                                                |
|  4.2% |      63 | `vectorSum`                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  3.1% |      47 | `elementData`                   | `java.util.ArrayList`                                      |
|  2.4% |      36 | `computeIfAbsent`               | `java.util.HashMap`                                        |
|  1.4% |      21 | `collectClusters`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.3% |      19 | `ObjArrayAllocator::initialize` | `<unknown>`                                                |
|  0.9% |      13 | `__psynch_mutexwait`            | `<unknown>`                                                |
|  0.8% |      12 | `grow`                          | `java.util.ArrayList`                                      |
|  0.8% |      12 | `mach_msg2_trap`                | `<unknown>`                                                |
|  0.8% |      12 | `ZMark::mark_and_follow`        | `<unknown>`                                                |
|  0.8% |      12 | `ZPage::mark_object`            | `<unknown>`                                                |
|  0.8% |      12 | `__bzero`                       | `<unknown>`                                                |
|  0.7% |      10 | `_tlv_get_addr`                 | `<unknown>`                                                |
|  0.6% |       9 | `copyOf`                        | `java.util.Arrays`                                         |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                                                                                                                                                                                                                                                                                                                                                                                                            | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 14.3% |     216 | `__psynch_cvwait`                                                                                                                                                                                                                                                                                                                                                                                                                   | `<unknown>` |
| 13.7% |     207 | `forward_copy_longs`                                                                                                                                                                                                                                                                                                                                                                                                                | `<unknown>` |
|  5.0% |      75 | `ZUtils::fill`                                                                                                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
|  1.3% |      19 | `ObjArrayAllocator::initialize`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
|  0.9% |      13 | `__psynch_mutexwait`                                                                                                                                                                                                                                                                                                                                                                                                                | `<unknown>` |
|  0.8% |      12 | `mach_msg2_trap`                                                                                                                                                                                                                                                                                                                                                                                                                    | `<unknown>` |
|  0.8% |      12 | `__bzero`                                                                                                                                                                                                                                                                                                                                                                                                                           | `<unknown>` |
|  0.7% |      10 | `_tlv_get_addr`                                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
|  0.6% |       9 | `pthread_jit_write_protect_np`                                                                                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
|  0.5% |       8 | `__psynch_cvsignal`                                                                                                                                                                                                                                                                                                                                                                                                                 | `<unknown>` |
|  0.5% |       7 | `inflate_fast`                                                                                                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
|  0.4% |       6 | `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>`                                                                                                        | `<unknown>` |
|  0.3% |       4 | `arrayof_oop_disjoint_arraycopy_uninit`                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
|  0.3% |       4 | `InstanceKlass::find_method_index`                                                                                                                                                                                                                                                                                                                                                                                                  | `<unknown>` |
|  0.3% |       4 | `_platform_memset`                                                                                                                                                                                                                                                                                                                                                                                                                  | `<unknown>` |
|  0.2% |       3 | `NativeNMethodBarrier::NativeNMethodBarrier`                                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
|  0.2% |       3 | `bool BitMap::IterateInvoker<bool>::operator()<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*)>(ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |
|  0.1% |       2 | `SymbolTable::lookup_shared`                                                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
|  0.1% |       2 | `sys_icache_invalidate`                                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
|  0.1% |       2 | `ClassLoaderData::oops_do`                                                                                                                                                                                                                                                                                                                                                                                                          | `<unknown>` |

##### Ours

|     % | Samples | Function                   | Location                                                               |
| ----: | ------: | -------------------------- | ---------------------------------------------------------------------- |
| 10.5% |     158 | `accumulate`               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  7.5% |     113 | `distance`                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  5.2% |      79 | `findNearestCentroid`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  4.2% |      63 | `vectorSum`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  1.4% |      21 | `collectClusters`          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  0.3% |       4 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  0.3% |       4 | `lambda$generateData$3`    | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  0.2% |       3 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  0.1% |       1 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  0.1% |       1 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  0.1% |       1 | `lambda$merge$7`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  0.1% |       1 | `accept`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88` |
|  0.1% |       1 | `combineResults`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  0.1% |       1 | `forkThreshold`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  0.1% |       1 | `createSubtask`            | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |

##### Standard library

|    % | Samples | Function           | Location                                      |
| ---: | ------: | ------------------ | --------------------------------------------- |
| 3.1% |      47 | `elementData`      | `java.util.ArrayList`                         |
| 2.4% |      36 | `computeIfAbsent`  | `java.util.HashMap`                           |
| 0.8% |      12 | `grow`             | `java.util.ArrayList`                         |
| 0.6% |       9 | `copyOf`           | `java.util.Arrays`                            |
| 0.4% |       6 | `add`              | `java.util.ArrayList`                         |
| 0.3% |       5 | `get`              | `java.util.ArrayList`                         |
| 0.3% |       5 | `doubleValue`      | `java.lang.Double`                            |
| 0.3% |       4 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| 0.2% |       3 | `checkIndex`       | `java.util.Objects`                           |
| 0.2% |       3 | `hash`             | `java.util.HashMap`                           |
| 0.1% |       2 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 0.1% |       2 | `forEach`          | `java.util.HashMap`                           |
| 0.1% |       2 | `begin`            | `java.util.stream.Nodes$FixedNodeBuilder`     |
| 0.1% |       2 | `resize`           | `java.util.HashMap`                           |
| 0.1% |       1 | `scan`             | `java.util.concurrent.ForkJoinPool`           |
| 0.1% |       1 | `addAll`           | `java.util.ArrayList`                         |
| 0.1% |       1 | `toArray`          | `java.util.ArrayList`                         |
| 0.1% |       1 | `equals`           | `java.lang.invoke.MethodType`                 |
| 0.1% |       1 | `equals`           | `jdk.internal.util.StrongReferenceKey`        |
| 0.1% |       1 | `accept`           | `java.util.stream.IntPipeline$1$1`            |

##### JIT

|    % | Samples | Function      | Location    |
| ---: | ------: | ------------- | ----------- |
| 7.2% |     108 | `zero_blocks` | `<unknown>` |

##### Garbage collector

|    % | Samples | Function                                                                                                                                                                                                                                                                                                                                                                                                                         | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 0.8% |      12 | `ZMark::mark_and_follow`                                                                                                                                                                                                                                                                                                                                                                                                         | `<unknown>` |
| 0.8% |      12 | `ZPage::mark_object`                                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| 0.6% |       9 | `ZBarrier::mark_from_old_slow_path`                                                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |
| 0.3% |       5 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
| 0.3% |       5 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>`                                                                                                                                                                                                                                                                                     | `<unknown>` |
| 0.3% |       5 | `ZRelocate::relocate_object`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
| 0.3% |       4 | `ZRelocateWork<ZRelocateSmallAllocator>::try_relocate_object_inner`                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |
| 0.3% |       4 | `ZBarrier::mark_barrier_on_old_oop_field`                                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
| 0.3% |       4 | `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_promoted_filter_and_remap_per_field`                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
| 0.2% |       3 | `ZMark::follow_array_elements_small`                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| 0.1% |       2 | `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object`                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
| 0.1% |       2 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |
| 0.1% |       2 | `ZMark::drain`                                                                                                                                                                                                                                                                                                                                                                                                                   | `<unknown>` |
| 0.1% |       2 | `ZMark::follow_object`                                                                                                                                                                                                                                                                                                                                                                                                           | `<unknown>` |
| 0.1% |       2 | `ZRemembered::scan_page`                                                                                                                                                                                                                                                                                                                                                                                                         | `<unknown>` |
| 0.1% |       2 | `ZBarrier::relocate_or_remap`                                                                                                                                                                                                                                                                                                                                                                                                    | `<unknown>` |
| 0.1% |       1 | `ZObjArrayAllocator::initialize`                                                                                                                                                                                                                                                                                                                                                                                                 | `<unknown>` |
| 0.1% |       1 | `ZBarrier::mark_young_slow_path`                                                                                                                                                                                                                                                                                                                                                                                                 | `<unknown>` |
| 0.1% |       1 | `ZPage::generation`                                                                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |

##### Compiler

|    % | Samples | Function                              | Location    |
| ---: | ------: | ------------------------------------- | ----------- |
| 0.1% |       2 | `PhaseIdealLoop::get_early_ctrl`      | `<unknown>` |
| 0.1% |       2 | `PhaseChaitin::gather_lrg_masks`      | `<unknown>` |
| 0.1% |       2 | `PhaseOutput::shorten_branches`       | `<unknown>` |
| 0.1% |       1 | `ConNode::Opcode`                     | `<unknown>` |
| 0.1% |       1 | `ciObjectFactory::get_metadata`       | `<unknown>` |
| 0.1% |       1 | `Node::set_req_X`                     | `<unknown>` |
| 0.1% |       1 | `PhaseChaitin::build_ifg_virtual`     | `<unknown>` |
| 0.1% |       1 | `branchNode::is_block_proj`           | `<unknown>` |
| 0.1% |       1 | `TypeKlassPtr::is_loaded`             | `<unknown>` |
| 0.1% |       1 | `PhaseCFG::schedule_early`            | `<unknown>` |
| 0.1% |       1 | `Node::is_top`                        | `<unknown>` |
| 0.1% |       1 | `SubLNode::Ideal`                     | `<unknown>` |
| 0.1% |       1 | `Node_Backward_Iterator::next`        | `<unknown>` |
| 0.1% |       1 | `IndexSetIterator::advance_and_next`  | `<unknown>` |
| 0.1% |       1 | `Node::unique_ctrl_out_or_null`       | `<unknown>` |
| 0.1% |       1 | `PhaseIdealLoop::build_loop_late`     | `<unknown>` |
| 0.1% |       1 | `PhaseIdealLoop::build_loop_early`    | `<unknown>` |
| 0.1% |       1 | `PhaseIdealLoop::is_dominator`        | `<unknown>` |
| 0.1% |       1 | `Compile::final_graph_reshaping_walk` | `<unknown>` |
| 0.1% |       1 | `PhaseChaitin::merge_multidefs`       | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 92.6% |     200 | `Parker::park`          | `<unknown>` |
|  7.4% |      16 | `PlatformMonitor::wait` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 79.2% |     164 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 20.8% |      43 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     158 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     113 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 63.0% |      68 | `merge`               | `java.util.HashMap`                                        |
| 32.4% |      35 | `copyOf`              | `java.util.Arrays`                                         |
|  2.8% |       3 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.9% |       2 | `grow`                | `java.util.ArrayList`                                      |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      79 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ZUtils::fill` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      75 | `ZObjArrayAllocator::initialize` | `<unknown>` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |      63 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      47 | `get`  | `java.util.ArrayList` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      36 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      21 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      19 | `MemAllocator::allocate` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      13 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `grow` (`java.util.ArrayList`)

|     % | Samples | Caller | Location              |
| ----: | ------: | ------ | --------------------- |
| 66.7% |       8 | `add`  | `java.util.ArrayList` |
| 33.3% |       4 | `grow` | `java.util.ArrayList` |

##### `mach_msg2_trap` (`<unknown>`)

|     % | Samples | Caller                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 41.7% |       5 | `semaphore_destroy`        | `<unknown>` |
| 33.3% |       4 | `semaphore_create`         | `<unknown>` |
| 25.0% |       3 | `_kernelrpc_mach_vm_remap` | `<unknown>` |

##### `ZMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Caller               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 91.7% |      11 | `ZMark::drain`       | `<unknown>` |
|  8.3% |       1 | `ZMark::follow_work` | `<unknown>` |

##### `ZPage::mark_object` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 50.0% |       6 | `ZBarrier::mark_from_young_slow_path`     | `<unknown>` |
| 33.3% |       4 | `ZBarrier::mark_from_old_slow_path`       | `<unknown>` |
|  8.3% |       1 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
|  8.3% |       1 | `ZMark::follow_array_elements_small`      | `<unknown>` |

##### `__bzero` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      12 | `MemAllocator::allocate` | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 40.0% |       4 | `ZBarrier::mark_barrier_on_old_oop_field`          | `<unknown>` |
| 10.0% |       1 | `Parse::do_one_bytecode`                           | `<unknown>` |
| 10.0% |       1 | `ThreadLocalAllocBuffer::retire_before_allocation` | `<unknown>` |
| 10.0% |       1 | `ciEnv::get_klass_by_index_impl`                   | `<unknown>` |
| 10.0% |       1 | `ZMark::follow_array_elements_small`               | `<unknown>` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 88.9% |       8 | `grow`    | `java.util.ArrayList` |
| 11.1% |       1 | `toArray` | `java.util.ArrayList` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 22.2% |       2 | `JVM_IHashCode`           | `<unknown>` |
| 11.1% |       1 | `Unsafe_AllocateInstance` | `<unknown>` |
| 11.1% |       1 | `_new_array_Java`         | `<unknown>` |
| 11.1% |       1 | `jni_GetStringLength`     | `<unknown>` |
| 11.1% |       1 | `JVM_FindLoadedClass`     | `<unknown>` |

##### `ZBarrier::mark_from_old_slow_path` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 88.9% |       8 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
| 11.1% |       1 | `ZMark::follow_array_elements_small`      | `<unknown>` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |       8 | `Unsafe_Unpark` | `<unknown>` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       7 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` (`<unknown>`)

|      % | Samples | Caller                                                                                                                                                                                                                                                                                                                       | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       6 | `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` | `<unknown>` |

##### `add` (`java.util.ArrayList`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 83.3% |       5 | `add`             | `java.util.ArrayList`                                      |
| 16.7% |       1 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `get` (`java.util.ArrayList`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 80.0% |       4 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 20.0% |       1 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `doubleValue` (`java.lang.Double`)

|      % | Samples | Caller     | Location                                                   |
| -----: | ------: | ---------- | ---------------------------------------------------------- |
| 100.0% |       5 | `distance` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 40.0% |       2 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 20.0% |       1 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 80.0% |       4 | `ZMark::follow_object`   | `<unknown>` |
| 20.0% |       1 | `ZMark::mark_and_follow` | `<unknown>` |

##### `ZRelocate::relocate_object` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                       | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 60.0% |       3 | `ZBarrier::remset_barrier_on_oop_field`                                                                                                      | `<unknown>` |
| 20.0% |       1 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)0>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
| 20.0% |       1 | `ZUncoloredRoot::process`                                                                                                                    | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       4 | `copyOf` | `java.util.Arrays` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       4 | `InstanceKlass::find_method` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 50.0% |       2 | `MemAllocator::allocate`                  | `<unknown>` |
| 25.0% |       1 | `MethodCounters::allocate_with_exception` | `<unknown>` |
| 25.0% |       1 | `GraphBuilder::push_scope`                | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% |       4 | `[unknown]` | `<unknown>` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       4 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801125b10` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       4 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::try_relocate_object_inner` (`<unknown>`)

|      % | Samples | Caller                                                    | Location    |
| -----: | ------: | --------------------------------------------------------- | ----------- |
| 100.0% |       4 | `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object` | `<unknown>` |

##### `ZBarrier::mark_barrier_on_old_oop_field` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       4 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_promoted_filter_and_remap_per_field` (`<unknown>`)

|     % | Samples | Caller                                                                                                                               | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 75.0% |       3 | `void OopOopIterateDispatch<ZBasicOopIterateClosure<void (*)(zpointer volatile*)>>::Table::oop_oop_iterate<ObjArrayKlass, oopDesc*>` | `<unknown>` |
| 25.0% |       1 | `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object`                                                                            | `<unknown>` |

##### `NativeNMethodBarrier::NativeNMethodBarrier` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       3 | `BarrierSetNMethod::guard_value` | `<unknown>` |

##### `bool BitMap::IterateInvoker<bool>::operator()<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*)>(ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

|      % | Samples | Caller                                                                                                                                                                                                                                                  | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       3 | `void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*)>(ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller  | Location                                                                              |
| -----: | ------: | ------- | ------------------------------------------------------------------------------------- |
| 100.0% |       3 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000e801186b38` |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       3 | `get`  | `java.util.ArrayList` |

##### `hash` (`java.util.HashMap`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |       3 | `computeIfAbsent` | `java.util.HashMap` |

##### `ZMark::follow_array_elements_small` (`<unknown>`)

|     % | Samples | Caller                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 66.7% |       2 | `ZMark::follow_array_object` | `<unknown>` |
| 33.3% |       1 | `ZMark::drain`               | `<unknown>` |

##### `SymbolTable::lookup_shared` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       2 | `SymbolTable::lookup_only` | `<unknown>` |

##### `sys_icache_invalidate` (`<unknown>`)

|     % | Samples | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 50.0% |       1 | `nmethod::nmethod`                          | `<unknown>` |
| 50.0% |       1 | `ZBarrierSetNMethod::nmethod_entry_barrier` | `<unknown>` |

##### `ClassLoaderData::oops_do` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                       | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 50.0% |       1 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
| 50.0% |       1 | `ZMark::follow_object`                                                                                                                       | `<unknown>` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       2 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       2 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `begin` (`java.util.stream.Nodes$FixedNodeBuilder`)

|     % | Samples | Caller  | Location                              |
| ----: | ------: | ------- | ------------------------------------- |
| 50.0% |       1 | `begin` | `java.util.stream.Sink$ChainedDouble` |
| 50.0% |       1 | `begin` | `java.util.stream.Sink$ChainedInt`    |

##### `resize` (`java.util.HashMap`)

|      % | Samples | Caller   | Location            |
| -----: | ------: | -------- | ------------------- |
| 100.0% |       2 | `putVal` | `java.util.HashMap` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object` (`<unknown>`)

|      % | Samples | Caller                                                                                                                                                                                                                                                                                                                                                                                                                           | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

|      % | Samples | Caller                                                                                                                      | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `void ZForwarding::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>` | `<unknown>` |

##### `ZMark::drain` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |       2 | `ZMark::follow_work` | `<unknown>` |

##### `ZMark::follow_object` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       2 | `ZMark::mark_and_follow` | `<unknown>` |

##### `ZRemembered::scan_page` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       2 | `ZRememberedScanMarkFollowTask::work_inner` | `<unknown>` |

##### `ZBarrier::relocate_or_remap` (`<unknown>`)

|      % | Samples | Caller                                                    | Location    |
| -----: | ------: | --------------------------------------------------------- | ----------- |
| 100.0% |       2 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |

##### `PhaseIdealLoop::get_early_ctrl` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       2 | `PhaseIdealLoop::build_loop_early` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseOutput::shorten_branches` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       2 | `PhaseOutput::Output` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% |       1 | `[unknown]` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |       1 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |       1 | `forEach` | `java.util.HashMap` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       1 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `addAll` (`java.util.ArrayList`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |       1 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `toArray` (`java.util.ArrayList`)

|      % | Samples | Caller   | Location              |
| -----: | ------: | -------- | --------------------- |
| 100.0% |       1 | `<init>` | `java.util.ArrayList` |

##### `equals` (`java.lang.invoke.MethodType`)

|      % | Samples | Caller   | Location            |
| -----: | ------: | -------- | ------------------- |
| 100.0% |       1 | `equals` | `java.util.Objects` |

##### `equals` (`jdk.internal.util.StrongReferenceKey`)

|      % | Samples | Caller | Location                                 |
| -----: | ------: | ------ | ---------------------------------------- |
| 100.0% |       1 | `get`  | `java.util.concurrent.ConcurrentHashMap` |

##### `accept` (`java.util.stream.IntPipeline$1$1`)

|      % | Samples | Caller             | Location                                       |
| -----: | ------: | ------------------ | ---------------------------------------------- |
| 100.0% |       1 | `forEachRemaining` | `java.util.stream.Streams$RangeIntSpliterator` |

##### `ZObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `MemAllocator::allocate` | `<unknown>` |

##### `ZBarrier::mark_young_slow_path` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `ZRemembered::scan_page` | `<unknown>` |

##### `ZPage::generation` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       1 | `ZBarrier::mark_from_old_slow_path` | `<unknown>` |

##### `ConNode::Opcode` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       1 | `Matcher::match` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       1 | `ciBytecodeStream::get_method` | `<unknown>` |

##### `Node::set_req_X` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |       1 | `Node::replace_edge` | `<unknown>` |

##### `PhaseChaitin::build_ifg_virtual` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `branchNode::is_block_proj` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `TypeKlassPtr::is_loaded` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `Compile::static_subtype_check` | `<unknown>` |

##### `PhaseCFG::schedule_early` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       1 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `Node::is_top` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `IdealLoopTree::is_invariant` | `<unknown>` |

##### `SubLNode::Ideal` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `Node_Backward_Iterator::next` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |       1 | `PhaseCFG::schedule_late` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |       1 | `PhaseIFG::remove_node` | `<unknown>` |

##### `Node::unique_ctrl_out_or_null` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::is_dominator` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |

##### `Compile::final_graph_reshaping_walk` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       1 | `Compile::final_graph_reshaping` | `<unknown>` |

##### `PhaseChaitin::merge_multidefs` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function           | Location                                                               |
| ----: | ------: | ------------------ | ---------------------------------------------------------------------- |
| 84.5% |   1,274 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                                    |
| 84.5% |   1,274 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`                            |
| 80.8% |   1,218 | `scan`             | `java.util.concurrent.ForkJoinPool`                                    |
| 80.8% |   1,217 | `doExec`           | `java.util.concurrent.ForkJoinTask`                                    |
| 80.8% |   1,217 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
| 80.3% |   1,210 | `compute`          | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 80.3% |   1,210 | `exec`             | `java.util.concurrent.RecursiveTask`                                   |
| 70.3% |   1,059 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                                    |
| 70.3% |   1,059 | `join`             | `java.util.concurrent.ForkJoinTask`                                    |
| 65.3% |     984 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
| 26.9% |     405 | `merge`            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 26.9% |     405 | `combineResults`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 26.5% |     400 | `forEach`          | `java.util.HashMap`                                                    |
| 26.4% |     398 | `accept`           | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88` |
| 26.3% |     397 | `lambda$merge$7`   | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 26.2% |     395 | `merge`            | `java.util.HashMap`                                                    |
| 25.9% |     390 | `computeDirectly`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 22.8% |     343 | `copyOf`           | `java.util.Arrays`                                                     |
| 21.6% |     326 | `lambda$merge$6`   | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 21.6% |     326 | `apply`            | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 14.3% |     216 | `__psynch_cvwait`                       | `<unknown>` |
| 13.8% |     208 | `forward_copy_longs`                    | `<unknown>` |
| 13.5% |     203 | `Unsafe_Park`                           | `<unknown>` |
| 13.4% |     202 | `Parker::park`                          | `<unknown>` |
| 11.6% |     175 | `_pthread_start`                        | `<unknown>` |
| 11.6% |     175 | `thread_start`                          | `<unknown>` |
| 11.5% |     174 | `Thread::call_run`                      | `<unknown>` |
| 11.5% |     174 | `thread_native_entry`                   | `<unknown>` |
| 11.2% |     169 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  8.6% |     129 | `_new_array_Java`                       | `<unknown>` |
|  8.4% |     127 | `OptoRuntime::new_array_C`              | `<unknown>` |
|  8.3% |     125 | `MemAllocator::allocate`                | `<unknown>` |
|  8.3% |     125 | `InstanceKlass::allocate_objArray`      | `<unknown>` |
|  6.2% |      94 | `WorkerThread::run`                     | `<unknown>` |
|  5.0% |      75 | `ZUtils::fill`                          | `<unknown>` |
|  4.6% |      70 | `JavaThread::thread_main_inner`         | `<unknown>` |
|  2.9% |      44 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|  1.3% |      19 | `ObjArrayAllocator::initialize`         | `<unknown>` |
|  1.1% |      17 | `PlatformMonitor::wait`                 | `<unknown>` |
|  1.1% |      16 | `Compiler::compile_method`              | `<unknown>` |

##### Ours

|     % | Samples | Function                 | Location                                                               |
| ----: | ------: | ------------------------ | ---------------------------------------------------------------------- |
| 80.3% |   1,210 | `compute`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 26.9% |     405 | `merge`                  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 26.9% |     405 | `combineResults`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 26.4% |     398 | `accept`                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88` |
| 26.3% |     397 | `lambda$merge$7`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 25.9% |     390 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 21.6% |     326 | `lambda$merge$6`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 21.6% |     326 | `apply`                  | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0` |
| 16.7% |     251 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 16.2% |     244 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 14.9% |     225 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 11.9% |     179 | `lambda$run$0`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 11.9% |     179 | `call`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801183d58` |
| 10.8% |     163 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 10.5% |     158 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  8.6% |     129 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  8.5% |     128 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  8.2% |     124 | `average`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  7.8% |     118 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  2.9% |      43 | `launchHarnessClass`     | `org.renaissance.core.Launcher`                                        |

##### Standard library

|     % | Samples | Function           | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 84.5% |   1,274 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| 84.5% |   1,274 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| 80.8% |   1,218 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| 80.8% |   1,217 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| 80.8% |   1,217 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 80.3% |   1,210 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| 70.3% |   1,059 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| 70.3% |   1,059 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| 65.3% |     984 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 26.5% |     400 | `forEach`          | `java.util.HashMap`                                 |
| 26.2% |     395 | `merge`            | `java.util.HashMap`                                 |
| 22.8% |     343 | `copyOf`           | `java.util.Arrays`                                  |
| 18.5% |     279 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| 17.7% |     267 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
| 14.5% |     218 | `addAll`           | `java.util.ArrayList`                               |
| 13.5% |     203 | `park`             | `jdk.internal.misc.Unsafe`                          |
| 13.3% |     201 | `toArray`          | `java.util.ArrayList`                               |
| 13.1% |     197 | `park`             | `java.util.concurrent.locks.LockSupport`            |
| 11.9% |     179 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
| 10.5% |     158 | `grow`             | `java.util.ArrayList`                               |

##### JIT

|    % | Samples | Function      | Location    |
| ---: | ------: | ------------- | ----------- |
| 7.2% |     108 | `zero_blocks` | `<unknown>` |

##### Garbage collector

|    % | Samples | Function                                                                                                                                                                                                                                                                                                                                                                                                                         | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 8.3% |     125 | `ZCollectedHeap::array_allocate`                                                                                                                                                                                                                                                                                                                                                                                                 | `<unknown>` |
| 5.1% |      77 | `ZObjArrayAllocator::initialize`                                                                                                                                                                                                                                                                                                                                                                                                 | `<unknown>` |
| 3.9% |      59 | `ZMark::follow_work`                                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| 3.8% |      57 | `ZMark::drain`                                                                                                                                                                                                                                                                                                                                                                                                                   | `<unknown>` |
| 3.6% |      54 | `ZMark::mark_and_follow`                                                                                                                                                                                                                                                                                                                                                                                                         | `<unknown>` |
| 2.9% |      44 | `ZMarkTask::work`                                                                                                                                                                                                                                                                                                                                                                                                                | `<unknown>` |
| 2.3% |      34 | `ZMark::follow_array_elements_small`                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| 2.1% |      32 | `ZMark::follow_array_object`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
| 1.5% |      22 | `ZBarrier::mark_barrier_on_old_oop_field`                                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
| 1.4% |      21 | `ZRememberedScanMarkFollowTask::work_inner`                                                                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
| 1.4% |      21 | `ZRememberedScanMarkFollowTask::work`                                                                                                                                                                                                                                                                                                                                                                                            | `<unknown>` |
| 0.9% |      14 | `ZPageAllocator::alloc_page`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
| 0.9% |      14 | `ZHeap::alloc_page`                                                                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |
| 0.9% |      14 | `ZObjectAllocator::alloc_object_in_shared_page`                                                                                                                                                                                                                                                                                                                                                                                  | `<unknown>` |
| 0.9% |      14 | `ZBarrier::mark_from_old_slow_path`                                                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |
| 0.8% |      12 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |
| 0.8% |      12 | `void ZForwarding::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>`                                                                                                                                                                                                                                                                                                      | `<unknown>` |
| 0.8% |      12 | `ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding`                                                                                                                                                                                                                                                                                                                                                                          | `<unknown>` |
| 0.8% |      12 | `ZRelocateTask::work`                                                                                                                                                                                                                                                                                                                                                                                                            | `<unknown>` |
| 0.8% |      12 | `ZPage::mark_object`                                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |

##### Compiler

|    % | Samples | Function                                    | Location    |
| ---: | ------: | ------------------------------------------- | ----------- |
| 4.6% |      69 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
| 4.0% |      61 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
| 2.9% |      44 | `Compile::Compile`                          | `<unknown>` |
| 2.9% |      44 | `C2Compiler::compile_method`                | `<unknown>` |
| 1.4% |      21 | `Compile::Code_Gen`                         | `<unknown>` |
| 1.1% |      16 | `Compilation::compile_method`               | `<unknown>` |
| 1.1% |      16 | `Compilation::Compilation`                  | `<unknown>` |
| 1.0% |      15 | `Compilation::compile_java_method`          | `<unknown>` |
| 1.0% |      15 | `Compile::Optimize`                         | `<unknown>` |
| 0.8% |      12 | `PhaseIdealLoop::optimize`                  | `<unknown>` |
| 0.7% |      11 | `PhaseIdealLoop::build_and_optimize`        | `<unknown>` |
| 0.7% |      11 | `PhaseIdealLoop::PhaseIdealLoop`            | `<unknown>` |
| 0.7% |      10 | `PhaseChaitin::Register_Allocate`           | `<unknown>` |
| 0.6% |       9 | `Compilation::build_hir`                    | `<unknown>` |
| 0.5% |       8 | `CompileQueue::get`                         | `<unknown>` |
| 0.5% |       7 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
| 0.5% |       7 | `Compile::optimize_loops`                   | `<unknown>` |
| 0.4% |       6 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| 0.4% |       6 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
| 0.3% |       5 | `CompilationPolicy::event`                  | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   1,274 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,218 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |   1,217 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  80.9% |     984 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  22.4% |     273 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|  21.9% |     267 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   1,217 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |   1,210 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   1,210 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   1,059 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   1,059 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     984 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Caller           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.8% |     404 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.2% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     405 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|  99.8% |     404 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     400 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |     398 | `forEach` | `java.util.HashMap` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |     397 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     395 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 99.5% |     388 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 99.5% |     388 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|  0.5% |       2 | `[unknown]`       | `<unknown>`                                                |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 58.3% |     200 | `toArray` | `java.util.ArrayList` |
| 41.7% |     143 | `grow`    | `java.util.ArrayList` |
|  0.3% |       1 | `copyOf`  | `java.util.Arrays`    |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |     326 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0`)

|      % | Samples | Caller  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |     326 | `merge` | `java.util.HashMap` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     279 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 67.0% |     179 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |
| 46.4% |     124 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Caller            | Location                                                  |
| ----: | ------: | ----------------- | --------------------------------------------------------- |
| 97.2% |     244 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 97.2% |     244 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
|  2.8% |       7 | `[unknown]`       | `<unknown>`                                               |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     244 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     225 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `addAll` (`java.util.ArrayList`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     218 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 92.6% |     200 | `Parker::park`          | `<unknown>` |
|  7.4% |      16 | `PlatformMonitor::wait` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                                    | Location    |
| ----: | ------: | --------------------------------------------------------- | ----------- |
| 78.8% |     164 | `arrayof_oop_disjoint_arraycopy_uninit`                   | `<unknown>` |
| 20.7% |      43 | `arrayof_oop_disjoint_arraycopy`                          | `<unknown>` |
|  0.5% |       1 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     203 | `park` | `jdk.internal.misc.Unsafe` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 97.0% |     197 | `park`      | `java.util.concurrent.locks.LockSupport` |
|  3.0% |       6 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     202 | `Unsafe_Park` | `<unknown>` |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 53.7% |     108 | `<init>` | `java.util.ArrayList` |
| 46.3% |      93 | `addAll` | `java.util.ArrayList` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 74.6% |     147 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |
| 25.4% |      50 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     179 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801183d58` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801183d58`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |     179 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     179 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     175 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     174 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     174 | `_pthread_start` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|      % | Samples | Caller                                  | Location           |
| -----: | ------: | --------------------------------------- | ------------------ |
| 100.0% |     169 | `copyOf`                                | `java.util.Arrays` |
|   1.2% |       2 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`        |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     163 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     158 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `grow` (`java.util.ArrayList`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 51.3% |      81 | `addAll` | `java.util.ArrayList` |
| 48.7% |      77 | `add`    | `java.util.ArrayList` |
| 43.0% |      68 | `grow`   | `java.util.ArrayList` |

##### `_new_array_Java` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |     129 | `copyOf` | `java.util.Arrays` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     129 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
|  99.2% |     128 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     128 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

|      % | Samples | Caller            | Location    |
| -----: | ------: | ----------------- | ----------- |
| 100.0% |     127 | `_new_array_Java` | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     125 | `ZCollectedHeap::array_allocate` | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     125 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `ZCollectedHeap::array_allocate` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |     125 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     124 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     118 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 63.0% |      68 | `merge`               | `java.util.HashMap`                                        |
| 32.4% |      35 | `copyOf`              | `java.util.Arrays`                                         |
|  2.8% |       3 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.9% |       2 | `grow`                | `java.util.ArrayList`                                      |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      94 | `Thread::call_run` | `<unknown>` |

##### `ZObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      77 | `MemAllocator::allocate` | `<unknown>` |

##### `ZUtils::fill` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      75 | `ZObjArrayAllocator::initialize` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      70 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      69 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      61 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `ZMark::follow_work` (`<unknown>`)

|     % | Samples | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 74.6% |      44 | `ZMarkTask::work`                           | `<unknown>` |
| 25.4% |      15 | `ZRememberedScanMarkFollowTask::work_inner` | `<unknown>` |

##### `ZMark::drain` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      57 | `ZMark::follow_work` | `<unknown>` |

##### `ZMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Caller               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 98.1% |      53 | `ZMark::drain`       | `<unknown>` |
|  1.9% |       1 | `ZMark::follow_work` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 97.7% |      43 | `addAll` | `java.util.ArrayList` |
|  2.3% |       1 | `copyOf` | `java.util.Arrays`    |

##### `ZMarkTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      44 | `WorkerThread::run` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      44 | `C2Compiler::compile_method` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      44 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller | Location                        |
| -----: | ------: | ------ | ------------------------------- |
| 100.0% |      43 | `main` | `org.renaissance.core.Launcher` |

##### `ZMark::follow_array_elements_small` (`<unknown>`)

|     % | Samples | Caller                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 94.1% |      32 | `ZMark::follow_array_object` | `<unknown>` |
|  5.9% |       2 | `ZMark::drain`               | `<unknown>` |

##### `ZMark::follow_array_object` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      32 | `ZMark::mark_and_follow` | `<unknown>` |

##### `ZBarrier::mark_barrier_on_old_oop_field` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      22 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work_inner` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      21 | `ZRememberedScanMarkFollowTask::work` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      21 | `WorkerThread::run` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      21 | `Compile::Compile` | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      19 | `MemAllocator::allocate` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 47.1% |       8 | `Monitor::wait`                         | `<unknown>` |
| 35.3% |       6 | `ZDirector::run_thread`                 | `<unknown>` |
| 11.8% |       2 | `Monitor::wait_without_safepoint_check` | `<unknown>` |
|  5.9% |       1 | `ZMarkTerminate::try_terminate`         | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      16 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      16 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      16 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      15 | `Compilation::compile_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      15 | `Compile::Compile` | `<unknown>` |

##### `ZPageAllocator::alloc_page` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      14 | `ZHeap::alloc_page` | `<unknown>` |

##### `ZHeap::alloc_page` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      14 | `ZObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `ZObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|     % | Samples | Caller                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 71.4% |      10 | `ZCollectedHeap::allocate_new_tlab` | `<unknown>` |
| 28.6% |       4 | `ZCollectedHeap::mem_allocate`      | `<unknown>` |

##### `ZBarrier::mark_from_old_slow_path` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 92.9% |      13 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
|  7.1% |       1 | `ZMark::follow_array_elements_small`      | `<unknown>` |

##### `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

|      % | Samples | Caller                                                                                                                      | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `void ZForwarding::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>` | `<unknown>` |

##### `void ZForwarding::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>` (`<unknown>`)

|      % | Samples | Caller                                                  | Location    |
| -----: | ------: | ------------------------------------------------------- | ----------- |
| 100.0% |      12 | `ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding` | `<unknown>` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      12 | `ZRelocateTask::work` | `<unknown>` |

##### `ZRelocateTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      12 | `WorkerThread::run` | `<unknown>` |

##### `ZPage::mark_object` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 50.0% |       6 | `ZBarrier::mark_from_young_slow_path`     | `<unknown>` |
| 33.3% |       4 | `ZBarrier::mark_from_old_slow_path`       | `<unknown>` |
|  8.3% |       1 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
|  8.3% |       1 | `ZMark::follow_array_elements_small`      | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 58.3% |       7 | `Compile::optimize_loops` | `<unknown>` |
| 41.7% |       5 | `Compile::Optimize`       | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      10 | `Compile::Code_Gen` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       9 | `Compilation::compile_java_method` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       8 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       7 | `IRScope::IRScope` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       7 | `Compile::Optimize` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       6 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       6 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
|  16.7% |       1 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `CompilationPolicy::event` (`<unknown>`)

|     % | Samples | Caller                                                 | Location    |
| ----: | ------: | ------------------------------------------------------ | ----------- |
| 60.0% |       3 | `InterpreterRuntime::frequency_counter_overflow_inner` | `<unknown>` |
| 40.0% |       2 | `Runtime1::counter_overflow`                           | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 95.6% |   1,218 | `scan`      | `java.util.concurrent.ForkJoinPool` |
|  4.4% |      56 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|      % | Samples | Callee      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,274 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee         | Location                                      |
| ----: | ------: | -------------- | --------------------------------------------- |
| 99.9% |   1,217 | `topLevelExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee          | Location                                            |
| ----: | ------: | --------------- | --------------------------------------------------- |
| 99.4% |   1,210 | `exec`          | `java.util.concurrent.RecursiveTask`                |
| 14.7% |     179 | `exec`          | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  0.7% |       9 | `setDone`       | `java.util.concurrent.ForkJoinTask`                 |
|  0.1% |       1 | `SafepointBlob` | `<unknown>`                                         |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   1,217 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|     % | Samples | Callee            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 87.5% |   1,059 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| 33.5% |     405 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 32.1% |     388 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 20.2% |     244 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 10.7% |     129 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   1,210 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee             | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
| 92.9% |     984 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 26.3% |     279 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| 13.9% |     147 | `park`             | `java.util.concurrent.locks.LockSupport`      |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee                     | Location                            |
| -----: | ------: | -------------------------- | ----------------------------------- |
| 100.0% |   1,059 | `awaitDone`                | `java.util.concurrent.ForkJoinTask` |
|   0.2% |       2 | `SafepointBlob`            | `<unknown>`                         |
|   0.1% |       1 | `resolve_opt_virtual_call` | `<unknown>`                         |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee            | Location                                      |
| -----: | ------: | ----------------- | --------------------------------------------- |
| 100.0% |     984 | `doExec`          | `java.util.concurrent.ForkJoinTask`           |
|   0.1% |       1 | `getAndClearSlot` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee               | Location                           |
| ----: | ------: | -------------------- | ---------------------------------- |
| 98.8% |     400 | `forEach`            | `java.util.HashMap`                |
|  1.0% |       4 | `<init>`             | `java.util.HashMap`                |
|  0.2% |       1 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.8% |     404 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| 99.8% |     404 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forEach` (`java.util.HashMap`)

|     % | Samples | Callee   | Location                                                               |
| ----: | ------: | -------- | ---------------------------------------------------------------------- |
| 99.5% |     398 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`)

|     % | Samples | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 99.7% |     397 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee          | Location            |
| ----: | ------: | --------------- | ------------------- |
| 99.5% |     395 | `merge`         | `java.util.HashMap` |
|  0.3% |       1 | `SafepointBlob` | `<unknown>`         |

##### `merge` (`java.util.HashMap`)

|     % | Samples | Callee                                          | Location                                                               |
| ----: | ------: | ----------------------------------------------- | ---------------------------------------------------------------------- |
| 82.5% |     326 | `apply`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0` |
| 17.2% |      68 | `zero_blocks`                                   | `<unknown>`                                                            |
|  0.3% |       1 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>`                                                            |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 99.5% |     388 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 57.7% |     225 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 41.8% |     163 | `collectClusters`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.3% |       1 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Callee                                  | Location           |
| ----: | ------: | --------------------------------------- | ------------------ |
| 49.3% |     169 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`        |
| 37.6% |     129 | `_new_array_Java`                       | `<unknown>`        |
| 10.2% |      35 | `zero_blocks`                           | `<unknown>`        |
|  0.3% |       1 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>`        |
|  0.3% |       1 | `copyOf`                                | `java.util.Arrays` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee   | Location              |
| ----: | ------: | -------- | --------------------- |
| 66.9% |     218 | `addAll` | `java.util.ArrayList` |
| 33.1% |     108 | `<init>` | `java.util.ArrayList` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     326 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee          | Location                            |
| ----: | ------: | --------------- | ----------------------------------- |
| 97.8% |     273 | `doExec`        | `java.util.concurrent.ForkJoinTask` |
|  0.7% |       2 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     267 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                                                    | Location                                                  |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------- |
| 97.2% |     244 | `vectorSum`                                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 97.2% |     244 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  1.2% |       3 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                               |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                                           | Location                                                  |
| ----: | ------: | ------------------------------------------------ | --------------------------------------------------------- |
| 64.8% |     158 | `accumulate`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  8.6% |      21 | `get`                                            | `java.util.ArrayList`                                     |
|  0.8% |       2 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`                                               |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                           | Location                                                   |
| ----: | ------: | -------------------------------- | ---------------------------------------------------------- |
| 52.4% |     118 | `distance`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 10.2% |      23 | `get`                            | `java.util.ArrayList`                                      |
|  1.3% |       3 | `zero_blocks`                    | `<unknown>`                                                |
|  0.9% |       2 | `counter_overflow Runtime1 stub` | `<unknown>`                                                |

##### `addAll` (`java.util.ArrayList`)

|     % | Samples | Callee                           | Location              |
| ----: | ------: | -------------------------------- | --------------------- |
| 42.7% |      93 | `toArray`                        | `java.util.ArrayList` |
| 37.2% |      81 | `grow`                           | `java.util.ArrayList` |
| 19.7% |      43 | `arrayof_oop_disjoint_arraycopy` | `<unknown>`           |

##### `forward_copy_longs` (`<unknown>`)

|    % | Samples | Callee                                                    | Location    |
| ---: | ------: | --------------------------------------------------------- | ----------- |
| 0.5% |       1 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 99.5% |     202 | `Parker::park`                 | `<unknown>` |
|  0.5% |       1 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|      % | Samples | Callee        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     203 | `Unsafe_Park` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 99.0% |     200 | `__psynch_cvwait`             | `<unknown>` |
|  0.5% |       1 | `SafepointMechanism::process` | `<unknown>` |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Callee   | Location           |
| ----: | ------: | -------- | ------------------ |
| 99.5% |     200 | `copyOf` | `java.util.Arrays` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     197 | `park` | `jdk.internal.misc.Unsafe` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     179 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801183d58`)

|      % | Samples | Callee         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |     179 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Callee | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     179 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801183d58` |

##### `_pthread_start` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 99.4% |     174 | `thread_native_entry` | `<unknown>` |
|  0.6% |       1 | `ThreadJavaMain`      | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     175 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 54.0% |      94 | `WorkerThread::run`             | `<unknown>` |
| 40.2% |      70 | `JavaThread::thread_main_inner` | `<unknown>` |
|  4.6% |       8 | `ConcurrentGCThread::run`       | `<unknown>` |
|  0.6% |       1 | `WatcherThread::run`            | `<unknown>` |
|  0.6% |       1 | `VMThread::run`                 | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     174 | `Thread::call_run` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Callee                                                    | Location    |
| ----: | ------: | --------------------------------------------------------- | ----------- |
| 97.0% |     164 | `forward_copy_longs`                                      | `<unknown>` |
|  1.2% |       2 | `arrayof_oop_disjoint_arraycopy_uninit`                   | `<unknown>` |
|  0.6% |       1 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                     | Location              |
| ----: | ------: | -------------------------- | --------------------- |
| 50.9% |      83 | `add`                      | `java.util.ArrayList` |
| 27.0% |      44 | `computeIfAbsent`          | `java.util.HashMap`   |
|  6.7% |      11 | `get`                      | `java.util.ArrayList` |
|  1.8% |       3 | `wrong_method_stub`        | `<unknown>`           |
|  0.6% |       1 | `resolve_opt_virtual_call` | `<unknown>`           |

##### `grow` (`java.util.ArrayList`)

|     % | Samples | Callee          | Location              |
| ----: | ------: | --------------- | --------------------- |
| 90.5% |     143 | `copyOf`        | `java.util.Arrays`    |
| 43.0% |      68 | `grow`          | `java.util.ArrayList` |
|  1.3% |       2 | `zero_blocks`   | `<unknown>`           |
|  0.6% |       1 | `SafepointBlob` | `<unknown>`           |

##### `_new_array_Java` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 98.4% |     127 | `OptoRuntime::new_array_C`     | `<unknown>` |
|  0.8% |       1 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 99.2% |     128 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 99.2% |     128 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee    | Location                                               |
| ----: | ------: | --------- | ------------------------------------------------------ |
| 96.9% |     124 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  2.3% |       3 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  0.8% |       1 | `put`     | `java.util.HashMap`                                    |

##### `OptoRuntime::new_array_C` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 98.4% |     125 | `InstanceKlass::allocate_objArray` | `<unknown>` |
|  0.8% |       1 | `InstanceKlass::array_klass`       | `<unknown>` |
|  0.8% |       1 | `pthread_jit_write_protect_np`     | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 61.6% |      77 | `ZObjArrayAllocator::initialize`              | `<unknown>` |
| 15.2% |      19 | `ObjArrayAllocator::initialize`               | `<unknown>` |
|  9.6% |      12 | `__bzero`                                     | `<unknown>` |
|  8.8% |      11 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |
|  3.2% |       4 | `ZCollectedHeap::mem_allocate`                | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     125 | `ZCollectedHeap::array_allocate` | `<unknown>` |

##### `ZCollectedHeap::array_allocate` (`<unknown>`)

|      % | Samples | Callee                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |     125 | `MemAllocator::allocate` | `<unknown>` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     124 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|    % | Samples | Callee        | Location           |
| ---: | ------: | ------------- | ------------------ |
| 4.2% |       5 | `doubleValue` | `java.lang.Double` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 46.8% |      44 | `ZMarkTask::work`                     | `<unknown>` |
| 22.3% |      21 | `ZRememberedScanMarkFollowTask::work` | `<unknown>` |
| 12.8% |      12 | `ZRelocateTask::work`                 | `<unknown>` |
|  9.6% |       9 | `ZRemapYoungRootsTask::work`          | `<unknown>` |
|  3.2% |       3 | `ZMarkYoungRootsTask::work`           | `<unknown>` |

##### `ZObjArrayAllocator::initialize` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 97.4% |      75 | `ZUtils::fill`                | `<unknown>` |
|  1.3% |       1 | `SafepointMechanism::process` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|     % | Samples | Callee                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 98.6% |      69 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|  1.4% |       1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 88.4% |      61 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
| 11.6% |       8 | `CompileQueue::get`                        | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 72.1% |      44 | `C2Compiler::compile_method`  | `<unknown>` |
| 26.2% |      16 | `Compiler::compile_method`    | `<unknown>` |
|  1.6% |       1 | `CompilationLog::log_compile` | `<unknown>` |

##### `ZMark::follow_work` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 96.6% |      57 | `ZMark::drain`                  | `<unknown>` |
|  1.7% |       1 | `ZMarkTerminate::try_terminate` | `<unknown>` |
|  1.7% |       1 | `ZMark::mark_and_follow`        | `<unknown>` |

##### `ZMark::drain` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 93.0% |      53 | `ZMark::mark_and_follow`             | `<unknown>` |
|  3.5% |       2 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                       | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 59.3% |      32 | `ZMark::follow_array_object`                                                                                                                 | `<unknown>` |
| 16.7% |       9 | `ZMark::follow_object`                                                                                                                       | `<unknown>` |
|  1.9% |       1 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 97.7% |      43 | `forward_copy_longs` | `<unknown>` |

##### `ZMarkTask::work` (`<unknown>`)

|      % | Samples | Callee               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      44 | `ZMark::follow_work` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 47.7% |      21 | `Compile::Code_Gen`         | `<unknown>` |
| 34.1% |      15 | `Compile::Optimize`         | `<unknown>` |
| 11.4% |       5 | `ParseGenerator::generate`  | `<unknown>` |
|  6.8% |       3 | `CallGenerator::for_inline` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      44 | `Compile::Compile` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                      | Location                        |
| ----: | ------: | --------------------------- | ------------------------------- |
| 95.3% |      41 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher` |
|  4.7% |       2 | `createScratchRoot`         | `org.renaissance.core.Launcher` |

##### `ZMark::follow_array_elements_small` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 64.7% |      22 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
| 17.6% |       6 | `ZBarrier::mark_from_young_slow_path`     | `<unknown>` |
|  2.9% |       1 | `ZPage::mark_object`                      | `<unknown>` |
|  2.9% |       1 | `_tlv_get_addr`                           | `<unknown>` |
|  2.9% |       1 | `ZBarrier::mark_from_old_slow_path`       | `<unknown>` |

##### `ZMark::follow_array_object` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      32 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZBarrier::mark_barrier_on_old_oop_field` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 59.1% |      13 | `ZBarrier::mark_from_old_slow_path` | `<unknown>` |
| 18.2% |       4 | `_tlv_get_addr`                     | `<unknown>` |
|  4.5% |       1 | `ZPage::mark_object`                | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work_inner` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 71.4% |      15 | `ZMark::follow_work`     | `<unknown>` |
| 28.6% |       6 | `ZRemembered::scan_page` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      21 | `ZRememberedScanMarkFollowTask::work_inner` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 47.6% |      10 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| 14.3% |       3 | `Matcher::match`                  | `<unknown>` |
| 14.3% |       3 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
| 14.3% |       3 | `PhaseOutput::Output`             | `<unknown>` |
|  4.8% |       1 | `PhaseOutput::install_code`       | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 94.1% |      16 | `__psynch_cvwait`    | `<unknown>` |
|  5.9% |       1 | `_pthread_cond_wait` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      16 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 93.8% |      15 | `Compilation::compile_java_method` | `<unknown>` |
|  6.3% |       1 | `ciEnv::register_method`           | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      16 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 60.0% |       9 | `Compilation::build_hir`       | `<unknown>` |
| 33.3% |       5 | `Compilation::emit_lir`        | `<unknown>` |
|  6.7% |       1 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 46.7% |       7 | `Compile::optimize_loops`        | `<unknown>` |
| 33.3% |       5 | `PhaseIdealLoop::optimize`       | `<unknown>` |
|  6.7% |       1 | `Compile::final_graph_reshaping` | `<unknown>` |
|  6.7% |       1 | `PhaseCCP::do_transform`         | `<unknown>` |
|  6.7% |       1 | `PhaseIterGVN::PhaseIterGVN`     | `<unknown>` |

##### `ZPageAllocator::alloc_page` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 42.9% |       6 | `OSXSemaphore::~OSXSemaphore`         | `<unknown>` |
| 28.6% |       4 | `ZPageAllocator::alloc_page_finalize` | `<unknown>` |
| 28.6% |       4 | `OSXSemaphore::OSXSemaphore`          | `<unknown>` |

##### `ZHeap::alloc_page` (`<unknown>`)

|      % | Samples | Callee                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      14 | `ZPageAllocator::alloc_page` | `<unknown>` |

##### `ZObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|      % | Samples | Callee              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      14 | `ZHeap::alloc_page` | `<unknown>` |

##### `ZBarrier::mark_from_old_slow_path` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 28.6% |       4 | `ZPage::mark_object` | `<unknown>` |
|  7.1% |       1 | `ZPage::generation`  | `<unknown>` |

##### `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

|     % | Samples | Callee                                                    | Location    |
| ----: | ------: | --------------------------------------------------------- | ----------- |
| 83.3% |      10 | `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object` | `<unknown>` |

##### `void ZForwarding::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>` (`<unknown>`)

|      % | Samples | Callee                                                                                                                                                                                                                                                                                                                                                                                                                           | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding` (`<unknown>`)

|      % | Samples | Callee                                                                                                                      | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `void ZForwarding::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>` | `<unknown>` |

##### `ZRelocateTask::work` (`<unknown>`)

|      % | Samples | Callee                                                  | Location    |
| -----: | ------: | ------------------------------------------------------- | ----------- |
| 100.0% |      12 | `ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 91.7% |      11 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
|  8.3% |       1 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 36.4% |       4 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
| 27.3% |       3 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
|  9.1% |       1 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
|  9.1% |       1 | `IdealLoopTree::loop_predication`      | `<unknown>` |
|  9.1% |       1 | `PhaseIdealLoop::build_loop_tree`      | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 20.0% |       2 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |
| 20.0% |       2 | `PhaseChaitin::gather_lrg_masks`   | `<unknown>` |
| 10.0% |       1 | `PhaseChaitin::build_ifg_virtual`  | `<unknown>` |
| 10.0% |       1 | `branchNode::is_block_proj`        | `<unknown>` |
| 10.0% |       1 | `PhaseChaitin::Simplify`           | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 77.8% |       7 | `IR::IR`                    | `<unknown>` |
| 11.1% |       1 | `IR::eliminate_null_checks` | `<unknown>` |
| 11.1% |       1 | `IR::compute_code`          | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Callee          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |       8 | `Monitor::wait` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 85.7% |       6 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
| 14.3% |       1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 66.7% |       4 | `GraphBuilder::invoke`         | `<unknown>` |
| 16.7% |       1 | `GraphBuilder::access_field`   | `<unknown>` |
| 16.7% |       1 | `ciInstanceKlass::exact_klass` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       6 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `CompilationPolicy::event` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 60.0% |       3 | `CompileBroker::compile_method`               | `<unknown>` |
| 20.0% |       1 | `InstanceKlass::lookup_osr_nmethod`           | `<unknown>` |
| 20.0% |       1 | `CompilationPolicy::method_back_branch_event` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `runWorker` (`java.util.concurrent.ForkJoinPool`) ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.3% |      50 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 3.1% |      46 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.4% |      21 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.1% |      17 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.1% |      17 | `ZUtils::fill` ← `ZObjArrayAllocator::initialize` ← `MemAllocator::allocate` ← `ZCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.1% |      16 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.1% |      16 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 1.1% |      16 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.0% |      15 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801183d58`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) |
| 1.0% |      15 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 1.0% |      15 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.0% |      15 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.0% |      15 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.9% |      14 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.9% |      14 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy` ← `addAll` (`java.util.ArrayList`) ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.8% |      12 | `ZUtils::fill` ← `ZObjArrayAllocator::initialize` ← `MemAllocator::allocate` ← `ZCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186fd0`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 0.7% |      11 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.7% |      11 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.7% |      10 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e801186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.7% |      10 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
