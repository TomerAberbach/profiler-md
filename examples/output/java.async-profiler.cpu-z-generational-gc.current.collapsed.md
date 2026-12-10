# Sampling profile

Collected 2,096 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Native            | 50.7% |   1,063 |
| Ours              | 27.9% |     584 |
| Standard library  | 11.3% |     237 |
| Garbage collector |  4.4% |      93 |
| JIT               |  3.3% |      70 |
| Compiler          |  2.3% |      48 |
| Unknown           | <0.1% |       1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 1,856 samples (88.5%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 1,855 samples (88.5%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 1,769 samples (84.4%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 1,757 samples (83.8%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 1,757 samples (83.8%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── 935 samples (44.6%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 646 samples (30.8%, self 1.0%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 541 samples (25.8%, self 2.4%) computeIfAbsent at java.util.HashMap
│       │   │       │   │   │   └── 490 samples (23.4%) hash
│       │   │       │   │   │       └── 480 samples (22.9%, self 0.7%) hashCode at java.lang.Object
│       │   │       │   │   │           └── 457 samples (21.8%, self 1.7%) JVM_IHashCode
│       │   │       │   │   │               ├── 394 samples (18.8%) pthread_jit_write_protect_np
│       │   │       │   │   │               └── 28 samples (1.3%) 3 more callees, led by (0.7%) ObjectSynchronizer::FastHashCode
│       │   │       │   │   └── 83 samples (4.0%) 3 more callees, led by (3.1%) add at java.util.ArrayList
│       │   │       │   └── … 289 samples (13.8%, self 5.2%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │       └── 181 samples (8.6%) 5 more callees, led by (7.7%) distance
│       │   │       ├── 335 samples (16.0%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 335 samples (16.0%, self 3.4%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 234 samples (11.2%) accumulate
│       │   │       │       └── 28 samples (1.3%) get at java.util.ArrayList
│       │   │       │           └── 28 samples (1.3%, self 2.4% globally) elementData
│       │   │       ├── … 306 samples (14.6%) merge at java.util.HashMap
│       │   │       │   ├── 267 samples (12.7%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3618
│       │   │       │   │   └── 267 samples (12.7%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │   │       ├── 198 samples (9.4%) addAll at java.util.ArrayList
│       │   │       │   │       │   ├── 75 samples (3.6%) toArray
│       │   │       │   │       │   │   └── 74 samples (3.5%) copyOf at java.util.Arrays
│       │   │       │   │       │   │       ├── 56 samples (2.7%) arrayof_oop_disjoint_arraycopy_uninit
│       │   │       │   │       │   │       │   └── 56 samples (2.7%, self 9.1% globally) forward_copy_longs
│       │   │       │   │       │   │       └── 18 samples (0.9%) _new_array_Java …
│       │   │       │   │       │   └── 123 samples (5.9%) 3 more callees, led by (3.2%) grow
│       │   │       │   │       └── 68 samples (3.2%) <init> at java.util.ArrayList …
│       │   │       │   └── 36 samples (1.7%, self 3.3% globally) zero_blocks
│       │   │       └── 171 samples (8.2%) join at java.util.concurrent.ForkJoinTask
│       │   │           └── 169 samples (8.1%) awaitDone
│       │   │               ├── … 144 samples (6.9%, self 11.1% globally) __psynch_cvwait
│       │   │               └── 14 samples (0.7%) helpJoin at java.util.concurrent.ForkJoinPool
│       │   └── … 11 samples (0.5%) __psynch_cvsignal
│       └── 78 samples (3.7%) awaitWork …
└── 240 samples (11.5%) 9 more root frames, led by (7.6%) thread_start
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                                  | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 19.2% |     402 | `pthread_jit_write_protect_np`                            | `<unknown>`                                                |
| 11.2% |     234 | `accumulate`                                              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 11.1% |     233 | `__psynch_cvwait`                                         | `<unknown>`                                                |
|  9.1% |     190 | `forward_copy_longs`                                      | `<unknown>`                                                |
|  6.5% |     137 | `distance`                                                | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.2% |     108 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  3.4% |      71 | `vectorSum`                                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  3.3% |      70 | `zero_blocks`                                             | `<unknown>`                                                |
|  2.4% |      50 | `computeIfAbsent`                                         | `java.util.HashMap`                                        |
|  2.4% |      50 | `elementData`                                             | `java.util.ArrayList`                                      |
|  2.1% |      45 | `ZUtils::fill`                                            | `<unknown>`                                                |
|  1.7% |      35 | `JVM_IHashCode`                                           | `<unknown>`                                                |
|  1.3% |      27 | `doubleValue`                                             | `java.lang.Double`                                         |
|  1.0% |      22 | `collectClusters`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  1.0% |      20 | `__psynch_cvsignal`                                       | `<unknown>`                                                |
|  0.9% |      18 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
|  0.8% |      16 | `add`                                                     | `java.util.ArrayList`                                      |
|  0.7% |      14 | `hashCode`                                                | `java.lang.Object`                                         |
|  0.6% |      13 | `ZPage::mark_object`                                      | `<unknown>`                                                |
|  0.6% |      13 | `ZBarrier::mark_from_old_slow_path`                       | `<unknown>`                                                |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                                                                                                                                                                                                                                                                                                     | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 19.2% |     402 | `pthread_jit_write_protect_np`                                                                                                                                                                                                                                                                                               | `<unknown>` |
| 11.1% |     233 | `__psynch_cvwait`                                                                                                                                                                                                                                                                                                            | `<unknown>` |
|  9.1% |     190 | `forward_copy_longs`                                                                                                                                                                                                                                                                                                         | `<unknown>` |
|  2.1% |      45 | `ZUtils::fill`                                                                                                                                                                                                                                                                                                               | `<unknown>` |
|  1.7% |      35 | `JVM_IHashCode`                                                                                                                                                                                                                                                                                                              | `<unknown>` |
|  1.0% |      20 | `__psynch_cvsignal`                                                                                                                                                                                                                                                                                                          | `<unknown>` |
|  0.6% |      12 | `ObjectSynchronizer::FastHashCode`                                                                                                                                                                                                                                                                                           | `<unknown>` |
|  0.4% |       9 | `stub:pthread_jit_write_protect_np`                                                                                                                                                                                                                                                                                          | `<unknown>` |
|  0.4% |       9 | `ObjArrayAllocator::initialize`                                                                                                                                                                                                                                                                                              | `<unknown>` |
|  0.4% |       9 | `mach_msg2_trap`                                                                                                                                                                                                                                                                                                             | `<unknown>` |
|  0.4% |       8 | `__psynch_mutexwait`                                                                                                                                                                                                                                                                                                         | `<unknown>` |
|  0.4% |       8 | `__bzero`                                                                                                                                                                                                                                                                                                                    | `<unknown>` |
|  0.3% |       7 | `read_stable_mark`                                                                                                                                                                                                                                                                                                           | `<unknown>` |
|  0.3% |       6 | `JavaFrameAnchor::make_walkable`                                                                                                                                                                                                                                                                                             | `<unknown>` |
|  0.2% |       4 | `arrayof_oop_disjoint_arraycopy_uninit`                                                                                                                                                                                                                                                                                      | `<unknown>` |
|  0.1% |       3 | `inflate_fast`                                                                                                                                                                                                                                                                                                               | `<unknown>` |
|  0.1% |       3 | `InstanceKlass::find_method_index`                                                                                                                                                                                                                                                                                           | `<unknown>` |
|  0.1% |       3 | `__mmap`                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
|  0.1% |       3 | `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` | `<unknown>` |
|  0.1% |       3 | `_tlv_get_addr`                                                                                                                                                                                                                                                                                                              | `<unknown>` |

##### Ours

|     % | Samples | Function                | Location                                                   |
| ----: | ------: | ----------------------- | ---------------------------------------------------------- |
| 11.2% |     234 | `accumulate`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  6.5% |     137 | `distance`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.2% |     108 | `findNearestCentroid`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  3.4% |      71 | `vectorSum`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  1.0% |      22 | `collectClusters`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.2% |       4 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans`                |
|  0.1% |       3 | `computeDirectly`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| <0.1% |       1 | `computeDirectly`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| <0.1% |       1 | `lambda$merge$6`        | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| <0.1% |       1 | `add`                   | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| <0.1% |       1 | `combineResults`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| <0.1% |       1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### Standard library

|     % | Samples | Function           | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
|  2.4% |      50 | `computeIfAbsent`  | `java.util.HashMap`                           |
|  2.4% |      50 | `elementData`      | `java.util.ArrayList`                         |
|  1.3% |      27 | `doubleValue`      | `java.lang.Double`                            |
|  0.8% |      16 | `add`              | `java.util.ArrayList`                         |
|  0.7% |      14 | `hashCode`         | `java.lang.Object`                            |
|  0.5% |      10 | `hash`             | `java.util.HashMap`                           |
|  0.4% |       9 | `copyOf`           | `java.util.Arrays`                            |
|  0.4% |       8 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|  0.4% |       8 | `checkIndex`       | `java.util.Objects`                           |
|  0.1% |       3 | `scan`             | `java.util.concurrent.ForkJoinPool`           |
|  0.1% |       3 | `merge`            | `java.util.HashMap`                           |
|  0.1% |       2 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.1% |       2 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`           |
|  0.1% |       2 | `runWorker`        | `java.util.concurrent.ForkJoinPool`           |
|  0.1% |       2 | `park`             | `jdk.internal.misc.Unsafe`                    |
|  0.1% |       2 | `toArray`          | `java.util.ArrayList`                         |
|  0.1% |       2 | `getRawResult`     | `java.util.concurrent.RecursiveTask`          |
| <0.1% |       1 | `doExec`           | `java.util.concurrent.ForkJoinTask`           |
| <0.1% |       1 | `get`              | `java.util.ArrayList`                         |
| <0.1% |       1 | `forEach`          | `java.util.HashMap`                           |

##### Garbage collector

|     % | Samples | Function                                                                                                                                                                                                                                                                                                                                                                                                                         | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  0.9% |      18 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
|  0.6% |      13 | `ZPage::mark_object`                                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
|  0.6% |      13 | `ZBarrier::mark_from_old_slow_path`                                                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |
|  0.4% |       8 | `ZMark::follow_object`                                                                                                                                                                                                                                                                                                                                                                                                           | `<unknown>` |
|  0.3% |       6 | `ZMark::mark_and_follow`                                                                                                                                                                                                                                                                                                                                                                                                         | `<unknown>` |
|  0.2% |       4 | `ZBarrier::relocate_or_remap`                                                                                                                                                                                                                                                                                                                                                                                                    | `<unknown>` |
|  0.2% |       4 | `ZRelocateWork<ZRelocateSmallAllocator>::try_relocate_object_inner`                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |
|  0.1% |       3 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>`                                                                                                                                                                                                                                                                                     | `<unknown>` |
|  0.1% |       3 | `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_promoted_filter_and_remap_per_field`                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
|  0.1% |       2 | `ZBarrier::mark_barrier_on_old_oop_field`                                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
|  0.1% |       2 | `ZBarrier::remset_barrier_on_oop_field`                                                                                                                                                                                                                                                                                                                                                                                          | `<unknown>` |
|  0.1% |       2 | `ZRemembered::scan_page`                                                                                                                                                                                                                                                                                                                                                                                                         | `<unknown>` |
| <0.1% |       1 | `ZBarrier::mark_from_young_slow_path`                                                                                                                                                                                                                                                                                                                                                                                            | `<unknown>` |
| <0.1% |       1 | `ZMark::follow_array_elements_small`                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| <0.1% |       1 | `ZMark::follow_array_object`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
| <0.1% |       1 | `ZMark::drain`                                                                                                                                                                                                                                                                                                                                                                                                                   | `<unknown>` |
| <0.1% |       1 | `ZBarrier::promote_barrier_on_young_oop_field`                                                                                                                                                                                                                                                                                                                                                                                   | `<unknown>` |
| <0.1% |       1 | `ZObjectAllocator::alloc_object_in_shared_page`                                                                                                                                                                                                                                                                                                                                                                                  | `<unknown>` |
| <0.1% |       1 | `ZPage::reset`                                                                                                                                                                                                                                                                                                                                                                                                                   | `<unknown>` |
| <0.1% |       1 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### JIT

|    % | Samples | Function      | Location    |
| ---: | ------: | ------------- | ----------- |
| 3.3% |      70 | `zero_blocks` | `<unknown>` |

##### Compiler

|     % | Samples | Function                                       | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
|  0.1% |       3 | `IntervalWalker::walk_to`                      | `<unknown>` |
|  0.1% |       2 | `MultiNode::is_CFG`                            | `<unknown>` |
|  0.1% |       2 | `PhaseChaitin::build_ifg_physical`             | `<unknown>` |
|  0.1% |       2 | `Matcher::xform`                               | `<unknown>` |
|  0.1% |       2 | `ciObjectFactory::get_metadata`                | `<unknown>` |
| <0.1% |       1 | `PhaseRemoveUseless::PhaseRemoveUseless`       | `<unknown>` |
| <0.1% |       1 | `ciMethod::ensure_method_data`                 | `<unknown>` |
| <0.1% |       1 | `branchConUNode::emit`                         | `<unknown>` |
| <0.1% |       1 | `LShiftLNode::bottom_type`                     | `<unknown>` |
| <0.1% |       1 | `LIR_List::load`                               | `<unknown>` |
| <0.1% |       1 | `TypeInstPtr::xmeet_helper`                    | `<unknown>` |
| <0.1% |       1 | `Node_Array::operator[]`                       | `<unknown>` |
| <0.1% |       1 | `PhaseIdealLoop::split_if_with_blocks_post`    | `<unknown>` |
| <0.1% |       1 | `Node::replace_edge`                           | `<unknown>` |
| <0.1% |       1 | `Type::empty`                                  | `<unknown>` |
| <0.1% |       1 | `Node::is_block_proj`                          | `<unknown>` |
| <0.1% |       1 | `NTarjan::DFS`                                 | `<unknown>` |
| <0.1% |       1 | `PhaseIdealLoop::Dominators`                   | `<unknown>` |
| <0.1% |       1 | `CompileQueue::get`                            | `<unknown>` |
| <0.1% |       1 | `LinearScanWalker::spill_collect_inactive_any` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller            | Location           |
| ----: | ------: | ----------------- | ------------------ |
| 98.0% |     394 | `JVM_IHashCode`   | `<unknown>`        |
|  0.7% |       3 | `hashCode`        | `java.lang.Object` |
|  0.5% |       2 | `Unsafe_Park`     | `<unknown>`        |
|  0.2% |       1 | `_new_array_Java` | `<unknown>`        |
|  0.2% |       1 | `JVM_IsInterface` | `<unknown>`        |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     234 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 92.7% |     216 | `Parker::park`          | `<unknown>` |
|  7.3% |      17 | `PlatformMonitor::wait` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 71.1% |     135 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 27.9% |      53 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|  0.5% |       1 | `jbyte_disjoint_arraycopy`              | `<unknown>` |
|  0.5% |       1 | `forward_copy_longs`                    | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 97.8% |     134 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.2% |       3 | `[unknown]`           | `<unknown>`                                                |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     108 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |      71 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 51.4% |      36 | `merge`               | `java.util.HashMap`                                        |
| 45.7% |      32 | `copyOf`              | `java.util.Arrays`                                         |
|  2.9% |       2 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      50 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      50 | `get`  | `java.util.ArrayList` |

##### `ZUtils::fill` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      45 | `ZObjArrayAllocator::initialize` | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

|      % | Samples | Caller     | Location           |
| -----: | ------: | ---------- | ------------------ |
| 100.0% |      35 | `hashCode` | `java.lang.Object` |

##### `doubleValue` (`java.lang.Double`)

|      % | Samples | Caller     | Location                                                   |
| -----: | ------: | ---------- | ---------------------------------------------------------- |
| 100.0% |      27 | `distance` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      22 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      20 | `Unsafe_Unpark` | `<unknown>` |

##### `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|     % | Samples | Caller               | Location                                                   |
| ----: | ------: | -------------------- | ---------------------------------------------------------- |
| 61.1% |      11 | `computeDirectly`    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 16.7% |       3 | `computeDirectly`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 11.1% |       2 | `distance`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.6% |       1 | `forward_copy_longs` | `<unknown>`                                                |

##### `add` (`java.util.ArrayList`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 81.3% |      13 | `add`             | `java.util.ArrayList`                                      |
| 18.8% |       3 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hashCode` (`java.lang.Object`)

|      % | Samples | Caller | Location            |
| -----: | ------: | ------ | ------------------- |
| 100.0% |      14 | `hash` | `java.util.HashMap` |

##### `ZPage::mark_object` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 53.8% |       7 | `ZBarrier::mark_from_old_slow_path`       | `<unknown>` |
| 38.5% |       5 | `ZBarrier::mark_from_young_slow_path`     | `<unknown>` |
|  7.7% |       1 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |

##### `ZBarrier::mark_from_old_slow_path` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 84.6% |      11 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
| 15.4% |       2 | `ZMark::follow_array_elements_small`      | `<unknown>` |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

|     % | Samples | Caller          | Location           |
| ----: | ------: | --------------- | ------------------ |
| 58.3% |       7 | `JVM_IHashCode` | `<unknown>`        |
| 41.7% |       5 | `hashCode`      | `java.lang.Object` |

##### `hash` (`java.util.HashMap`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |      10 | `computeIfAbsent` | `java.util.HashMap` |

##### `stub:pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller          | Location    |
| ----: | ------: | --------------- | ----------- |
| 88.9% |       8 | `JVM_IHashCode` | `<unknown>` |
| 11.1% |       1 | `Unsafe_Park`   | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       9 | `MemAllocator::allocate` | `<unknown>` |

##### `mach_msg2_trap` (`<unknown>`)

|     % | Samples | Caller                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 55.6% |       5 | `semaphore_create`         | `<unknown>` |
| 33.3% |       3 | `_kernelrpc_mach_vm_remap` | `<unknown>` |
| 11.1% |       1 | `semaphore_destroy`        | `<unknown>` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 88.9% |       8 | `grow`    | `java.util.ArrayList` |
| 11.1% |       1 | `toArray` | `java.util.ArrayList` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       8 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `__bzero` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 87.5% |       7 | `MemAllocator::allocate` | `<unknown>` |
| 12.5% |       1 | `WorkerThread::run`      | `<unknown>` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       8 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       8 | `get`  | `java.util.ArrayList` |

##### `ZMark::follow_object` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 87.5% |       7 | `ZMark::mark_and_follow` | `<unknown>` |
| 12.5% |       1 | `ZMark::drain`           | `<unknown>` |

##### `read_stable_mark` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       7 | `ObjectSynchronizer::FastHashCode` | `<unknown>` |

##### `JavaFrameAnchor::make_walkable` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |       6 | `JVM_IHashCode` | `<unknown>` |

##### `ZMark::mark_and_follow` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |       6 | `ZMark::drain` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       4 | `copyOf` | `java.util.Arrays` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       4 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a1980` |

##### `ZBarrier::relocate_or_remap` (`<unknown>`)

|     % | Samples | Caller                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 50.0% |       2 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
| 25.0% |       1 | `ZBarrier::remset_barrier_on_oop_field`                   | `<unknown>`                                                |
| 25.0% |       1 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::try_relocate_object_inner` (`<unknown>`)

|      % | Samples | Caller                                                    | Location    |
| -----: | ------: | --------------------------------------------------------- | ----------- |
| 100.0% |       4 | `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object` | `<unknown>` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       3 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       3 | `InstanceKlass::find_method` | `<unknown>` |

##### `__mmap` (`<unknown>`)

|      % | Samples | Caller                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |       3 | `ZPhysicalMemoryBacking::commit_inner` | `<unknown>` |

##### `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` (`<unknown>`)

|      % | Samples | Caller                                                                                                                                                                                                                                                                                                                       | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       3 | `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 33.3% |       1 | `Compile::Compile`                        | `<unknown>` |
| 33.3% |       1 | `ZMark::follow_array_elements_small`      | `<unknown>` |
| 33.3% |       1 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% |       3 | `[unknown]` | `<unknown>` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       3 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |       3 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 66.7% |       2 | `ZMark::follow_object`   | `<unknown>` |
| 33.3% |       1 | `ZMark::mark_and_follow` | `<unknown>` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_promoted_filter_and_remap_per_field` (`<unknown>`)

|      % | Samples | Caller                                                                                                                               | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       3 | `void OopOopIterateDispatch<ZBasicOopIterateClosure<void (*)(zpointer volatile*)>>::Table::oop_oop_iterate<ObjArrayKlass, oopDesc*>` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |       3 | `IntervalWalker::walk_to` | `<unknown>` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       2 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       2 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       2 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 50.0% |       1 | `park`      | `java.util.concurrent.locks.LockSupport` |
| 50.0% |       1 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `toArray` (`java.util.ArrayList`)

|     % | Samples | Caller   | Location              |
| ----: | ------: | -------- | --------------------- |
| 50.0% |       1 | `<init>` | `java.util.ArrayList` |
| 50.0% |       1 | `addAll` | `java.util.ArrayList` |

##### `getRawResult` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       2 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `ZBarrier::mark_barrier_on_old_oop_field` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       2 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZBarrier::remset_barrier_on_oop_field` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       2 | `ZRemembered::scan_page` | `<unknown>` |

##### `ZRemembered::scan_page` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       2 | `ZRememberedScanMarkFollowTask::work_inner` | `<unknown>` |

##### `MultiNode::is_CFG` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 50.0% |       1 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| 50.0% |       1 | `PhaseIdealLoop::build_and_optimize`   | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       2 | `Matcher::match` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 50.0% |       1 | `ciMethod::ensure_method_data`         | `<unknown>` |
| 50.0% |       1 | `ciObjectFactory::create_new_metadata` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller      | Location    |
| -----: | ------: | ----------- | ----------- |
| 100.0% |       1 | `[unknown]` | `<unknown>` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3618` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller           | Location                                                  |
| -----: | ------: | ---------------- | --------------------------------------------------------- |
| 100.0% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller   | Location                                                  |
| -----: | ------: | -------- | --------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |       1 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `get` (`java.util.ArrayList`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       1 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `ZBarrier::mark_from_young_slow_path` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZMark::follow_array_elements_small` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `ZMark::follow_array_object` | `<unknown>` |

##### `ZMark::follow_array_object` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `ZMark::mark_and_follow` | `<unknown>` |

##### `ZMark::drain` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |       1 | `ZMark::follow_work` | `<unknown>` |

##### `ZBarrier::promote_barrier_on_young_oop_field` (`<unknown>`)

|      % | Samples | Caller                                                                                                                                                                                                                                                                                                            | Location    |
| -----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `bool BitMap::IterateInvoker<bool>::operator()<void ZLiveMap::iterate<void ZPage::object_iterate<ZFlipAgePagesTask::work()::'lambda'(oopDesc*)>(ZFlipAgePagesTask::work()::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZFlipAgePagesTask::work()::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `ZObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `ZRelocate::relocate_object` | `<unknown>` |

##### `ZPage::reset` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `ZPageAllocator::alloc_page` | `<unknown>` |

##### `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

|      % | Samples | Caller                                                                                                                      | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `void ZForwarding::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>` | `<unknown>` |

##### `PhaseRemoveUseless::PhaseRemoveUseless` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       1 | `Compile::Compile` | `<unknown>` |

##### `ciMethod::ensure_method_data` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       1 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `branchConUNode::emit` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `PhaseOutput::fill_buffer` | `<unknown>` |

##### `LShiftLNode::bottom_type` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |       1 | `AddPNode::bottom_type` | `<unknown>` |

##### `LIR_List::load` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |       1 | `LIRGenerator::increment_event_counter_impl` | `<unknown>` |

##### `TypeInstPtr::xmeet_helper` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       1 | `TypePtr::xmeet` | `<unknown>` |

##### `Node_Array::operator[]` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::get_loop` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks_post` (`<unknown>`)

|      % | Samples | Caller                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `Node::replace_edge` (`<unknown>`)

|      % | Samples | Caller                                    | Location    |
| -----: | ------: | ----------------------------------------- | ----------- |
| 100.0% |       1 | `PhaseIterGVN::remove_globally_dead_node` | `<unknown>` |

##### `Type::empty` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `Type::filter_helper` | `<unknown>` |

##### `Node::is_block_proj` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |       1 | `PhaseCFG::PhaseCFG` | `<unknown>` |

##### `NTarjan::DFS` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::Dominators` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       1 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `LinearScanWalker::spill_collect_inactive_any` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `LinearScanWalker::alloc_locked_reg` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                       | Location                                                   |
| ----: | ------: | ------------------------------ | ---------------------------------------------------------- |
| 88.5% |   1,856 | `run`                          | `java.util.concurrent.ForkJoinWorkerThread`                |
| 88.5% |   1,855 | `runWorker`                    | `java.util.concurrent.ForkJoinPool`                        |
| 84.7% |   1,775 | `scan`                         | `java.util.concurrent.ForkJoinPool`                        |
| 84.4% |   1,770 | `topLevelExec`                 | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 84.4% |   1,769 | `doExec`                       | `java.util.concurrent.ForkJoinTask`                        |
| 84.0% |   1,761 | `compute`                      | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 84.0% |   1,761 | `exec`                         | `java.util.concurrent.RecursiveTask`                       |
| 79.5% |   1,666 | `awaitDone`                    | `java.util.concurrent.ForkJoinTask`                        |
| 79.5% |   1,666 | `join`                         | `java.util.concurrent.ForkJoinTask`                        |
| 75.8% |   1,588 | `tryRemoveAndExec`             | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 44.9% |     941 | `computeDirectly`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 30.8% |     646 | `collectClusters`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 25.8% |     541 | `computeIfAbsent`              | `java.util.HashMap`                                        |
| 23.4% |     490 | `hash`                         | `java.util.HashMap`                                        |
| 22.9% |     480 | `hashCode`                     | `java.lang.Object`                                         |
| 21.8% |     457 | `JVM_IHashCode`                | `<unknown>`                                                |
| 21.3% |     446 | `helpJoin`                     | `java.util.concurrent.ForkJoinPool`                        |
| 19.2% |     402 | `pthread_jit_write_protect_np` | `<unknown>`                                                |
| 16.7% |     350 | `computeDirectly`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 16.6% |     347 | `invoke`                       | `java.util.concurrent.ForkJoinTask`                        |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 21.8% |     457 | `JVM_IHashCode`                         | `<unknown>` |
| 19.2% |     402 | `pthread_jit_write_protect_np`          | `<unknown>` |
| 11.1% |     233 | `__psynch_cvwait`                       | `<unknown>` |
| 10.4% |     219 | `Unsafe_Park`                           | `<unknown>` |
| 10.3% |     216 | `Parker::park`                          | `<unknown>` |
|  9.1% |     191 | `forward_copy_longs`                    | `<unknown>` |
|  7.6% |     160 | `Thread::call_run`                      | `<unknown>` |
|  7.6% |     160 | `thread_native_entry`                   | `<unknown>` |
|  7.6% |     160 | `_pthread_start`                        | `<unknown>` |
|  7.6% |     160 | `thread_start`                          | `<unknown>` |
|  6.6% |     139 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|  3.9% |      81 | `WorkerThread::run`                     | `<unknown>` |
|  3.8% |      79 | `_new_array_Java`                       | `<unknown>` |
|  3.7% |      78 | `MemAllocator::allocate`                | `<unknown>` |
|  3.7% |      78 | `InstanceKlass::allocate_objArray`      | `<unknown>` |
|  3.7% |      78 | `OptoRuntime::new_array_C`              | `<unknown>` |
|  3.2% |      68 | `JavaThread::thread_main_inner`         | `<unknown>` |
|  2.6% |      54 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|  2.1% |      45 | `ZUtils::fill`                          | `<unknown>` |
|  1.0% |      20 | `Compiler::compile_method`              | `<unknown>` |

##### Ours

|     % | Samples | Function                 | Location                                                               |
| ----: | ------: | ------------------------ | ---------------------------------------------------------------------- |
| 84.0% |   1,761 | `compute`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 44.9% |     941 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 30.8% |     646 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 16.7% |     350 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 16.0% |     335 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 14.7% |     308 | `merge`                  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 14.7% |     308 | `combineResults`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 14.6% |     306 | `lambda$merge$7`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 14.6% |     306 | `accept`                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188` |
| 13.8% |     289 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 12.7% |     267 | `lambda$merge$6`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 12.7% |     267 | `apply`                  | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3618` |
| 11.2% |     234 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 10.4% |     219 | `lambda$run$0`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 10.4% |     219 | `call`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8` |
|  8.2% |     172 | `average`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  8.2% |     172 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  8.2% |     172 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  8.0% |     167 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  2.1% |      45 | `launchHarnessClass`     | `org.renaissance.core.Launcher`                                        |

##### Standard library

|     % | Samples | Function           | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 88.5% |   1,856 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| 88.5% |   1,855 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| 84.7% |   1,775 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| 84.4% |   1,770 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 84.4% |   1,769 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| 84.0% |   1,761 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| 79.5% |   1,666 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| 79.5% |   1,666 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| 75.8% |   1,588 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 25.8% |     541 | `computeIfAbsent`  | `java.util.HashMap`                                 |
| 23.4% |     490 | `hash`             | `java.util.HashMap`                                 |
| 22.9% |     480 | `hashCode`         | `java.lang.Object`                                  |
| 21.3% |     446 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| 16.6% |     347 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
| 14.6% |     307 | `forEach`          | `java.util.HashMap`                                 |
| 14.6% |     306 | `merge`            | `java.util.HashMap`                                 |
| 12.4% |     259 | `copyOf`           | `java.util.Arrays`                                  |
| 10.5% |     221 | `park`             | `jdk.internal.misc.Unsafe`                          |
| 10.4% |     219 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
| 10.4% |     217 | `park`             | `java.util.concurrent.locks.LockSupport`            |

##### Garbage collector

|    % | Samples | Function                                                                                                                                                                                                                                                                                                                                                                                                                         | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.7% |      78 | `ZCollectedHeap::array_allocate`                                                                                                                                                                                                                                                                                                                                                                                                 | `<unknown>` |
| 2.5% |      53 | `ZMark::drain`                                                                                                                                                                                                                                                                                                                                                                                                                   | `<unknown>` |
| 2.5% |      53 | `ZMark::follow_work`                                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| 2.3% |      49 | `ZMark::mark_and_follow`                                                                                                                                                                                                                                                                                                                                                                                                         | `<unknown>` |
| 2.1% |      45 | `ZObjArrayAllocator::initialize`                                                                                                                                                                                                                                                                                                                                                                                                 | `<unknown>` |
| 2.0% |      41 | `ZMarkTask::work`                                                                                                                                                                                                                                                                                                                                                                                                                | `<unknown>` |
| 1.6% |      33 | `ZMark::follow_array_elements_small`                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| 1.5% |      32 | `ZMark::follow_array_object`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
| 1.0% |      22 | `ZBarrier::mark_barrier_on_old_oop_field`                                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
| 1.0% |      21 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
| 1.0% |      20 | `ZBarrier::mark_from_old_slow_path`                                                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |
| 0.9% |      18 | `ZRememberedScanMarkFollowTask::work_inner`                                                                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
| 0.9% |      18 | `ZRememberedScanMarkFollowTask::work`                                                                                                                                                                                                                                                                                                                                                                                            | `<unknown>` |
| 0.8% |      16 | `ZObjectAllocator::alloc_object_in_shared_page`                                                                                                                                                                                                                                                                                                                                                                                  | `<unknown>` |
| 0.7% |      15 | `ZPageAllocator::alloc_page`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
| 0.7% |      15 | `ZHeap::alloc_page`                                                                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |
| 0.6% |      13 | `ZPage::mark_object`                                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| 0.6% |      12 | `ZCollectedHeap::allocate_new_tlab`                                                                                                                                                                                                                                                                                                                                                                                              | `<unknown>` |
| 0.5% |      11 | `ZMark::follow_object`                                                                                                                                                                                                                                                                                                                                                                                                           | `<unknown>` |
| 0.5% |      10 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### JIT

|    % | Samples | Function      | Location    |
| ---: | ------: | ------------- | ----------- |
| 3.3% |      70 | `zero_blocks` | `<unknown>` |

##### Compiler

|    % | Samples | Function                                    | Location    |
| ---: | ------: | ------------------------------------------- | ----------- |
| 3.2% |      68 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
| 2.8% |      59 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
| 1.8% |      38 | `Compile::Compile`                          | `<unknown>` |
| 1.8% |      38 | `C2Compiler::compile_method`                | `<unknown>` |
| 1.0% |      20 | `Compilation::compile_method`               | `<unknown>` |
| 1.0% |      20 | `Compilation::Compilation`                  | `<unknown>` |
| 0.9% |      19 | `Compilation::compile_java_method`          | `<unknown>` |
| 0.7% |      14 | `Compile::Optimize`                         | `<unknown>` |
| 0.7% |      14 | `Compile::Code_Gen`                         | `<unknown>` |
| 0.5% |      10 | `Compilation::emit_lir`                     | `<unknown>` |
| 0.4% |       8 | `CompileQueue::get`                         | `<unknown>` |
| 0.4% |       8 | `LinearScan::do_linear_scan`                | `<unknown>` |
| 0.3% |       7 | `PhaseIdealLoop::build_and_optimize`        | `<unknown>` |
| 0.3% |       7 | `PhaseIdealLoop::PhaseIdealLoop`            | `<unknown>` |
| 0.3% |       7 | `PhaseIdealLoop::optimize`                  | `<unknown>` |
| 0.3% |       7 | `Matcher::match`                            | `<unknown>` |
| 0.3% |       6 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
| 0.3% |       6 | `Compilation::build_hir`                    | `<unknown>` |
| 0.3% |       6 | `Matcher::xform`                            | `<unknown>` |
| 0.2% |       5 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   1,855 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,775 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   1,770 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |   1,769 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  89.8% |   1,588 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  24.9% |     440 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|  19.6% |     347 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |   1,761 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   1,761 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   1,666 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   1,666 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   1,588 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 99.4% |     935 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 99.4% |     935 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|  0.6% |       6 | `[unknown]`       | `<unknown>`                                                |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     646 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     541 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hash` (`java.util.HashMap`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |     490 | `computeIfAbsent` | `java.util.HashMap` |

##### `hashCode` (`java.lang.Object`)

|      % | Samples | Caller | Location            |
| -----: | ------: | ------ | ------------------- |
| 100.0% |     480 | `hash` | `java.util.HashMap` |

##### `JVM_IHashCode` (`<unknown>`)

|      % | Samples | Caller     | Location           |
| -----: | ------: | ---------- | ------------------ |
| 100.0% |     457 | `hashCode` | `java.lang.Object` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     446 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller            | Location           |
| ----: | ------: | ----------------- | ------------------ |
| 98.0% |     394 | `JVM_IHashCode`   | `<unknown>`        |
|  0.7% |       3 | `hashCode`        | `java.lang.Object` |
|  0.5% |       2 | `Unsafe_Park`     | `<unknown>`        |
|  0.2% |       1 | `_new_array_Java` | `<unknown>`        |
|  0.2% |       1 | `JVM_IsInterface` | `<unknown>`        |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Caller            | Location                                                  |
| ----: | ------: | ----------------- | --------------------------------------------------------- |
| 95.7% |     335 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 95.7% |     335 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
|  4.3% |      15 | `[unknown]`       | `<unknown>`                                               |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 63.1% |     219 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |
| 49.6% |     172 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     335 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     308 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     308 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 100.0% |     308 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     307 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |     306 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |     306 | `forEach` | `java.util.HashMap` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     306 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     289 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |     267 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3618` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3618`)

|      % | Samples | Caller  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |     267 | `merge` | `java.util.HashMap` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 54.4% |     141 | `toArray` | `java.util.ArrayList` |
| 45.6% |     118 | `grow`    | `java.util.ArrayList` |
|  0.4% |       1 | `copyOf`  | `java.util.Arrays`    |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     234 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 92.7% |     216 | `Parker::park`          | `<unknown>` |
|  7.3% |      17 | `PlatformMonitor::wait` | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 98.2% |     217 | `park`      | `java.util.concurrent.locks.LockSupport` |
|  1.8% |       4 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     219 | `park` | `jdk.internal.misc.Unsafe` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     219 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |     219 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     219 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 67.7% |     147 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |
| 32.3% |      70 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |     216 | `Unsafe_Park` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 70.7% |     135 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| 27.7% |      53 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|  1.0% |       2 | `forward_copy_longs`                    | `<unknown>` |
|  0.5% |       1 | `jbyte_disjoint_arraycopy`              | `<unknown>` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     172 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     172 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     172 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 100.0% |     172 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 96.4% |     161 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  3.6% |       6 | `[unknown]`           | `<unknown>`                                                |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     160 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     160 | `_pthread_start` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     160 | `thread_start` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |     139 | `copyOf` | `java.util.Arrays` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      81 | `Thread::call_run` | `<unknown>` |

##### `_new_array_Java` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |      79 | `copyOf` | `java.util.Arrays` |

##### `MemAllocator::allocate` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      78 | `ZCollectedHeap::array_allocate` | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      78 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

|      % | Samples | Caller            | Location    |
| -----: | ------: | ----------------- | ----------- |
| 100.0% |      78 | `_new_array_Java` | `<unknown>` |

##### `ZCollectedHeap::array_allocate` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      78 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|     % | Samples | Caller                | Location                                                   |
| ----: | ------: | --------------------- | ---------------------------------------------------------- |
| 51.4% |      36 | `merge`               | `java.util.HashMap`                                        |
| 45.7% |      32 | `copyOf`              | `java.util.Arrays`                                         |
|  2.9% |       2 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      68 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      68 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      59 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location              |
| -----: | ------: | -------- | --------------------- |
| 100.0% |      54 | `addAll` | `java.util.ArrayList` |

##### `ZMark::drain` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      53 | `ZMark::follow_work` | `<unknown>` |

##### `ZMark::follow_work` (`<unknown>`)

|     % | Samples | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 77.4% |      41 | `ZMarkTask::work`                           | `<unknown>` |
| 22.6% |      12 | `ZRememberedScanMarkFollowTask::work_inner` | `<unknown>` |

##### `ZMark::mark_and_follow` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      49 | `ZMark::drain` | `<unknown>` |

##### `ZUtils::fill` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      45 | `ZObjArrayAllocator::initialize` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller | Location                        |
| -----: | ------: | ------ | ------------------------------- |
| 100.0% |      45 | `main` | `org.renaissance.core.Launcher` |

##### `ZObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      45 | `MemAllocator::allocate` | `<unknown>` |

##### `ZMarkTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      41 | `WorkerThread::run` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      38 | `C2Compiler::compile_method` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      38 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `ZMark::follow_array_elements_small` (`<unknown>`)

|     % | Samples | Caller                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 93.9% |      31 | `ZMark::follow_array_object` | `<unknown>` |
|  6.1% |       2 | `ZMark::drain`               | `<unknown>` |

##### `ZMark::follow_array_object` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      32 | `ZMark::mark_and_follow` | `<unknown>` |

##### `ZBarrier::mark_barrier_on_old_oop_field` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      22 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|     % | Samples | Caller               | Location                                                   |
| ----: | ------: | -------------------- | ---------------------------------------------------------- |
| 57.1% |      12 | `computeDirectly`    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 19.0% |       4 | `computeDirectly`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 14.3% |       3 | `distance`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  4.8% |       1 | `forward_copy_longs` | `<unknown>`                                                |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      20 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `ZBarrier::mark_from_old_slow_path` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 90.0% |      18 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
| 10.0% |       2 | `ZMark::follow_array_elements_small`      | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      20 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      20 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      19 | `Compilation::compile_method` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work_inner` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      18 | `ZRememberedScanMarkFollowTask::work` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      18 | `WorkerThread::run` | `<unknown>` |

##### `ZObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|     % | Samples | Caller                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 75.0% |      12 | `ZCollectedHeap::allocate_new_tlab` | `<unknown>` |
| 18.8% |       3 | `ZCollectedHeap::mem_allocate`      | `<unknown>` |
|  6.3% |       1 | `ZRelocate::relocate_object`        | `<unknown>` |

##### `ZPageAllocator::alloc_page` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      15 | `ZHeap::alloc_page` | `<unknown>` |

##### `ZHeap::alloc_page` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      15 | `ZObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      14 | `Compile::Compile` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      14 | `Compile::Compile` | `<unknown>` |

##### `ZPage::mark_object` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 53.8% |       7 | `ZBarrier::mark_from_old_slow_path`       | `<unknown>` |
| 38.5% |       5 | `ZBarrier::mark_from_young_slow_path`     | `<unknown>` |
|  7.7% |       1 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |

##### `ZCollectedHeap::allocate_new_tlab` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |      12 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `ZMark::follow_object` (`<unknown>`)

|     % | Samples | Caller                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 90.9% |      10 | `ZMark::mark_and_follow` | `<unknown>` |
|  9.1% |       1 | `ZMark::drain`           | `<unknown>` |

##### `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

|      % | Samples | Caller                                                                                                                      | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      10 | `void ZForwarding::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      10 | `Compilation::compile_java_method` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       8 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |       8 | `Compilation::emit_lir` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 57.1% |       4 | `Compile::optimize_loops` | `<unknown>` |
| 42.9% |       3 | `Compile::Optimize`       | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       7 | `Compile::Code_Gen` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       6 | `IRScope::IRScope` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       6 | `Compilation::compile_java_method` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       6 | `Matcher::match` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       5 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|     % | Samples | Callee                             | Location                            |
| ----: | ------: | ---------------------------------- | ----------------------------------- |
| 99.9% |   1,855 | `runWorker`                        | `java.util.concurrent.ForkJoinPool` |
|  0.1% |       1 | `ZNMethod::nmethod_patch_barriers` | `<unknown>`                         |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 95.7% |   1,775 | `scan`      | `java.util.concurrent.ForkJoinPool` |
|  4.2% |      78 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee                                          | Location                                      |
| ----: | ------: | ----------------------------------------------- | --------------------------------------------- |
| 99.7% |   1,770 | `topLevelExec`                                  | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.1% |       1 | `signalWork`                                    | `java.util.concurrent.ForkJoinPool`           |
|  0.1% |       1 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>`                                   |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|     % | Samples | Callee    | Location                                      |
| ----: | ------: | --------- | --------------------------------------------- |
| 99.9% |   1,769 | `doExec`  | `java.util.concurrent.ForkJoinTask`           |
|  0.1% |       1 | `tryPoll` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee    | Location                                            |
| ----: | ------: | --------- | --------------------------------------------------- |
| 99.5% |   1,761 | `exec`    | `java.util.concurrent.RecursiveTask`                |
| 12.4% |     219 | `exec`    | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  0.6% |      11 | `setDone` | `java.util.concurrent.ForkJoinTask`                 |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|     % | Samples | Callee            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 94.6% |   1,666 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| 53.1% |     935 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 19.0% |     335 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 17.5% |     308 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  9.8% |     172 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   1,761 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee             | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
| 95.3% |   1,588 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 26.8% |     446 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|  8.8% |     147 | `park`             | `java.util.concurrent.locks.LockSupport`      |
|  0.1% |       1 | `UncommonTrapBlob` | `<unknown>`                                   |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee         | Location                             |
| -----: | ------: | -------------- | ------------------------------------ |
| 100.0% |   1,666 | `awaitDone`    | `java.util.concurrent.ForkJoinTask`  |
|   0.1% |       2 | `getRawResult` | `java.util.concurrent.RecursiveTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee                                          | Location                                      |
| -----: | ------: | ----------------------------------------------- | --------------------------------------------- |
| 100.0% |   1,588 | `doExec`                                        | `java.util.concurrent.ForkJoinTask`           |
|   0.1% |       1 | `releaseAccess`                                 | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|   0.1% |       1 | `resolve_opt_virtual_call`                      | `<unknown>`                                   |
|   0.1% |       1 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>`                                   |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                                                    | Location                                                   |
| ----: | ------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| 99.4% |     935 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 68.7% |     646 | `collectClusters`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 30.7% |     289 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.4% |       4 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
|  0.1% |       1 | `ZBarrier::relocate_or_remap`                             | `<unknown>`                                                |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee               | Location                           |
| ----: | ------: | -------------------- | ---------------------------------- |
| 83.7% |     541 | `computeIfAbsent`    | `java.util.HashMap`                |
| 10.1% |      65 | `add`                | `java.util.ArrayList`              |
|  2.6% |      17 | `get`                | `java.util.ArrayList`              |
|  0.2% |       1 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `computeIfAbsent` (`java.util.HashMap`)

|     % | Samples | Callee   | Location            |
| ----: | ------: | -------- | ------------------- |
| 90.6% |     490 | `hash`   | `java.util.HashMap` |
|  0.2% |       1 | `resize` | `java.util.HashMap` |

##### `hash` (`java.util.HashMap`)

|     % | Samples | Callee     | Location           |
| ----: | ------: | ---------- | ------------------ |
| 98.0% |     480 | `hashCode` | `java.lang.Object` |

##### `hashCode` (`java.lang.Object`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 95.2% |     457 | `JVM_IHashCode`                    | `<unknown>` |
|  1.0% |       5 | `ObjectSynchronizer::FastHashCode` | `<unknown>` |
|  0.6% |       3 | `pthread_jit_write_protect_np`     | `<unknown>` |
|  0.2% |       1 | `os::current_thread_enable_wx`     | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 86.2% |     394 | `pthread_jit_write_protect_np`      | `<unknown>` |
|  3.1% |      14 | `ObjectSynchronizer::FastHashCode`  | `<unknown>` |
|  1.8% |       8 | `stub:pthread_jit_write_protect_np` | `<unknown>` |
|  1.3% |       6 | `JavaFrameAnchor::make_walkable`    | `<unknown>` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee          | Location                            |
| ----: | ------: | --------------- | ----------------------------------- |
| 98.7% |     440 | `doExec`        | `java.util.concurrent.ForkJoinTask` |
|  1.3% |       6 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                                                    | Location                                                  |
| ----: | ------: | --------------------------------------------------------- | --------------------------------------------------------- |
| 95.7% |     335 | `vectorSum`                                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 95.7% |     335 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  3.4% |      12 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                               |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     347 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee               | Location                                                  |
| ----: | ------: | -------------------- | --------------------------------------------------------- |
| 69.9% |     234 | `accumulate`         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  8.4% |      28 | `get`                | `java.util.ArrayList`                                     |
|  0.6% |       2 | `DeoptimizationBlob` | `<unknown>`                                               |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee    | Location            |
| ----: | ------: | --------- | ------------------- |
| 99.7% |     307 | `forEach` | `java.util.HashMap` |
|  0.3% |       1 | `<init>`  | `java.util.HashMap` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     308 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| 100.0% |     308 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forEach` (`java.util.HashMap`)

|     % | Samples | Callee   | Location                                                               |
| ----: | ------: | -------- | ---------------------------------------------------------------------- |
| 99.7% |     306 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Callee  | Location            |
| -----: | ------: | ------- | ------------------- |
| 100.0% |     306 | `merge` | `java.util.HashMap` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     306 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `merge` (`java.util.HashMap`)

|     % | Samples | Callee        | Location                                                               |
| ----: | ------: | ------------- | ---------------------------------------------------------------------- |
| 87.3% |     267 | `apply`       | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3618` |
| 11.8% |      36 | `zero_blocks` | `<unknown>`                                                            |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                           | Location                                                   |
| ----: | ------: | -------------------------------- | ---------------------------------------------------------- |
| 55.7% |     161 | `distance`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  4.8% |      14 | `get`                            | `java.util.ArrayList`                                      |
|  1.0% |       3 | `counter_overflow Runtime1 stub` | `<unknown>`                                                |
|  0.7% |       2 | `zero_blocks`                    | `<unknown>`                                                |
|  0.3% |       1 | `size`                           | `java.util.ArrayList`                                      |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee   | Location              |
| ----: | ------: | -------- | --------------------- |
| 74.2% |     198 | `addAll` | `java.util.ArrayList` |
| 25.5% |      68 | `<init>` | `java.util.ArrayList` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3618`)

|      % | Samples | Callee           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     267 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Callee                                  | Location           |
| ----: | ------: | --------------------------------------- | ------------------ |
| 53.7% |     139 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`        |
| 30.5% |      79 | `_new_array_Java`                       | `<unknown>`        |
| 12.4% |      32 | `zero_blocks`                           | `<unknown>`        |
|  0.4% |       1 | `copyOf`                                | `java.util.Arrays` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Callee        | Location    |
| ----: | ------: | ------------- | ----------- |
| 99.1% |     219 | `Unsafe_Park` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 98.6% |     216 | `Parker::park`                      | `<unknown>` |
|  0.9% |       2 | `pthread_jit_write_protect_np`      | `<unknown>` |
|  0.5% |       1 | `stub:pthread_jit_write_protect_np` | `<unknown>` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     219 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8`)

|      % | Samples | Callee         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |     219 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Callee | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     219 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     217 | `park` | `jdk.internal.misc.Unsafe` |

##### `Parker::park` (`<unknown>`)

|      % | Samples | Callee            | Location    |
| -----: | ------: | ----------------- | ----------- |
| 100.0% |     216 | `__psynch_cvwait` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|    % | Samples | Callee                                                    | Location    |
| ---: | ------: | --------------------------------------------------------- | ----------- |
| 1.0% |       2 | `forward_copy_longs`                                      | `<unknown>` |
| 0.5% |       1 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     172 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |     172 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     172 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 100.0% |     172 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee                                                    | Location           |
| ----: | ------: | --------------------------------------------------------- | ------------------ |
| 16.2% |      27 | `doubleValue`                                             | `java.lang.Double` |
|  1.8% |       3 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`        |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 50.6% |      81 | `WorkerThread::run`             | `<unknown>` |
| 42.5% |      68 | `JavaThread::thread_main_inner` | `<unknown>` |
|  5.6% |       9 | `ConcurrentGCThread::run`       | `<unknown>` |
|  1.3% |       2 | `WatcherThread::run`            | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     160 | `Thread::call_run` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     160 | `thread_native_entry` | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     160 | `_pthread_start` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 97.1% |     135 | `forward_copy_longs` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 50.6% |      41 | `ZMarkTask::work`                         | `<unknown>` |
| 22.2% |      18 | `ZRememberedScanMarkFollowTask::work`     | `<unknown>` |
| 12.3% |      10 | `ZRelocateTask::work`                     | `<unknown>` |
|  3.7% |       3 | `ZRemapYoungRootsTask::work`              | `<unknown>` |
|  2.5% |       2 | `ZRelocateAddRemsetForFlipPromoted::work` | `<unknown>` |

##### `_new_array_Java` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 98.7% |      78 | `OptoRuntime::new_array_C`     | `<unknown>` |
|  1.3% |       1 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 57.7% |      45 | `ZObjArrayAllocator::initialize`              | `<unknown>` |
| 17.9% |      14 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |
| 11.5% |       9 | `ObjArrayAllocator::initialize`               | `<unknown>` |
|  9.0% |       7 | `__bzero`                                     | `<unknown>` |
|  3.8% |       3 | `ZCollectedHeap::mem_allocate`                | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      78 | `ZCollectedHeap::array_allocate` | `<unknown>` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

|      % | Samples | Callee                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      78 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `ZCollectedHeap::array_allocate` (`<unknown>`)

|      % | Samples | Callee                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      78 | `MemAllocator::allocate` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Callee                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      68 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 86.8% |      59 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
| 11.8% |       8 | `CompileQueue::get`                            | `<unknown>` |
|  1.5% |       1 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 64.4% |      38 | `C2Compiler::compile_method`    | `<unknown>` |
| 33.9% |      20 | `Compiler::compile_method`      | `<unknown>` |
|  1.7% |       1 | `ciEnv::get_method_from_handle` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 98.1% |      53 | `forward_copy_longs` | `<unknown>` |

##### `ZMark::drain` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 92.5% |      49 | `ZMark::mark_and_follow`             | `<unknown>` |
|  3.8% |       2 | `ZMark::follow_array_elements_small` | `<unknown>` |
|  1.9% |       1 | `ZMark::follow_object`               | `<unknown>` |

##### `ZMark::follow_work` (`<unknown>`)

|      % | Samples | Callee         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      53 | `ZMark::drain` | `<unknown>` |

##### `ZMark::mark_and_follow` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                       | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 65.3% |      32 | `ZMark::follow_array_object`                                                                                                                 | `<unknown>` |
| 20.4% |      10 | `ZMark::follow_object`                                                                                                                       | `<unknown>` |
|  2.0% |       1 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                      | Location                        |
| ----: | ------: | --------------------------- | ------------------------------- |
| 95.6% |      43 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher` |
|  2.2% |       1 | `createScratchRoot`         | `org.renaissance.core.Launcher` |
|  2.2% |       1 | `getKeepScratch`            | `org.renaissance.core.Launcher` |

##### `ZObjArrayAllocator::initialize` (`<unknown>`)

|      % | Samples | Callee         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      45 | `ZUtils::fill` | `<unknown>` |

##### `ZMarkTask::work` (`<unknown>`)

|      % | Samples | Callee               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      41 | `ZMark::follow_work` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 36.8% |      14 | `Compile::Optimize`                      | `<unknown>` |
| 36.8% |      14 | `Compile::Code_Gen`                      | `<unknown>` |
| 21.1% |       8 | `ParseGenerator::generate`               | `<unknown>` |
|  2.6% |       1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
|  2.6% |       1 | `_tlv_get_addr`                          | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      38 | `Compile::Compile` | `<unknown>` |

##### `ZMark::follow_array_elements_small` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 66.7% |      22 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
| 21.2% |       7 | `ZBarrier::mark_from_young_slow_path`     | `<unknown>` |
|  6.1% |       2 | `ZBarrier::mark_from_old_slow_path`       | `<unknown>` |
|  3.0% |       1 | `_tlv_get_addr`                           | `<unknown>` |

##### `ZMark::follow_array_object` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 96.9% |      31 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZBarrier::mark_barrier_on_old_oop_field` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 81.8% |      18 | `ZBarrier::mark_from_old_slow_path` | `<unknown>` |
|  4.5% |       1 | `ZPage::mark_object`                | `<unknown>` |
|  4.5% |       1 | `_tlv_get_addr`                     | `<unknown>` |

##### `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|    % | Samples | Callee                        | Location    |
| ---: | ------: | ----------------------------- | ----------- |
| 9.5% |       2 | `ZBarrier::relocate_or_remap` | `<unknown>` |
| 4.8% |       1 | `ZRelocate::relocate_object`  | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      20 | `Compilation::Compilation` | `<unknown>` |

##### `ZBarrier::mark_from_old_slow_path` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 35.0% |       7 | `ZPage::mark_object` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 95.0% |      19 | `Compilation::compile_java_method` | `<unknown>` |
|  5.0% |       1 | `ciEnv::register_method`           | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      20 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 52.6% |      10 | `Compilation::emit_lir`       | `<unknown>` |
| 31.6% |       6 | `Compilation::build_hir`      | `<unknown>` |
| 15.8% |       3 | `Compilation::emit_code_body` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work_inner` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 66.7% |      12 | `ZMark::follow_work`     | `<unknown>` |
| 33.3% |       6 | `ZRemembered::scan_page` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      18 | `ZRememberedScanMarkFollowTask::work_inner` | `<unknown>` |

##### `ZObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|     % | Samples | Callee              | Location    |
| ----: | ------: | ------------------- | ----------- |
| 93.8% |      15 | `ZHeap::alloc_page` | `<unknown>` |

##### `ZPageAllocator::alloc_page` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 46.7% |       7 | `ZPageAllocator::alloc_page_finalize` | `<unknown>` |
| 33.3% |       5 | `OSXSemaphore::OSXSemaphore`          | `<unknown>` |
|  6.7% |       1 | `ZPage::reset`                        | `<unknown>` |
|  6.7% |       1 | `OSXSemaphore::~OSXSemaphore`         | `<unknown>` |
|  6.7% |       1 | `_pthread_mutex_firstfit_lock_slow`   | `<unknown>` |

##### `ZHeap::alloc_page` (`<unknown>`)

|      % | Samples | Callee                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      15 | `ZPageAllocator::alloc_page` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 28.6% |       4 | `Compile::optimize_loops`                  | `<unknown>` |
| 21.4% |       3 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
| 14.3% |       2 | `PhaseMacroExpand::expand_macro_nodes`     | `<unknown>` |
| 14.3% |       2 | `PhaseIterGVN::optimize`                   | `<unknown>` |
|  7.1% |       1 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 50.0% |       7 | `Matcher::match`                  | `<unknown>` |
| 21.4% |       3 | `PhaseOutput::Output`             | `<unknown>` |
| 21.4% |       3 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
|  7.1% |       1 | `PhaseCFG::PhaseCFG`              | `<unknown>` |

##### `ZCollectedHeap::allocate_new_tlab` (`<unknown>`)

|      % | Samples | Callee                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      12 | `ZObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `ZMark::follow_object` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                       | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 18.2% |       2 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
|  9.1% |       1 | `void InstanceMirrorKlass::oop_oop_iterate<oopDesc*, ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>`                         | `<unknown>` |

##### `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

|     % | Samples | Callee                                                                                                                               | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 70.0% |       7 | `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object`                                                                            | `<unknown>` |
| 10.0% |       1 | `void OopOopIterateDispatch<ZBasicOopIterateClosure<void (*)(zpointer volatile*)>>::Table::oop_oop_iterate<ObjArrayKlass, oopDesc*>` | `<unknown>` |
| 10.0% |       1 | `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_old_to_old`                                                                   | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 80.0% |       8 | `LinearScan::do_linear_scan` | `<unknown>` |
| 20.0% |       2 | `BlockList::iterate_forward` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|     % | Samples | Callee          | Location    |
| ----: | ------: | --------------- | ----------- |
| 87.5% |       7 | `Monitor::wait` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 62.5% |       5 | `LinearScan::allocate_registers`         | `<unknown>` |
| 12.5% |       1 | `LinearScan::compute_global_live_sets`   | `<unknown>` |
| 12.5% |       1 | `LinearScan::resolve_exception_handlers` | `<unknown>` |
| 12.5% |       1 | `LinearScan::assign_reg_num`             | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 42.9% |       3 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| 28.6% |       2 | `PhaseIdealLoop::Dominators`           | `<unknown>` |
| 14.3% |       1 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
| 14.3% |       1 | `MultiNode::is_CFG`                    | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|     % | Samples | Callee             | Location    |
| ----: | ------: | ------------------ | ----------- |
| 85.7% |       6 | `Matcher::xform`   | `<unknown>` |
| 14.3% |       1 | `ParmNode::Opcode` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 83.3% |       5 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |
| 16.7% |       1 | `BlockBegin::iterate_preorder`     | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Callee   | Location    |
| -----: | ------: | -------- | ----------- |
| 100.0% |       6 | `IR::IR` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 50.0% |       3 | `Matcher::match_tree` | `<unknown>` |
| 16.7% |       1 | `Arena::contains`     | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 80.0% |       4 | `GraphBuilder::invoke`        | `<unknown>` |
| 20.0% |       1 | `GraphBuilder::method_return` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `runWorker` (`java.util.concurrent.ForkJoinPool`) ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.3% |      69 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 3.1% |      66 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2.5% |      52 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2.1% |      45 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.9% |      40 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.8% |      37 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) |
| 1.8% |      37 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.4% |      29 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.2% |      26 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1.2% |      25 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.1% |      24 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.1% |      23 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.9% |      19 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.8% |      17 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.8% |      17 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 0.8% |      17 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.7% |      15 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.7% |      15 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.7% |      14 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                        |
| 0.6% |      13 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                     |
