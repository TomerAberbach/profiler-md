# Sampling profile diff

Collected 1,507 → 2,096 samples (+589 samples, +39.1%).

| Category          | Change | Delta |             % |     Samples |
| ----------------- | -----: | ----: | ------------: | ----------: |
| Native            | +59.4% |  +396 | 44.3% → 50.7% | 667 → 1,063 |
| Ours              | +29.2% |  +132 | 30.0% → 27.9% |   452 → 584 |
| Standard library  | +51.0% |   +80 | 10.4% → 11.3% |   157 → 237 |
| JIT               | -35.2% |   -38 |   7.2% → 3.3% |    108 → 70 |
| Garbage collector | +19.2% |   +15 |   5.2% → 4.4% |     78 → 93 |
| Compiler          |  +6.7% |    +3 |   3.0% → 2.3% |     45 → 48 |
| Unknown           |    new |    +1 |  0.0% → <0.1% |       0 → 1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 1,274 → 1,856 samples (84.5% → 88.5%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 1,274 → 1,855 samples (84.5% → 88.5%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 1,217 → 1,769 samples (80.8% → 84.4%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 1,207 → 1,757 samples (80.1% → 83.8%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 1,207 → 1,757 samples (80.1% → 83.8%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── 388 → 935 samples (25.7% → 44.6%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 163 → 646 samples (10.8% → 30.8%, self 1.4% → 1.0%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 44 → 541 samples (2.9% → 25.8%, self 2.4%) computeIfAbsent at java.util.HashMap
│       │   │       │   │   │   └── 5 → 490 samples (0.3% → 23.4%) hash
│       │   │       │   │   │       └── 2 → 480 samples (0.1% → 22.9%, self 0.0% → 0.7%) hashCode at java.lang.Object
│       │   │       │   │   │           └── 2 → 457 samples (0.1% → 21.8%, self 0.0% → 1.7%) JVM_IHashCode
│       │   │       │   │   │               ├── 2 → 394 samples (0.1% → 18.8%) pthread_jit_write_protect_np
│       │   │       │   │   │               └── 0 → 28 samples (0.0% → 1.3%) 3 more callees, led by (0.0% → 0.7%) ObjectSynchronizer::FastHashCode
│       │   │       │   │   └── 98 → 83 samples (6.5% → 4.0%) 5 more callees, led by (5.5% → 3.1%) add at java.util.ArrayList
│       │   │       │   └── … 225 → 289 samples (14.9% → 13.8%, self 5.2%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │       └── 146 → 181 samples (9.7% → 8.6%) 5 more callees, led by (7.8% → 7.7%) distance
│       │   │       ├── … 398 → 306 samples (26.4% → 14.6%) accept at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188
│       │   │       │   └── 397 → 306 samples (26.3% → 14.6%) lambda$merge$7 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │       └── 395 → 306 samples (26.2% → 14.6%) merge at java.util.HashMap
│       │   │       │           ├── 326 → 267 samples (21.6% → 12.7%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda
│       │   │       │           │   └── 326 → 267 samples (21.6% → 12.7%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │           │       ├── 218 → 198 samples (14.5% → 9.4%) addAll at java.util.ArrayList
│       │   │       │           │       │   ├── 81 → 68 samples (5.4% → 3.2%, self 0.8% → 0.0% globally) grow
│       │   │       │           │       │   │   └── 81 → 68 samples (5.4% → 3.2%, self 0.6% → 0.4% globally) copyOf at java.util.Arrays
│       │   │       │           │       │   │       ├── … 58 → 36 samples (3.8% → 1.7%) MemAllocator::allocate
│       │   │       │           │       │   │       │   ├── 43 → 24 samples (2.9% → 1.1%) ZObjArrayAllocator::initialize
│       │   │       │           │       │   │       │   │   └── 42 → 24 samples (2.8% → 1.1%, self 5.0% → 2.1% globally) ZUtils::fill
│       │   │       │           │       │   │       │   └── 15 → 12 samples (1.0% → 0.6%) 4 more callees, led by (0.3%) MemAllocator::mem_allocate_inside_tlab_slow
│       │   │       │           │       │   │       └── 23 → 31 samples (1.5%) arrayof_oop_disjoint_arraycopy_uninit …
│       │   │       │           │       │   └── 136 → 130 samples (9.0% → 6.2%) 3 more callees, led by (6.2% → 3.6%) toArray
│       │   │       │           │       └── 108 → 68 samples (7.2% → 3.2%) <init> at java.util.ArrayList …
│       │   │       │           └── 68 → 36 samples (4.5% → 1.7%, self 7.2% → 3.3% globally) zero_blocks
│       │   │       ├── 244 → 335 samples (16.2% → 16.0%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 244 → 335 samples (16.2% → 16.0%, self 4.2% → 3.4%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 158 → 234 samples (10.5% → 11.2%) accumulate
│       │   │       │       └── 23 → 30 samples (1.5% → 1.4%) 3 more callees, led by (1.4% → 1.3%) get at java.util.ArrayList
│       │   │       └── 170 → 179 samples (11.3% → 8.5%) 9 more callees, led by (10.6% → 8.2%) join at java.util.concurrent.ForkJoinTask
│       │   └── … 6 → 11 samples (0.4% → 0.5%) __psynch_cvsignal
│       └── … 50 → 69 samples (3.3%, self 14.3% → 11.1% globally) __psynch_cvwait
└── 233 → 240 samples (15.5% → 11.5%) 10 more root frames, led by (11.6% → 7.6%) thread_start
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|   Change | Delta |             % |   Samples | Function                                                  | Location                                                   |
| -------: | ----: | ------------: | --------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| +4366.7% |  +393 |  0.6% → 19.2% |   9 → 402 | `pthread_jit_write_protect_np`                            | `<unknown>`                                                |
|   +48.1% |   +76 | 10.5% → 11.2% | 158 → 234 | `accumulate`                                              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|      new |   +35 |   0.0% → 1.7% |    0 → 35 | `JVM_IHashCode`                                           | `<unknown>`                                                |
|   +36.7% |   +29 |          5.2% |  79 → 108 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|   +21.2% |   +24 |   7.5% → 6.5% | 113 → 137 | `distance`                                                | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +440.0% |   +22 |   0.3% → 1.3% |    5 → 27 | `doubleValue`                                             | `java.lang.Double`                                         |
|    +7.9% |   +17 | 14.3% → 11.1% | 216 → 233 | `__psynch_cvwait`                                         | `<unknown>`                                                |
|   +38.9% |   +14 |          2.4% |   36 → 50 | `computeIfAbsent`                                         | `java.util.HashMap`                                        |
|      new |   +14 |   0.0% → 0.7% |    0 → 14 | `hashCode`                                                | `java.lang.Object`                                         |
|  +260.0% |   +13 |   0.3% → 0.9% |    5 → 18 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
|      new |   +12 |   0.0% → 0.6% |    0 → 12 | `ObjectSynchronizer::FastHashCode`                        | `<unknown>`                                                |
|  +150.0% |   +12 |   0.5% → 1.0% |    8 → 20 | `__psynch_cvsignal`                                       | `<unknown>`                                                |
|  +166.7% |   +10 |   0.4% → 0.8% |    6 → 16 | `add`                                                     | `java.util.ArrayList`                                      |
|      new |    +9 |   0.0% → 0.4% |     0 → 9 | `stub:pthread_jit_write_protect_np`                       | `<unknown>`                                                |
|   +12.7% |    +8 |   4.2% → 3.4% |   63 → 71 | `vectorSum`                                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +233.3% |    +7 |   0.2% → 0.5% |    3 → 10 | `hash`                                                    | `java.util.HashMap`                                        |
|      new |    +7 |   0.0% → 0.3% |     0 → 7 | `read_stable_mark`                                        | `<unknown>`                                                |
|      new |    +6 |   0.0% → 0.3% |     0 → 6 | `JavaFrameAnchor::make_walkable`                          | `<unknown>`                                                |
|  +300.0% |    +6 |   0.1% → 0.4% |     2 → 8 | `ZMark::follow_object`                                    | `<unknown>`                                                |
|  +166.7% |    +5 |   0.2% → 0.4% |     3 → 8 | `checkIndex`                                              | `java.util.Objects`                                        |

##### Native

|   Change | Delta |             % |   Samples | Function                                                                                                                             | Location    |
| -------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| +4366.7% |  +393 |  0.6% → 19.2% |   9 → 402 | `pthread_jit_write_protect_np`                                                                                                       | `<unknown>` |
|      new |   +35 |   0.0% → 1.7% |    0 → 35 | `JVM_IHashCode`                                                                                                                      | `<unknown>` |
|    +7.9% |   +17 | 14.3% → 11.1% | 216 → 233 | `__psynch_cvwait`                                                                                                                    | `<unknown>` |
|      new |   +12 |   0.0% → 0.6% |    0 → 12 | `ObjectSynchronizer::FastHashCode`                                                                                                   | `<unknown>` |
|  +150.0% |   +12 |   0.5% → 1.0% |    8 → 20 | `__psynch_cvsignal`                                                                                                                  | `<unknown>` |
|      new |    +9 |   0.0% → 0.4% |     0 → 9 | `stub:pthread_jit_write_protect_np`                                                                                                  | `<unknown>` |
|      new |    +7 |   0.0% → 0.3% |     0 → 7 | `read_stable_mark`                                                                                                                   | `<unknown>` |
|      new |    +6 |   0.0% → 0.3% |     0 → 6 | `JavaFrameAnchor::make_walkable`                                                                                                     | `<unknown>` |
|      new |    +3 |   0.0% → 0.1% |     0 → 3 | `__mmap`                                                                                                                             | `<unknown>` |
|      new |    +3 |   0.0% → 0.1% |     0 → 3 | `bsearch`                                                                                                                            | `<unknown>` |
|      new |    +2 |   0.0% → 0.1% |     0 → 2 | `Dict::Insert`                                                                                                                       | `<unknown>` |
|      new |    +2 |   0.0% → 0.1% |     0 → 2 | `HierarchyVisitor<FindMethodsByErasedSig>::run`                                                                                      | `<unknown>` |
|      new |    +2 |   0.0% → 0.1% |     0 → 2 | `inflate_table`                                                                                                                      | `<unknown>` |
|      new |    +2 |   0.0% → 0.1% |     0 → 2 | `void OopOopIterateDispatch<ZBasicOopIterateClosure<void (*)(zpointer volatile*)>>::Table::oop_oop_iterate<ObjArrayKlass, oopDesc*>` | `<unknown>` |
|      new |    +2 |   0.0% → 0.1% |     0 → 2 | `write`                                                                                                                              | `<unknown>` |
|      new |    +1 |  0.0% → <0.1% |     0 → 1 | `Arena::contains`                                                                                                                    | `<unknown>` |
|      new |    +1 |  0.0% → <0.1% |     0 → 1 | `BitMap::set_union`                                                                                                                  | `<unknown>` |
|      new |    +1 |  0.0% → <0.1% |     0 → 1 | `Block::code_alignment`                                                                                                              | `<unknown>` |
|      new |    +1 |  0.0% → <0.1% |     0 → 1 | `CodeCache::find_blob`                                                                                                               | `<unknown>` |
|      new |    +1 |  0.0% → <0.1% |     0 → 1 | `CollectedHeap::fill_with_object`                                                                                                    | `<unknown>` |

##### Ours

| Change | Delta |             % |   Samples | Function              | Location                                                   |
| -----: | ----: | ------------: | --------: | --------------------- | ---------------------------------------------------------- |
| +48.1% |   +76 | 10.5% → 11.2% | 158 → 234 | `accumulate`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +36.7% |   +29 |          5.2% |  79 → 108 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +21.2% |   +24 |   7.5% → 6.5% | 113 → 137 | `distance`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +12.7% |    +8 |   4.2% → 3.4% |   63 → 71 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `<init>`              | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `add`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +4.8% |    +1 |   1.4% → 1.0% |   21 → 22 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `combineResults`      | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `lambda$merge$6`      | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### Standard library

|  Change | Delta |            % | Samples | Function          | Location                                      |
| ------: | ----: | -----------: | ------: | ----------------- | --------------------------------------------- |
| +440.0% |   +22 |  0.3% → 1.3% |  5 → 27 | `doubleValue`     | `java.lang.Double`                            |
|  +38.9% |   +14 |         2.4% | 36 → 50 | `computeIfAbsent` | `java.util.HashMap`                           |
|     new |   +14 |  0.0% → 0.7% |  0 → 14 | `hashCode`        | `java.lang.Object`                            |
| +166.7% |   +10 |  0.4% → 0.8% |  6 → 16 | `add`             | `java.util.ArrayList`                         |
| +233.3% |    +7 |  0.2% → 0.5% |  3 → 10 | `hash`            | `java.util.HashMap`                           |
| +166.7% |    +5 |  0.2% → 0.4% |   3 → 8 | `checkIndex`      | `java.util.Objects`                           |
| +100.0% |    +4 |  0.3% → 0.4% |   4 → 8 | `helpJoin`        | `java.util.concurrent.ForkJoinPool`           |
|   +6.4% |    +3 |  3.1% → 2.4% | 47 → 50 | `elementData`     | `java.util.ArrayList`                         |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `merge`           | `java.util.HashMap`                           |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `awaitDone`       | `java.util.concurrent.ForkJoinTask`           |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `getRawResult`    | `java.util.concurrent.RecursiveTask`          |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `park`            | `jdk.internal.misc.Unsafe`                    |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `runWorker`       | `java.util.concurrent.ForkJoinPool`           |
| +200.0% |    +2 |         0.1% |   1 → 3 | `scan`            | `java.util.concurrent.ForkJoinPool`           |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `<init>`          | `java.util.HashMap$EntrySet`                  |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `<init>`          | `jdk.internal.org.objectweb.asm.ClassVisitor` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `LOCNAM`          | `java.util.zip.ZipUtils`                      |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `accept`          | `java.util.stream.Nodes$FixedNodeBuilder`     |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `awaitWork`       | `java.util.concurrent.ForkJoinPool`           |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `basicType`       | `java.lang.invoke.LambdaForm$BasicType`       |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                                                                                                                                                                                                                | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +260.0% |   +13 |  0.3% → 0.9% |  5 → 18 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                                                                                                                                                               | `<unknown>` |
| +300.0% |    +6 |  0.1% → 0.4% |   2 → 8 | `ZMark::follow_object`                                                                                                                                                                                                                                  | `<unknown>` |
|  +44.4% |    +4 |         0.6% |  9 → 13 | `ZBarrier::mark_from_old_slow_path`                                                                                                                                                                                                                     | `<unknown>` |
| +100.0% |    +2 |  0.1% → 0.2% |   2 → 4 | `ZBarrier::relocate_or_remap`                                                                                                                                                                                                                           | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `ZBarrier::remset_barrier_on_oop_field`                                                                                                                                                                                                                 | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZBarrier::mark_from_young_slow_path`                                                                                                                                                                                                                   | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZBarrier::promote_barrier_on_young_oop_field`                                                                                                                                                                                                          | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZIsUnloadingBehaviour::has_dead_oop`                                                                                                                                                                                                                   | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZLiveMap::ZLiveMap`                                                                                                                                                                                                                                    | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZMark::follow_array_object`                                                                                                                                                                                                                            | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZObjectAllocator::alloc_object_in_shared_page`                                                                                                                                                                                                         | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZObjectAllocator::remaining`                                                                                                                                                                                                                           | `<unknown>` |
|   +8.3% |    +1 |  0.8% → 0.6% | 12 → 13 | `ZPage::mark_object`                                                                                                                                                                                                                                    | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZPage::reset`                                                                                                                                                                                                                                          | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_old_to_old`                                                                                                                                                                                      | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*)>(ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### Compiler

| Change | Delta |            % | Samples | Function                                       | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ----------- |
|    new |    +3 |  0.0% → 0.1% |   0 → 3 | `IntervalWalker::walk_to`                      | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `Matcher::xform`                               | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `MultiNode::is_CFG`                            | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `AdapterHandlerLibrary::get_adapter`           | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `BlockBegin::iterate_preorder`                 | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `CompilationPolicy::method_back_branch_event`  | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Compile::process_for_unstable_if_traps`       | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `CompileBroker::compile_queue`                 | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `CompileQueue::get`                            | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphBuilder::method_return`                  | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LIR_Assembler::emit_profile_type`             | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LIR_List::load`                               | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LIR_OpVisitState::visit`                      | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LShiftLNode::bottom_type`                     | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LinearScan::assign_reg_num`                   | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LinearScanWalker::spill_collect_inactive_any` | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LinearScanWalker::split_before_usage`         | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Matcher::match_tree`                          | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `MulNode::AndIL_shift_and_mask_is_always_zero` | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `MultiNode::hash`                              | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % |   Samples | Function                                                                                                                                                                                                                                                                                                                     | Location                                                   |
| ------: | ----: | -----------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
|  -35.2% |   -38 |  7.2% → 3.3% |  108 → 70 | `zero_blocks`                                                                                                                                                                                                                                                                                                                | `<unknown>`                                                |
|  -40.0% |   -30 |  5.0% → 2.1% |   75 → 45 | `ZUtils::fill`                                                                                                                                                                                                                                                                                                               | `<unknown>`                                                |
|   -8.2% |   -17 | 13.7% → 9.1% | 207 → 190 | `forward_copy_longs`                                                                                                                                                                                                                                                                                                         | `<unknown>`                                                |
| removed |   -12 |  0.8% → 0.0% |    12 → 0 | `grow`                                                                                                                                                                                                                                                                                                                       | `java.util.ArrayList`                                      |
|  -52.6% |   -10 |  1.3% → 0.4% |    19 → 9 | `ObjArrayAllocator::initialize`                                                                                                                                                                                                                                                                                              | `<unknown>`                                                |
|  -70.0% |    -7 |  0.7% → 0.1% |    10 → 3 | `_tlv_get_addr`                                                                                                                                                                                                                                                                                                              | `<unknown>`                                                |
|  -50.0% |    -6 |  0.8% → 0.3% |    12 → 6 | `ZMark::mark_and_follow`                                                                                                                                                                                                                                                                                                     | `<unknown>`                                                |
|  -38.5% |    -5 |  0.9% → 0.4% |    13 → 8 | `__psynch_mutexwait`                                                                                                                                                                                                                                                                                                         | `<unknown>`                                                |
|  -80.0% |    -4 | 0.3% → <0.1% |     5 → 1 | `ZRelocate::relocate_object`                                                                                                                                                                                                                                                                                                 | `<unknown>`                                                |
|  -33.3% |    -4 |  0.8% → 0.4% |    12 → 8 | `__bzero`                                                                                                                                                                                                                                                                                                                    | `<unknown>`                                                |
|  -80.0% |    -4 | 0.3% → <0.1% |     5 → 1 | `get`                                                                                                                                                                                                                                                                                                                        | `java.util.ArrayList`                                      |
|  -57.1% |    -4 |  0.5% → 0.1% |     7 → 3 | `inflate_fast`                                                                                                                                                                                                                                                                                                               | `<unknown>`                                                |
| removed |    -3 |  0.2% → 0.0% |     3 → 0 | `NativeNMethodBarrier::NativeNMethodBarrier`                                                                                                                                                                                                                                                                                 | `<unknown>`                                                |
|  -75.0% |    -3 | 0.3% → <0.1% |     4 → 1 | `_platform_memset`                                                                                                                                                                                                                                                                                                           | `<unknown>`                                                |
| removed |    -3 |  0.2% → 0.0% |     3 → 0 | `lambda$collectClusters$0`                                                                                                                                                                                                                                                                                                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -25.0% |    -3 |  0.8% → 0.4% |    12 → 9 | `mach_msg2_trap`                                                                                                                                                                                                                                                                                                             | `<unknown>`                                                |
|  -50.0% |    -3 |  0.4% → 0.1% |     6 → 3 | `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` | `<unknown>`                                                |
| removed |    -2 |  0.1% → 0.0% |     2 → 0 | `PhaseChaitin::gather_lrg_masks`                                                                                                                                                                                                                                                                                             | `<unknown>`                                                |
| removed |    -2 |  0.1% → 0.0% |     2 → 0 | `PhaseIdealLoop::get_early_ctrl`                                                                                                                                                                                                                                                                                             | `<unknown>`                                                |
| removed |    -2 |  0.1% → 0.0% |     2 → 0 | `PhaseOutput::shorten_branches`                                                                                                                                                                                                                                                                                              | `<unknown>`                                                |

##### Native

|  Change | Delta |            % |   Samples | Function                                                                                                                                                                                                                                                                                                                                                                                                                            | Location    |
| ------: | ----: | -----------: | --------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -40.0% |   -30 |  5.0% → 2.1% |   75 → 45 | `ZUtils::fill`                                                                                                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
|   -8.2% |   -17 | 13.7% → 9.1% | 207 → 190 | `forward_copy_longs`                                                                                                                                                                                                                                                                                                                                                                                                                | `<unknown>` |
|  -52.6% |   -10 |  1.3% → 0.4% |    19 → 9 | `ObjArrayAllocator::initialize`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
|  -70.0% |    -7 |  0.7% → 0.1% |    10 → 3 | `_tlv_get_addr`                                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
|  -38.5% |    -5 |  0.9% → 0.4% |    13 → 8 | `__psynch_mutexwait`                                                                                                                                                                                                                                                                                                                                                                                                                | `<unknown>` |
|  -33.3% |    -4 |  0.8% → 0.4% |    12 → 8 | `__bzero`                                                                                                                                                                                                                                                                                                                                                                                                                           | `<unknown>` |
|  -57.1% |    -4 |  0.5% → 0.1% |     7 → 3 | `inflate_fast`                                                                                                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |     3 → 0 | `NativeNMethodBarrier::NativeNMethodBarrier`                                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
|  -75.0% |    -3 | 0.3% → <0.1% |     4 → 1 | `_platform_memset`                                                                                                                                                                                                                                                                                                                                                                                                                  | `<unknown>` |
|  -25.0% |    -3 |  0.8% → 0.4% |    12 → 9 | `mach_msg2_trap`                                                                                                                                                                                                                                                                                                                                                                                                                    | `<unknown>` |
|  -50.0% |    -3 |  0.4% → 0.1% |     6 → 3 | `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>`                                                                                                        | `<unknown>` |
|  -66.7% |    -2 | 0.2% → <0.1% |     3 → 1 | `bool BitMap::IterateInvoker<bool>::operator()<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*)>(ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |     2 → 0 | `pread`                                                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |     2 → 0 | `pthread_mutex_lock`                                                                                                                                                                                                                                                                                                                                                                                                                | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |     1 → 0 | `BitMap::set_union_with_result`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
|  -50.0% |    -1 | 0.1% → <0.1% |     2 → 1 | `ClassLoaderData::oops_do`                                                                                                                                                                                                                                                                                                                                                                                                          | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |     1 → 0 | `ClassVerifier::verify_method`                                                                                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |     1 → 0 | `ComputeLinearScanOrder::count_edges`                                                                                                                                                                                                                                                                                                                                                                                               | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |     1 → 0 | `Constant::as_Constant`                                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |     1 → 0 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>`                                                                                                                                                                                                                                                                            | `<unknown>` |

##### Ours

|  Change | Delta |           % | Samples | Function                   | Location                                                               |
| ------: | ----: | ----------: | ------: | -------------------------- | ---------------------------------------------------------------------- |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `combineResults`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  -25.0% |    -1 | 0.3% → 0.1% |   4 → 3 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `createSubtask`            | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `forkThreshold`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lambda$merge$7`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |

##### Standard library

|  Change | Delta |            % | Samples | Function              | Location                                        |
| ------: | ----: | -----------: | ------: | --------------------- | ----------------------------------------------- |
| removed |   -12 |  0.8% → 0.0% |  12 → 0 | `grow`                | `java.util.ArrayList`                           |
|  -80.0% |    -4 | 0.3% → <0.1% |   5 → 1 | `get`                 | `java.util.ArrayList`                           |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `<init>`              | `java.lang.Double`                              |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `<init>`              | `java.util.stream.AbstractPipeline`             |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `accept`              | `java.util.stream.IntPipeline$1$1`              |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `addAll`              | `java.util.ArrayList`                           |
|  -50.0% |    -1 | 0.1% → <0.1% |   2 → 1 | `begin`               | `java.util.stream.Nodes$FixedNodeBuilder`       |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `charAt`              | `java.lang.String`                              |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `equals`              | `java.lang.invoke.MethodType`                   |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `equals`              | `jdk.internal.util.StrongReferenceKey`          |
|  -50.0% |    -1 | 0.1% → <0.1% |   2 → 1 | `forEach`             | `java.util.HashMap`                             |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `getAndClearSlot`     | `java.util.concurrent.ForkJoinPool$WorkQueue`   |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `getAndSetAccess`     | `java.util.concurrent.ForkJoinPool$WorkQueue`   |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `getExactSizeIfKnown` | `java.util.Spliterator`                         |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `getProtectionDomain` | `java.security.SecureClassLoader`               |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `hashCode`            | `java.security.SecureClassLoader$CodeSourceKey` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `newNode`             | `java.util.HashMap`                             |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `put`                 | `jdk.internal.org.objectweb.asm.SymbolTable`    |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `putVal`              | `java.util.HashMap`                             |
|  -50.0% |    -1 | 0.1% → <0.1% |   2 → 1 | `resize`              | `java.util.HashMap`                             |

##### JIT

| Change | Delta |           % |  Samples | Function      | Location    |
| -----: | ----: | ----------: | -------: | ------------- | ----------- |
| -35.2% |   -38 | 7.2% → 3.3% | 108 → 70 | `zero_blocks` | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                                                                                                                                                                                                                                                                                                                                                                                         | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -50.0% |    -6 |  0.8% → 0.3% |  12 → 6 | `ZMark::mark_and_follow`                                                                                                                                                                                                                                                                                                                                                                                                         | `<unknown>` |
|  -80.0% |    -4 | 0.3% → <0.1% |   5 → 1 | `ZRelocate::relocate_object`                                                                                                                                                                                                                                                                                                                                                                                                     | `<unknown>` |
|  -50.0% |    -2 |  0.3% → 0.1% |   4 → 2 | `ZBarrier::mark_barrier_on_old_oop_field`                                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `ZMark::follow_array_elements_small`                                                                                                                                                                                                                                                                                                                                                                                             | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object`                                                                                                                                                                                                                                                                                                                                                                        | `<unknown>` |
|  -40.0% |    -2 |  0.3% → 0.1% |   5 → 3 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>`                                                                                                                                                                                                                                                                                     | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `ZBarrier::mark_young_slow_path`                                                                                                                                                                                                                                                                                                                                                                                                 | `<unknown>` |
|  -50.0% |    -1 | 0.1% → <0.1% |   2 → 1 | `ZMark::drain`                                                                                                                                                                                                                                                                                                                                                                                                                   | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `ZObjArrayAllocator::initialize`                                                                                                                                                                                                                                                                                                                                                                                                 | `<unknown>` |
|  -25.0% |    -1 |  0.3% → 0.1% |   4 → 3 | `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_promoted_filter_and_remap_per_field`                                                                                                                                                                                                                                                                                                                                      | `<unknown>` |
|  -50.0% |    -1 | 0.1% → <0.1% |   2 → 1 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### Compiler

|  Change | Delta |           % | Samples | Function                                       | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `PhaseChaitin::gather_lrg_masks`               | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `PhaseIdealLoop::get_early_ctrl`               | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `PhaseOutput::shorten_branches`                | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `CallStaticJavaNode::Opcode`                   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Compile::final_graph_reshaping_walk`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ConNode::Opcode`                              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `IndexSetIterator::advance_and_next`           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `LIRGenerator::LIRGenerator`                   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `LinearScan::build_intervals`                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `LinearScan::init_compute_oop_maps`            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `MacroAssembler::target_addr_for_insn_or_null` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `MergeMemNode::Ideal`                          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Node::is_top`                                 | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Node::out_grow`                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Node::set_req_X`                              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Node::unique_ctrl_out_or_null`                | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Node_Backward_Iterator::next`                 | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhaseCFG::insert_anti_dependences`            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhaseCFG::schedule_early`                     | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `PhaseChaitin::build_ifg_virtual`              | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `pthread_jit_write_protect_np` (`<unknown>`)

|    Change | Delta |             % | Samples | Caller                                   | Location           |
| --------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------ |
| +19600.0% |  +392 | 22.2% → 98.0% | 2 → 394 | `JVM_IHashCode`                          | `<unknown>`        |
|       new |    +3 |   0.0% → 0.7% |   0 → 3 | `hashCode`                               | `java.lang.Object` |
|   removed |    -1 |  11.1% → 0.0% |   1 → 0 | `InterpreterRuntime::resolve_from_cache` | `<unknown>`        |
|   removed |    -1 |  11.1% → 0.0% |   1 → 0 | `JVM_FindLoadedClass`                    | `<unknown>`        |
|       new |    +1 |   0.0% → 0.2% |   0 → 1 | `JVM_IsInterface`                        | `<unknown>`        |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
| +48.1% |   +76 | 100.0% | 158 → 234 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `JVM_IHashCode` (`<unknown>`)

| Change | Delta |             % | Samples | Caller     | Location           |
| -----: | ----: | ------------: | ------: | ---------- | ------------------ |
|    new |   +35 | 0.0% → 100.0% |  0 → 35 | `hashCode` | `java.lang.Object` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |  Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | -------: | ----------------- | ---------------------------------------------------------- |
| +36.7% |   +29 | 100.0% | 79 → 108 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -------------: | --------: | --------------------- | ---------------------------------------------------------- |
| +18.6% |   +21 | 100.0% → 97.8% | 113 → 134 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    new |    +3 |    0.0% → 2.2% |     0 → 3 | `[unknown]`           | `<unknown>`                                                |

##### `doubleValue` (`java.lang.Double`)

|  Change | Delta |      % | Samples | Caller     | Location                                                   |
| ------: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------- |
| +440.0% |   +22 | 100.0% |  5 → 27 | `distance` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                  | Location    |
| -----: | ----: | ------------: | --------: | ----------------------- | ----------- |
|  +8.0% |   +16 | 92.6% → 92.7% | 200 → 216 | `Parker::park`          | `<unknown>` |
|  +6.3% |    +1 |   7.4% → 7.3% |   16 → 17 | `PlatformMonitor::wait` | `<unknown>` |

##### `computeIfAbsent` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
| +38.9% |   +14 | 100.0% | 36 → 50 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hashCode` (`java.lang.Object`)

| Change | Delta |             % | Samples | Caller | Location            |
| -----: | ----: | ------------: | ------: | ------ | ------------------- |
|    new |   +14 | 0.0% → 100.0% |  0 → 14 | `hash` | `java.util.HashMap` |

##### `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location                                                   |
| ------: | ----: | ------------: | ------: | -------------------- | ---------------------------------------------------------- |
| +450.0% |    +9 | 40.0% → 61.1% |  2 → 11 | `computeDirectly`    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +200.0% |    +2 | 20.0% → 16.7% |   1 → 3 | `computeDirectly`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +2 |  0.0% → 11.1% |   0 → 2 | `distance`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +1 |   0.0% → 5.6% |   0 → 1 | `forward_copy_longs` | `<unknown>`                                                |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

| Change | Delta |            % | Samples | Caller          | Location           |
| -----: | ----: | -----------: | ------: | --------------- | ------------------ |
|    new |    +7 | 0.0% → 58.3% |   0 → 7 | `JVM_IHashCode` | `<unknown>`        |
|    new |    +5 | 0.0% → 41.7% |   0 → 5 | `hashCode`      | `java.lang.Object` |

##### `__psynch_cvsignal` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller          | Location    |
| ------: | ----: | -----: | ------: | --------------- | ----------- |
| +150.0% |   +12 | 100.0% |  8 → 20 | `Unsafe_Unpark` | `<unknown>` |

##### `add` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller            | Location                                                   |
| ------: | ----: | ------------: | ------: | ----------------- | ---------------------------------------------------------- |
| +160.0% |    +8 | 83.3% → 81.3% |  5 → 13 | `add`             | `java.util.ArrayList`                                      |
| +200.0% |    +2 | 16.7% → 18.8% |   1 → 3 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `stub:pthread_jit_write_protect_np` (`<unknown>`)

| Change | Delta |            % | Samples | Caller          | Location    |
| -----: | ----: | -----------: | ------: | --------------- | ----------- |
|    new |    +8 | 0.0% → 88.9% |   0 → 8 | `JVM_IHashCode` | `<unknown>` |
|    new |    +1 | 0.0% → 11.1% |   0 → 1 | `Unsafe_Park`   | `<unknown>` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | ------: | ----------------- | --------------------------------------------------------- |
| +12.7% |    +8 | 100.0% | 63 → 71 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `hash` (`java.util.HashMap`)

|  Change | Delta |      % | Samples | Caller            | Location            |
| ------: | ----: | -----: | ------: | ----------------- | ------------------- |
| +233.3% |    +7 | 100.0% |  3 → 10 | `computeIfAbsent` | `java.util.HashMap` |

##### `read_stable_mark` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +7 | 0.0% → 100.0% |   0 → 7 | `ObjectSynchronizer::FastHashCode` | `<unknown>` |

##### `JavaFrameAnchor::make_walkable` (`<unknown>`)

| Change | Delta |             % | Samples | Caller          | Location    |
| -----: | ----: | ------------: | ------: | --------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `JVM_IHashCode` | `<unknown>` |

##### `ZMark::follow_object` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                   | Location    |
| ------: | ----: | -------------: | ------: | ------------------------ | ----------- |
| +250.0% |    +5 | 100.0% → 87.5% |   2 → 7 | `ZMark::mark_and_follow` | `<unknown>` |
|     new |    +1 |   0.0% → 12.5% |   0 → 1 | `ZMark::drain`           | `<unknown>` |

##### `checkIndex` (`java.util.Objects`)

|  Change | Delta |      % | Samples | Caller | Location              |
| ------: | ----: | -----: | ------: | ------ | --------------------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `get`  | `java.util.ArrayList` |

##### `__mmap` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZPhysicalMemoryBacking::commit_inner` | `<unknown>` |

##### `bsearch` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `encoding_for_logical_immediate` | `<unknown>` |

##### `Dict::Insert` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Type::hashcons` | `<unknown>` |

##### `HierarchyVisitor<FindMethodsByErasedSig>::run` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                     | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `DefaultMethods::generate_default_methods` | `<unknown>` |

##### `inflate_table` (`<unknown>`)

| Change | Delta |             % | Samples | Caller    | Location    |
| -----: | ----: | ------------: | ------: | --------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `inflate` | `<unknown>` |

##### `void OopOopIterateDispatch<ZBasicOopIterateClosure<void (*)(zpointer volatile*)>>::Table::oop_oop_iterate<ObjArrayKlass, oopDesc*>` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                                                                                                                                                                                                                                                                                                                                                                                           | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `bool BitMap::IterateInvoker<bool>::operator()<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateAddRemsetForFlipPromoted::work()::'lambda'(oopDesc*)>(ZRelocateAddRemsetForFlipPromoted::work()::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateAddRemsetForFlipPromoted::work()::'lambda'(oopDesc*))::'lambda'(unsigned long)>`                                                                | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `write` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location                            |
| -----: | ----: | ------------: | ------: | -------- | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `write0` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `Arena::contains` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Matcher::xform` | `<unknown>` |

##### `BitMap::set_union` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LinearScan::compute_global_live_sets` | `<unknown>` |

##### `Block::code_alignment` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseOutput::fill_buffer` | `<unknown>` |

##### `CodeCache::find_blob` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                 | Location                   |
| -----: | ----: | ------------: | ------: | ---------------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `putReferenceVolatile` | `jdk.internal.misc.Unsafe` |

##### `CollectedHeap::fill_with_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                        | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |             % | Samples | Caller   | Location                                                  |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller           | Location                                                  |
| -----: | ----: | ------------: | ------: | ---------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % | Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
|  +4.8% |    +1 | 100.0% | 21 → 22 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % | Samples | Caller  | Location                                            |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |      % | Samples | Caller      | Location                            |
| ------: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `elementData` (`java.util.ArrayList`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
|  +6.4% |    +3 | 100.0% | 47 → 50 | `get`  | `java.util.ArrayList` |

##### `merge` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller           | Location                                    |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % | Samples | Caller | Location                            |
| -----: | ----: | ------------: | ------: | ------ | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `getRawResult` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |             % | Samples | Caller | Location                            |
| -----: | ----: | ------------: | ------: | ------ | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `park` (`jdk.internal.misc.Unsafe`)

| Change | Delta |            % | Samples | Caller      | Location                                 |
| -----: | ----: | -----------: | ------: | ----------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `park`      | `java.util.concurrent.locks.LockSupport` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % | Samples | Caller | Location                                    |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |      % | Samples | Caller      | Location                            |
| ------: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `<init>` (`java.util.HashMap$EntrySet`)

| Change | Delta |             % | Samples | Caller     | Location            |
| -----: | ----: | ------------: | ------: | ---------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `entrySet` | `java.util.HashMap` |

##### `<init>` (`jdk.internal.org.objectweb.asm.ClassVisitor`)

| Change | Delta |             % | Samples | Caller   | Location                                      |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `jdk.internal.org.objectweb.asm.ClassVisitor` |

##### `LOCNAM` (`java.util.zip.ZipUtils`)

| Change | Delta |             % | Samples | Caller           | Location                                   |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `initDataOffset` | `java.util.zip.ZipFile$ZipFileInputStream` |

##### `accept` (`java.util.stream.Nodes$FixedNodeBuilder`)

| Change | Delta |             % | Samples | Caller   | Location                           |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % | Samples | Caller      | Location                            |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `basicType` (`java.lang.invoke.LambdaForm$BasicType`)

| Change | Delta |             % | Samples | Caller      | Location                                |
| -----: | ----: | ------------: | ------: | ----------- | --------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `basicType` | `java.lang.invoke.LambdaForm$BasicType` |

##### `ZBarrier::mark_from_old_slow_path` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
|  +37.5% |    +3 | 88.9% → 84.6% |  8 → 11 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
| +100.0% |    +1 | 11.1% → 15.4% |   1 → 2 | `ZMark::follow_array_elements_small`      | `<unknown>` |

##### `ZBarrier::relocate_or_remap` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                  | Location                                                   |
| -----: | ----: | -----------: | ------: | --------------------------------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `ZBarrier::remset_barrier_on_oop_field` | `<unknown>`                                                |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `computeDirectly`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ZBarrier::remset_barrier_on_oop_field` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ZRemembered::scan_page` | `<unknown>` |

##### `ZBarrier::mark_from_young_slow_path` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZBarrier::promote_barrier_on_young_oop_field` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                                                                                                            | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `bool BitMap::IterateInvoker<bool>::operator()<void ZLiveMap::iterate<void ZPage::object_iterate<ZFlipAgePagesTask::work()::'lambda'(oopDesc*)>(ZFlipAgePagesTask::work()::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZFlipAgePagesTask::work()::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `ZIsUnloadingBehaviour::has_dead_oop` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                  | Location    |
| -----: | ----: | ------------: | ------: | ----------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `nmethod::is_unloading` | `<unknown>` |

##### `ZLiveMap::ZLiveMap` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZPageAllocator::alloc_page_create` | `<unknown>` |

##### `ZMark::follow_array_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZMark::mark_and_follow` | `<unknown>` |

##### `ZObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZRelocate::relocate_object` | `<unknown>` |

##### `ZObjectAllocator::remaining` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZHeap::unsafe_max_tlab_alloc` | `<unknown>` |

##### `ZPage::mark_object` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|  +75.0% |    +3 | 33.3% → 53.8% |   4 → 7 | `ZBarrier::mark_from_old_slow_path`   | `<unknown>` |
|  -16.7% |    -1 | 50.0% → 38.5% |   6 → 5 | `ZBarrier::mark_from_young_slow_path` | `<unknown>` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `ZMark::follow_array_elements_small`  | `<unknown>` |

##### `ZPage::reset` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZPageAllocator::alloc_page` | `<unknown>` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_old_to_old` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                                                                                                                                                                                                                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*)>(ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ZRelocationSetInstallTask::work` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `IntervalWalker::walk_to` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Matcher::match` | `<unknown>` |

##### `MultiNode::is_CFG` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                 | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseIdealLoop::build_and_optimize`   | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `AdapterHandlerLibrary::get_adapter` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Method::link_method` | `<unknown>` |

##### `BlockBegin::iterate_preorder` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `BlockBegin::iterate_preorder` | `<unknown>` |

##### `CompilationPolicy::method_back_branch_event` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CompilationPolicy::event` | `<unknown>` |

##### `Compile::process_for_unstable_if_traps` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Compile::Optimize` | `<unknown>` |

##### `CompileBroker::compile_queue` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                               | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CompLevel CompilationPolicy::common<CallPredicate>` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `GraphBuilder::method_return` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `LIR_Assembler::emit_profile_type` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LIR_Assembler::emit_code` | `<unknown>` |

##### `LIR_List::load` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LIRGenerator::increment_event_counter_impl` | `<unknown>` |

##### `LIR_OpVisitState::visit` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LinearScan::resolve_exception_handlers` | `<unknown>` |

##### `LShiftLNode::bottom_type` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                  | Location    |
| -----: | ----: | ------------: | ------: | ----------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `AddPNode::bottom_type` | `<unknown>` |

##### `LinearScan::assign_reg_num` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `LinearScanWalker::spill_collect_inactive_any` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LinearScanWalker::alloc_locked_reg` | `<unknown>` |

##### `LinearScanWalker::split_before_usage` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LinearScanWalker::split_and_spill_interval` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Matcher::xform` | `<unknown>` |

##### `MulNode::AndIL_shift_and_mask_is_always_zero` (`<unknown>`)

| Change | Delta |             % | Samples | Caller            | Location    |
| -----: | ----: | ------------: | ------: | ----------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `AndLNode::Value` | `<unknown>` |

##### `MultiNode::hash` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Node::remove_dead_region` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location                                                   |
| ------: | ----: | ------------: | ------: | --------------------- | ---------------------------------------------------------- |
|  -47.1% |   -32 | 63.0% → 51.4% | 68 → 36 | `merge`               | `java.util.HashMap`                                        |
|   -8.6% |    -3 | 32.4% → 45.7% | 35 → 32 | `copyOf`              | `java.util.Arrays`                                         |
| removed |    -2 |   1.9% → 0.0% |   2 → 0 | `grow`                | `java.util.ArrayList`                                      |
|  -33.3% |    -1 |   2.8% → 2.9% |   3 → 2 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ZUtils::fill` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -40.0% |   -30 | 100.0% | 75 → 45 | `ZObjArrayAllocator::initialize` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------------- | ----------- |
| -17.7% |   -29 | 79.2% → 71.1% | 164 → 135 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| +23.3% |   +10 | 20.8% → 27.9% |   43 → 53 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `forward_copy_longs`                    | `<unknown>` |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `jbyte_disjoint_arraycopy`              | `<unknown>` |

##### `grow` (`java.util.ArrayList`)

|  Change | Delta |            % | Samples | Caller | Location              |
| ------: | ----: | -----------: | ------: | ------ | --------------------- |
| removed |    -8 | 66.7% → 0.0% |   8 → 0 | `add`  | `java.util.ArrayList` |
| removed |    -4 | 33.3% → 0.0% |   4 → 0 | `grow` | `java.util.ArrayList` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -52.6% |   -10 | 100.0% |  19 → 9 | `MemAllocator::allocate` | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
|  -75.0% |    -3 | 40.0% → 33.3% |   4 → 1 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `Compile::Compile`                        | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `Parse::do_one_bytecode`                  | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `PhaseCCP::do_transform`                  | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `PhaseCFG::build_cfg`                     | `<unknown>` |

##### `ZMark::mark_and_follow` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller               | Location    |
| ------: | ----: | -------------: | ------: | -------------------- | ----------- |
|  -45.5% |    -5 | 91.7% → 100.0% |  11 → 6 | `ZMark::drain`       | `<unknown>` |
| removed |    -1 |    8.3% → 0.0% |   1 → 0 | `ZMark::follow_work` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -38.5% |    -5 | 100.0% |  13 → 8 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `ZRelocate::relocate_object` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                                                                                       | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -66.7% |    -2 | 60.0% → 100.0% |   3 → 1 | `ZBarrier::remset_barrier_on_oop_field`                                                                                                      | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `ZUncoloredRoot::process`                                                                                                                    | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)0>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### `__bzero` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                   | Location    |
| -----: | ----: | -------------: | ------: | ------------------------ | ----------- |
| -41.7% |    -5 | 100.0% → 87.5% |  12 → 7 | `MemAllocator::allocate` | `<unknown>` |
|    new |    +1 |   0.0% → 12.5% |   0 → 1 | `WorkerThread::run`      | `<unknown>` |

##### `get` (`java.util.ArrayList`)

|  Change | Delta |              % | Samples | Caller                | Location                                                   |
| ------: | ----: | -------------: | ------: | --------------------- | ---------------------------------------------------------- |
|  -75.0% |    -3 | 80.0% → 100.0% |   4 → 1 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `inflate_fast` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `NativeNMethodBarrier::NativeNMethodBarrier` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `BarrierSetNMethod::guard_value` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
| removed |    -2 |  50.0% → 0.0% |   2 → 0 | `MemAllocator::allocate`                  | `<unknown>` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `GraphBuilder::push_scope`                | `<unknown>` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `MethodCounters::allocate_with_exception` | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `MethodData::allocate`                    | `<unknown>` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller  | Location                                                                              |
| ------: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000e801186b38` |

##### `mach_msg2_trap` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
| -80.0% |    -4 | 41.7% → 11.1% |   5 → 1 | `semaphore_destroy` | `<unknown>` |
| +25.0% |    +1 | 33.3% → 55.6% |   4 → 5 | `semaphore_create`  | `<unknown>` |

##### `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                                                                                                                                                                                                                                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| -50.0% |    -3 | 100.0% |   6 → 3 | `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::get_early_ctrl` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseIdealLoop::build_loop_early` | `<unknown>` |

##### `PhaseOutput::shorten_branches` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseOutput::Output` | `<unknown>` |

##### `bool BitMap::IterateInvoker<bool>::operator()<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*)>(ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                                                                                                                                                                  | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*)>(ZRelocationSetInstallTask::install(ZForwarding*, unsigned long)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `pread` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `JIMAGE_GetResource` | `<unknown>` |

##### `pthread_mutex_lock` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                       | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Parker::unpark`                             | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ZStoreBarrierBuffer::install_base_pointers` | `<unknown>` |

##### `BitMap::set_union_with_result` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MethodLiveness::BasicBlock::propagate` | `<unknown>` |

##### `ClassLoaderData::oops_do` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `ZMark::follow_object`                                                                                                                       | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `void InstanceMirrorKlass::oop_oop_iterate<oopDesc*, ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>`                         | `<unknown>` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### `ClassVerifier::verify_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassVerifier::verify_class` | `<unknown>` |

##### `ComputeLinearScanOrder::count_edges` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ComputeLinearScanOrder::count_edges` | `<unknown>` |

##### `Constant::as_Constant` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScan::compute_debug_info_for_scope` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseOutput::Process_OopMap_Node` | `<unknown>` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`)

|  Change | Delta |             % | Samples | Caller    | Location            |
| ------: | ----: | ------------: | ------: | --------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `forEach` | `java.util.HashMap` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller      | Location    |
| -----: | ----: | -----: | ------: | ----------- | ----------- |
| -25.0% |    -1 | 100.0% |   4 → 3 | `[unknown]` | `<unknown>` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |             % | Samples | Caller   | Location                                                               |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188` |

##### `<init>` (`java.lang.Double`)

|  Change | Delta |             % | Samples | Caller    | Location           |
| ------: | ----: | ------------: | ------: | --------- | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `valueOf` | `java.lang.Double` |

##### `<init>` (`java.util.stream.AbstractPipeline`)

|  Change | Delta |             % | Samples | Caller   | Location                             |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `java.util.stream.ReferencePipeline` |

##### `accept` (`java.util.stream.IntPipeline$1$1`)

|  Change | Delta |             % | Samples | Caller             | Location                                       |
| ------: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `forEachRemaining` | `java.util.stream.Streams$RangeIntSpliterator` |

##### `addAll` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller           | Location                                    |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `begin` (`java.util.stream.Nodes$FixedNodeBuilder`)

|  Change | Delta |            % | Samples | Caller  | Location                              |
| ------: | ----: | -----------: | ------: | ------- | ------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `begin` | `java.util.stream.Sink$ChainedDouble` |

##### `charAt` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller             | Location                                 |
| ------: | ----: | ------------: | ------: | ------------------ | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `unmaskedHashCode` | `jdk.internal.jimage.ImageStringsReader` |

##### `equals` (`java.lang.invoke.MethodType`)

|  Change | Delta |             % | Samples | Caller   | Location            |
| ------: | ----: | ------------: | ------: | -------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `equals` | `java.util.Objects` |

##### `equals` (`jdk.internal.util.StrongReferenceKey`)

|  Change | Delta |             % | Samples | Caller | Location                                 |
| ------: | ----: | ------------: | ------: | ------ | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get`  | `java.util.concurrent.ConcurrentHashMap` |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller  | Location                                    |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `getAndClearSlot` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |             % | Samples | Caller             | Location                                      |
| ------: | ----: | ------------: | ------: | ------------------ | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `getAndSetAccess` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |             % | Samples | Caller | Location                                      |
| ------: | ----: | ------------: | ------: | ------ | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `push` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `getExactSizeIfKnown` (`java.util.Spliterator`)

|  Change | Delta |             % | Samples | Caller     | Location                            |
| ------: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `copyInto` | `java.util.stream.AbstractPipeline` |

##### `getProtectionDomain` (`java.security.SecureClassLoader`)

|  Change | Delta |             % | Samples | Caller        | Location                          |
| ------: | ----: | ------------: | ------: | ------------- | --------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `defineClass` | `java.security.SecureClassLoader` |

##### `hashCode` (`java.security.SecureClassLoader$CodeSourceKey`)

|  Change | Delta |             % | Samples | Caller            | Location                                 |
| ------: | ----: | ------------: | ------: | ----------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `computeIfAbsent` | `java.util.concurrent.ConcurrentHashMap` |

##### `newNode` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller   | Location            |
| ------: | ----: | ------------: | ------: | -------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `putVal` | `java.util.HashMap` |

##### `put` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|  Change | Delta |             % | Samples | Caller                     | Location                                     |
| ------: | ----: | ------------: | ------: | -------------------------- | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `addConstantUtf8Reference` | `jdk.internal.org.objectweb.asm.SymbolTable` |

##### `putVal` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller          | Location            |
| ------: | ----: | ------------: | ------: | --------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `putMapEntries` | `java.util.HashMap` |

##### `resize` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller            | Location            |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `putVal`          | `java.util.HashMap` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `computeIfAbsent` | `java.util.HashMap` |

##### `ZBarrier::mark_barrier_on_old_oop_field` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZMark::follow_array_elements_small` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                       | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `ZMark::drain`               | `<unknown>` |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `ZMark::follow_array_object` | `<unknown>` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                                                                                                                                                                                                                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                 | Location    |
| -----: | ----: | ------------: | ------: | ---------------------- | ----------- |
| -50.0% |    -2 | 80.0% → 66.7% |   4 → 2 | `ZMark::follow_object` | `<unknown>` |

##### `ZBarrier::mark_young_slow_path` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ZRemembered::scan_page` | `<unknown>` |

##### `ZMark::drain` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `ZMark::follow_work` | `<unknown>` |

##### `ZObjArrayAllocator::initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MemAllocator::allocate` | `<unknown>` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_promoted_filter_and_remap_per_field` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                    | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------- | ----------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object` | `<unknown>` |

##### `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                                      | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------------- | ----------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `void ZForwarding::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>` | `<unknown>` |

##### `CallStaticJavaNode::Opcode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIterGVN::PhaseIterGVN` | `<unknown>` |

##### `Compile::final_graph_reshaping_walk` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compile::final_graph_reshaping` | `<unknown>` |

##### `ConNode::Opcode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::match` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                  | Location    |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIFG::remove_node` | `<unknown>` |

##### `LIRGenerator::LIRGenerator` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                  | Location    |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compilation::emit_lir` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `LinearScan::init_compute_oop_maps` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `MacroAssembler::target_addr_for_insn_or_null` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ICStub::finalize` | `<unknown>` |

##### `MergeMemNode::Ideal` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseGVN::transform_no_reclaim` | `<unknown>` |

##### `Node::is_top` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `IdealLoopTree::is_invariant` | `<unknown>` |

##### `Node::out_grow` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::xform` | `<unknown>` |

##### `Node::set_req_X` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Node::replace_edge` | `<unknown>` |

##### `Node::unique_ctrl_out_or_null` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `Node_Backward_Iterator::next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCFG::schedule_late` | `<unknown>` |

##### `PhaseCFG::insert_anti_dependences` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCFG::schedule_late` | `<unknown>` |

##### `PhaseCFG::schedule_early` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseChaitin::build_ifg_virtual` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|    Change | Delta |             % |       Samples | Function                       | Location                                                   |
| --------: | ----: | ------------: | ------------: | ------------------------------ | ---------------------------------------------------------- |
|    +57.3% |  +607 | 70.3% → 79.5% | 1,059 → 1,666 | `awaitDone`                    | `java.util.concurrent.ForkJoinTask`                        |
|    +57.3% |  +607 | 70.3% → 79.5% | 1,059 → 1,666 | `join`                         | `java.util.concurrent.ForkJoinTask`                        |
|    +61.4% |  +604 | 65.3% → 75.8% |   984 → 1,588 | `tryRemoveAndExec`             | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
|    +45.7% |  +582 | 84.5% → 88.5% | 1,274 → 1,856 | `run`                          | `java.util.concurrent.ForkJoinWorkerThread`                |
|    +45.6% |  +581 | 84.5% → 88.5% | 1,274 → 1,855 | `runWorker`                    | `java.util.concurrent.ForkJoinPool`                        |
|    +45.7% |  +557 | 80.8% → 84.7% | 1,218 → 1,775 | `scan`                         | `java.util.concurrent.ForkJoinPool`                        |
|    +45.4% |  +553 | 80.8% → 84.4% | 1,217 → 1,770 | `topLevelExec`                 | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
|    +45.4% |  +552 | 80.8% → 84.4% | 1,217 → 1,769 | `doExec`                       | `java.util.concurrent.ForkJoinTask`                        |
|    +45.5% |  +551 | 80.3% → 84.0% | 1,210 → 1,761 | `compute`                      | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|   +141.3% |  +551 | 25.9% → 44.9% |     390 → 941 | `computeDirectly`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    +45.5% |  +551 | 80.3% → 84.0% | 1,210 → 1,761 | `exec`                         | `java.util.concurrent.RecursiveTask`                       |
|  +1129.5% |  +497 |  2.9% → 25.8% |      44 → 541 | `computeIfAbsent`              | `java.util.HashMap`                                        |
|  +9700.0% |  +485 |  0.3% → 23.4% |       5 → 490 | `hash`                         | `java.util.HashMap`                                        |
|   +296.3% |  +483 | 10.8% → 30.8% |     163 → 646 | `collectClusters`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +23900.0% |  +478 |  0.1% → 22.9% |       2 → 480 | `hashCode`                     | `java.lang.Object`                                         |
| +22750.0% |  +455 |  0.1% → 21.8% |       2 → 457 | `JVM_IHashCode`                | `<unknown>`                                                |
|  +4366.7% |  +393 |  0.6% → 19.2% |       9 → 402 | `pthread_jit_write_protect_np` | `<unknown>`                                                |
|    +59.9% |  +167 | 18.5% → 21.3% |     279 → 446 | `helpJoin`                     | `java.util.concurrent.ForkJoinPool`                        |
|    +39.4% |   +99 |         16.7% |     251 → 350 | `computeDirectly`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|    +37.3% |   +91 | 16.2% → 16.0% |     244 → 335 | `vectorSum`                    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

##### Native

|    Change | Delta |             % |   Samples | Function                                      | Location    |
| --------: | ----: | ------------: | --------: | --------------------------------------------- | ----------- |
| +22750.0% |  +455 |  0.1% → 21.8% |   2 → 457 | `JVM_IHashCode`                               | `<unknown>` |
|  +4366.7% |  +393 |  0.6% → 19.2% |   9 → 402 | `pthread_jit_write_protect_np`                | `<unknown>` |
|       new |   +19 |   0.0% → 0.9% |    0 → 19 | `ObjectSynchronizer::FastHashCode`            | `<unknown>` |
|     +7.9% |   +17 | 14.3% → 11.1% | 216 → 233 | `__psynch_cvwait`                             | `<unknown>` |
|     +7.9% |   +16 | 13.5% → 10.4% | 203 → 219 | `Unsafe_Park`                                 | `<unknown>` |
|     +6.9% |   +14 | 13.4% → 10.3% | 202 → 216 | `Parker::park`                                | `<unknown>` |
|   +150.0% |   +12 |   0.5% → 1.0% |    8 → 20 | `__psynch_cvsignal`                           | `<unknown>` |
|   +100.0% |   +10 |   0.7% → 1.0% |   10 → 20 | `Unsafe_Unpark`                               | `<unknown>` |
|    +22.7% |   +10 |   2.9% → 2.6% |   44 → 54 | `arrayof_oop_disjoint_arraycopy`              | `<unknown>` |
|       new |    +9 |   0.0% → 0.4% |     0 → 9 | `stub:pthread_jit_write_protect_np`           | `<unknown>` |
|       new |    +7 |   0.0% → 0.3% |     0 → 7 | `read_stable_mark`                            | `<unknown>` |
|       new |    +6 |   0.0% → 0.3% |     0 → 6 | `JavaFrameAnchor::make_walkable`              | `<unknown>` |
|    +25.0% |    +4 |   1.1% → 1.0% |   16 → 20 | `Compiler::compile_method`                    | `<unknown>` |
|   +133.3% |    +4 |   0.2% → 0.3% |     3 → 7 | `Parse::do_call`                              | `<unknown>` |
|   +400.0% |    +4 |   0.1% → 0.2% |     1 → 5 | `PredictedCallGenerator::generate`            | `<unknown>` |
|    +27.3% |    +3 |          0.7% |   11 → 14 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |
|    +60.0% |    +3 |   0.3% → 0.4% |     5 → 8 | `Parse::Parse`                                | `<unknown>` |
|    +60.0% |    +3 |   0.3% → 0.4% |     5 → 8 | `Parse::do_all_blocks`                        | `<unknown>` |
|    +60.0% |    +3 |   0.3% → 0.4% |     5 → 8 | `Parse::do_one_block`                         | `<unknown>` |
|    +60.0% |    +3 |   0.3% → 0.4% |     5 → 8 | `ParseGenerator::generate`                    | `<unknown>` |

##### Ours

|  Change | Delta |             % |       Samples | Function                    | Location                                                                                      |
| ------: | ----: | ------------: | ------------: | --------------------------- | --------------------------------------------------------------------------------------------- |
|  +45.5% |  +551 | 80.3% → 84.0% | 1,210 → 1,761 | `compute`                   | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                                        |
| +141.3% |  +551 | 25.9% → 44.9% |     390 → 941 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                    |
| +296.3% |  +483 | 10.8% → 30.8% |     163 → 646 | `collectClusters`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                    |
|  +39.4% |   +99 |         16.7% |     251 → 350 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|  +37.3% |   +91 | 16.2% → 16.0% |     244 → 335 | `vectorSum`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|  +48.1% |   +76 | 10.5% → 11.2% |     158 → 234 | `accumulate`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|  +28.4% |   +64 | 14.9% → 13.8% |     225 → 289 | `findNearestCentroid`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                    |
|  +41.5% |   +49 |   7.8% → 8.0% |     118 → 167 | `distance`                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                    |
|  +38.7% |   +48 |          8.2% |     124 → 172 | `average`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|  +34.4% |   +44 |   8.5% → 8.2% |     128 → 172 | `computeClusterAverages`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|  +33.3% |   +43 |   8.6% → 8.2% |     129 → 172 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|  +22.3% |   +40 | 11.9% → 10.4% |     179 → 219 | `call`                      | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8`                        |
|  +22.3% |   +40 | 11.9% → 10.4% |     179 → 219 | `lambda$run$0`              | `org.renaissance.jdk.concurrent.JavaKMeans`                                                   |
|  +77.8% |    +7 |   0.6% → 0.8% |        9 → 16 | `setUpBeforeAll`            | `org.renaissance.jdk.concurrent.FjKmeans`                                                     |
|     new |    +6 |   0.0% → 0.3% |         0 → 6 | `apply`                     | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x00000080011239e8` |
|     new |    +6 |   0.0% → 0.3% |         0 → 6 | `lambda$toCsvRows$2`        | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`                            |
|     new |    +6 |   0.0% → 0.3% |         0 → 6 | `toCsvRows`                 | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`                            |
|     new |    +5 |   0.0% → 0.2% |         0 → 5 | `rowToArray$1`              | `org.renaissance.jdk.concurrent.FjKmeans`                                                     |
|     new |    +5 |   0.0% → 0.2% |         0 → 5 | `setUpBeforeAll$$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans`                                                     |
| +200.0% |    +4 |   0.1% → 0.3% |         2 → 6 | `apply`                     | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda`                                             |

##### Standard library

|    Change | Delta |             % |       Samples | Function           | Location                                            |
| --------: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------------- |
|    +57.3% |  +607 | 70.3% → 79.5% | 1,059 → 1,666 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
|    +57.3% |  +607 | 70.3% → 79.5% | 1,059 → 1,666 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
|    +61.4% |  +604 | 65.3% → 75.8% |   984 → 1,588 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
|    +45.7% |  +582 | 84.5% → 88.5% | 1,274 → 1,856 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
|    +45.6% |  +581 | 84.5% → 88.5% | 1,274 → 1,855 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
|    +45.7% |  +557 | 80.8% → 84.7% | 1,218 → 1,775 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
|    +45.4% |  +553 | 80.8% → 84.4% | 1,217 → 1,770 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
|    +45.4% |  +552 | 80.8% → 84.4% | 1,217 → 1,769 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
|    +45.5% |  +551 | 80.3% → 84.0% | 1,210 → 1,761 | `exec`             | `java.util.concurrent.RecursiveTask`                |
|  +1129.5% |  +497 |  2.9% → 25.8% |      44 → 541 | `computeIfAbsent`  | `java.util.HashMap`                                 |
|  +9700.0% |  +485 |  0.3% → 23.4% |       5 → 490 | `hash`             | `java.util.HashMap`                                 |
| +23900.0% |  +478 |  0.1% → 22.9% |       2 → 480 | `hashCode`         | `java.lang.Object`                                  |
|    +59.9% |  +167 | 18.5% → 21.3% |     279 → 446 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
|    +30.0% |   +80 | 17.7% → 16.6% |     267 → 347 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
|    +22.3% |   +40 | 11.9% → 10.4% |     179 → 219 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|    +39.3% |   +22 |          3.7% |       56 → 78 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                 |
|   +440.0% |   +22 |   0.3% → 1.3% |        5 → 27 | `doubleValue`      | `java.lang.Double`                                  |
|    +10.2% |   +20 | 13.1% → 10.4% |     197 → 217 | `park`             | `java.util.concurrent.locks.LockSupport`            |
|     +8.9% |   +18 | 13.5% → 10.5% |     203 → 221 | `park`             | `jdk.internal.misc.Unsafe`                          |
|    +90.9% |   +10 |   0.7% → 1.0% |       11 → 21 | `unpark`           | `java.util.concurrent.locks.LockSupport`            |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------- | ----------- |
| +200.0% |   +14 |  0.5% → 1.0% |  7 → 21 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |
|  +42.9% |    +6 |  0.9% → 1.0% | 14 → 20 | `ZBarrier::mark_from_old_slow_path`                       | `<unknown>` |
|  +75.0% |    +3 |         0.3% |   4 → 7 | `ZPageAllocator::alloc_page_finalize`                     | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `ZPhysicalMemoryBacking::commit`                          | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `ZPhysicalMemoryBacking::commit_inner`                    | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `ZPhysicalMemoryManager::commit`                          | `<unknown>` |
| +100.0% |    +2 |  0.1% → 0.2% |   2 → 4 | `ZBarrier::relocate_or_remap`                             | `<unknown>` |
|  +20.0% |    +2 |  0.7% → 0.6% | 10 → 12 | `ZCollectedHeap::allocate_new_tlab`                       | `<unknown>` |
|  +22.2% |    +2 |  0.6% → 0.5% |  9 → 11 | `ZMark::follow_object`                                    | `<unknown>` |
|  +14.3% |    +2 |  0.9% → 0.8% | 14 → 16 | `ZObjectAllocator::alloc_object_in_shared_page`           | `<unknown>` |
|  +16.7% |    +1 |  0.4% → 0.3% |   6 → 7 | `ZBarrier::mark_from_young_slow_path`                     | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZBarrier::promote_barrier_on_young_oop_field`            | `<unknown>` |
|  +33.3% |    +1 |         0.2% |   3 → 4 | `ZBarrier::remset_barrier_on_oop_field`                   | `<unknown>` |
| +100.0% |    +1 |         0.1% |   1 → 2 | `ZDriverMajor::collect_young`                             | `<unknown>` |
| +100.0% |    +1 |         0.1% |   1 → 2 | `ZDriverMajor::gc`                                        | `<unknown>` |
| +100.0% |    +1 |         0.1% |   1 → 2 | `ZDriverMajor::run_thread`                                | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ZFlipAgePagesTask::work`                                 | `<unknown>` |
| +100.0% |    +1 |         0.1% |   1 → 2 | `ZGenerationYoung::collect`                               | `<unknown>` |
| +100.0% |    +1 |         0.1% |   1 → 2 | `ZGenerationYoung::concurrent_mark`                       | `<unknown>` |
|   +7.1% |    +1 |  0.9% → 0.7% | 14 → 15 | `ZHeap::alloc_page`                                       | `<unknown>` |

##### Compiler

|  Change | Delta |           % | Samples | Function                             | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------ | ----------- |
| +100.0% |    +5 | 0.3% → 0.5% |  5 → 10 | `Compilation::emit_lir`              | `<unknown>` |
|     new |    +5 | 0.0% → 0.2% |   0 → 5 | `IntervalWalker::walk_to`            | `<unknown>` |
|     new |    +5 | 0.0% → 0.2% |   0 → 5 | `LinearScan::allocate_registers`     | `<unknown>` |
| +166.7% |    +5 | 0.2% → 0.4% |   3 → 8 | `LinearScan::do_linear_scan`         | `<unknown>` |
|  +25.0% |    +4 | 1.1% → 1.0% | 16 → 20 | `Compilation::Compilation`           | `<unknown>` |
|  +26.7% |    +4 | 1.0% → 0.9% | 15 → 19 | `Compilation::compile_java_method`   | `<unknown>` |
|  +25.0% |    +4 | 1.1% → 1.0% | 16 → 20 | `Compilation::compile_method`        | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.3% |   3 → 7 | `Matcher::match`                     | `<unknown>` |
| +200.0% |    +4 | 0.1% → 0.3% |   2 → 6 | `Matcher::xform`                     | `<unknown>` |
|     new |    +3 | 0.0% → 0.1% |   0 → 3 | `Compilation::emit_code_body`        | `<unknown>` |
|     new |    +3 | 0.0% → 0.1% |   0 → 3 | `LIR_Assembler::emit_code`           | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.2% |   1 → 4 | `PhaseIterGVN::optimize`             | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.2% |   1 → 4 | `PhaseIterGVN::transform_old`        | `<unknown>` |
|     new |    +3 | 0.0% → 0.1% |   0 → 3 | `TypePtr::xmeet`                     | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `Compile::call_generator`            | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `LIRGenerator::block_do`             | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `LIR_Assembler::emit_lir_list`       | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `LinearScanWalker::activate_current` | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `Matcher::Label_Root`                | `<unknown>` |
| +200.0% |    +2 |        0.1% |   1 → 3 | `Matcher::match_tree`                | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   Samples | Function                           | Location                                                               |
| -----: | ----: | ------------: | --------: | ---------------------------------- | ---------------------------------------------------------------------- |
| -24.0% |   -97 | 26.9% → 14.7% | 405 → 308 | `combineResults`                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -24.0% |   -97 | 26.9% → 14.7% | 405 → 308 | `merge`                            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -23.3% |   -93 | 26.5% → 14.6% | 400 → 307 | `forEach`                          | `java.util.HashMap`                                                    |
| -23.1% |   -92 | 26.4% → 14.6% | 398 → 306 | `accept`                           | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188` |
| -22.9% |   -91 | 26.3% → 14.6% | 397 → 306 | `lambda$merge$7`                   | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -22.5% |   -89 | 26.2% → 14.6% | 395 → 306 | `merge`                            | `java.util.HashMap`                                                    |
| -24.5% |   -84 | 22.8% → 12.4% | 343 → 259 | `copyOf`                           | `java.util.Arrays`                                                     |
| -17.9% |   -60 | 22.2% → 13.1% | 335 → 275 | `apply`                            | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`                    |
| -18.1% |   -59 | 21.6% → 12.7% | 326 → 267 | `lambda$merge$6`                   | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -28.9% |   -58 |  13.3% → 6.8% | 201 → 143 | `toArray`                          | `java.util.ArrayList`                                                  |
| -38.8% |   -50 |   8.6% → 3.8% |  129 → 79 | `_new_array_Java`                  | `<unknown>`                                                            |
| -38.6% |   -49 |   8.4% → 3.7% |  127 → 78 | `OptoRuntime::new_array_C`         | `<unknown>`                                                            |
| -37.6% |   -47 |   8.3% → 3.7% |  125 → 78 | `InstanceKlass::allocate_objArray` | `<unknown>`                                                            |
| -37.6% |   -47 |   8.3% → 3.7% |  125 → 78 | `MemAllocator::allocate`           | `<unknown>`                                                            |
| -37.6% |   -47 |   8.3% → 3.7% |  125 → 78 | `ZCollectedHeap::array_allocate`   | `<unknown>`                                                            |
| -37.0% |   -40 |   7.2% → 3.2% |  108 → 68 | `<init>`                           | `java.util.ArrayList`                                                  |
| -25.3% |   -40 |  10.5% → 5.6% | 158 → 118 | `grow`                             | `java.util.ArrayList`                                                  |
| -35.2% |   -38 |   7.2% → 3.3% |  108 → 70 | `zero_blocks`                      | `<unknown>`                                                            |
| -41.6% |   -32 |   5.1% → 2.1% |   77 → 45 | `ZObjArrayAllocator::initialize`   | `<unknown>`                                                            |
| -40.0% |   -30 |   5.0% → 2.1% |   75 → 45 | `ZUtils::fill`                     | `<unknown>`                                                            |

##### Native

| Change | Delta |            % |   Samples | Function                                    | Location    |
| -----: | ----: | -----------: | --------: | ------------------------------------------- | ----------- |
| -38.8% |   -50 |  8.6% → 3.8% |  129 → 79 | `_new_array_Java`                           | `<unknown>` |
| -38.6% |   -49 |  8.4% → 3.7% |  127 → 78 | `OptoRuntime::new_array_C`                  | `<unknown>` |
| -37.6% |   -47 |  8.3% → 3.7% |  125 → 78 | `InstanceKlass::allocate_objArray`          | `<unknown>` |
| -37.6% |   -47 |  8.3% → 3.7% |  125 → 78 | `MemAllocator::allocate`                    | `<unknown>` |
| -40.0% |   -30 |  5.0% → 2.1% |   75 → 45 | `ZUtils::fill`                              | `<unknown>` |
| -17.8% |   -30 | 11.2% → 6.6% | 169 → 139 | `arrayof_oop_disjoint_arraycopy_uninit`     | `<unknown>` |
|  -8.2% |   -17 | 13.8% → 9.1% | 208 → 191 | `forward_copy_longs`                        | `<unknown>` |
|  -8.6% |   -15 | 11.6% → 7.6% | 175 → 160 | `_pthread_start`                            | `<unknown>` |
|  -8.6% |   -15 | 11.6% → 7.6% | 175 → 160 | `thread_start`                              | `<unknown>` |
|  -8.0% |   -14 | 11.5% → 7.6% | 174 → 160 | `Thread::call_run`                          | `<unknown>` |
|  -8.0% |   -14 | 11.5% → 7.6% | 174 → 160 | `thread_native_entry`                       | `<unknown>` |
| -13.8% |   -13 |  6.2% → 3.9% |   94 → 81 | `WorkerThread::run`                         | `<unknown>` |
| -52.6% |   -10 |  1.3% → 0.4% |    19 → 9 | `ObjArrayAllocator::initialize`             | `<unknown>` |
| -70.0% |    -7 |  0.7% → 0.1% |    10 → 3 | `_tlv_get_addr`                             | `<unknown>` |
| -85.7% |    -6 | 0.5% → <0.1% |     7 → 1 | `StackWatermarkFramesIterator::process_one` | `<unknown>` |
| -83.3% |    -5 | 0.4% → <0.1% |     6 → 1 | `OSXSemaphore::~OSXSemaphore`               | `<unknown>` |
| -38.5% |    -5 |  0.9% → 0.4% |    13 → 8 | `__psynch_mutexwait`                        | `<unknown>` |
| -38.5% |    -5 |  0.9% → 0.4% |    13 → 8 | `_pthread_mutex_firstfit_lock_slow`         | `<unknown>` |
| -83.3% |    -5 | 0.4% → <0.1% |     6 → 1 | `semaphore_destroy`                         | `<unknown>` |
| -80.0% |    -4 | 0.3% → <0.1% |     5 → 1 | `SafepointBlob`                             | `<unknown>` |

##### Ours

|  Change | Delta |             % |   Samples | Function                     | Location                                                                              |
| ------: | ----: | ------------: | --------: | ---------------------------- | ------------------------------------------------------------------------------------- |
|  -24.0% |   -97 | 26.9% → 14.7% | 405 → 308 | `combineResults`             | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                            |
|  -24.0% |   -97 | 26.9% → 14.7% | 405 → 308 | `merge`                      | `org.renaissance.jdk.concurrent.JavaKMeans`                                           |
|  -23.1% |   -92 | 26.4% → 14.6% | 398 → 306 | `accept`                     | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`                |
|  -22.9% |   -91 | 26.3% → 14.6% | 397 → 306 | `lambda$merge$7`             | `org.renaissance.jdk.concurrent.JavaKMeans`                                           |
|  -17.9% |   -60 | 22.2% → 13.1% | 335 → 275 | `apply`                      | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`                                   |
|  -18.1% |   -59 | 21.6% → 12.7% | 326 → 267 | `lambda$merge$6`             | `org.renaissance.jdk.concurrent.JavaKMeans`                                           |
|  -85.7% |    -6 |  0.5% → <0.1% |     7 → 1 | `run`                        | `org.renaissance.jdk.concurrent.FjKmeans`                                             |
|  -71.4% |    -5 |   0.5% → 0.1% |     7 → 2 | `executeOperation`           | `org.renaissance.harness.ExecutionDriver`                                             |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `apply`                      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000e801186b38` |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `boxed`                      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `lambda$collectClusters$0`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                            |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `$anonfun$1`                 | `org.renaissance.jdk.concurrent.FjKmeans`                                             |
|  -66.7% |    -2 |  0.2% → <0.1% |     3 → 1 | `parse`                      | `org.renaissance.harness.ConfigParser`                                                |
|  -50.0% |    -1 |  0.1% → <0.1% |     2 → 1 | `$anonfun$adapted$1`         | `org.renaissance.jdk.concurrent.FjKmeans`                                             |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `<init>`                     | `org.renaissance.harness.Config`                                                      |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `combineResults`             | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `create`                     | `org.renaissance.core.BenchmarkSuite`                                                 |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `createBenchmarkDescriptors` | `org.renaissance.core.BenchmarkSuite`                                                 |
|  -50.0% |    -1 |  0.1% → <0.1% |     2 → 1 | `createScratchRoot`          | `org.renaissance.core.Launcher`                                                       |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `createSubtask`              | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                |

##### Standard library

|  Change | Delta |             % |   Samples | Function                   | Location                                          |
| ------: | ----: | ------------: | --------: | -------------------------- | ------------------------------------------------- |
|  -23.3% |   -93 | 26.5% → 14.6% | 400 → 307 | `forEach`                  | `java.util.HashMap`                               |
|  -22.5% |   -89 | 26.2% → 14.6% | 395 → 306 | `merge`                    | `java.util.HashMap`                               |
|  -24.5% |   -84 | 22.8% → 12.4% | 343 → 259 | `copyOf`                   | `java.util.Arrays`                                |
|  -28.9% |   -58 |  13.3% → 6.8% | 201 → 143 | `toArray`                  | `java.util.ArrayList`                             |
|  -37.0% |   -40 |   7.2% → 3.2% |  108 → 68 | `<init>`                   | `java.util.ArrayList`                             |
|  -25.3% |   -40 |  10.5% → 5.6% | 158 → 118 | `grow`                     | `java.util.ArrayList`                             |
|   -9.2% |   -20 |  14.5% → 9.4% | 218 → 198 | `addAll`                   | `java.util.ArrayList`                             |
|  -20.5% |   -17 |   5.5% → 3.1% |   83 → 66 | `add`                      | `java.util.ArrayList`                             |
|  -35.7% |    -5 |   0.9% → 0.4% |    14 → 9 | `defineClass`              | `java.security.SecureClassLoader`                 |
|  -80.0% |    -4 |  0.3% → <0.1% |     5 → 1 | `loadClass`                | `jdk.internal.loader.BuiltinClassLoader`          |
|  -80.0% |    -4 |  0.3% → <0.1% |     5 → 1 | `loadClass`                | `jdk.internal.loader.ClassLoaders$AppClassLoader` |
|  -80.0% |    -4 |  0.3% → <0.1% |     5 → 1 | `loadClassOrNull`          | `jdk.internal.loader.BuiltinClassLoader`          |
| removed |    -4 |   0.3% → 0.0% |     4 → 0 | `putVal`                   | `java.util.HashMap`                               |
|  -57.1% |    -4 |   0.5% → 0.1% |     7 → 3 | `read`                     | `java.io.FilterInputStream`                       |
|  -75.0% |    -3 |  0.3% → <0.1% |     4 → 1 | `<init>`                   | `java.util.HashMap`                               |
|  -25.0% |    -3 |   0.8% → 0.4% |    12 → 9 | `defineClass`              | `java.lang.ClassLoader`                           |
|  -25.0% |    -3 |   0.8% → 0.4% |    12 → 9 | `defineClass1`             | `java.lang.ClassLoader`                           |
|  -30.0% |    -3 |   0.7% → 0.3% |    10 → 7 | `evaluateToArrayNode`      | `java.util.stream.AbstractPipeline`               |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `findBootstrapClass`       | `java.lang.ClassLoader`                           |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `findBootstrapClassOrNull` | `java.lang.ClassLoader`                           |

##### JIT

| Change | Delta |           % |  Samples | Function      | Location    |
| -----: | ----: | ----------: | -------: | ------------- | ----------- |
| -35.2% |   -38 | 7.2% → 3.3% | 108 → 70 | `zero_blocks` | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % |  Samples | Function                                                                                                                                     | Location    |
| ------: | ----: | -----------: | -------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -37.6% |   -47 |  8.3% → 3.7% | 125 → 78 | `ZCollectedHeap::array_allocate`                                                                                                             | `<unknown>` |
|  -41.6% |   -32 |  5.1% → 2.1% |  77 → 45 | `ZObjArrayAllocator::initialize`                                                                                                             | `<unknown>` |
|  -10.2% |    -6 |  3.9% → 2.5% |  59 → 53 | `ZMark::follow_work`                                                                                                                         | `<unknown>` |
|  -66.7% |    -6 |  0.6% → 0.1% |    9 → 3 | `ZRemapYoungRootsTask::work`                                                                                                                 | `<unknown>` |
|  -85.7% |    -6 | 0.5% → <0.1% |    7 → 1 | `ZStackWatermark::process`                                                                                                                   | `<unknown>` |
|   -9.3% |    -5 |  3.6% → 2.3% |  54 → 49 | `ZMark::mark_and_follow`                                                                                                                     | `<unknown>` |
|   -7.0% |    -4 |  3.8% → 2.5% |  57 → 53 | `ZMark::drain`                                                                                                                               | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |    3 → 0 | `ZJavaThreadsIterator::apply`                                                                                                                | `<unknown>` |
|   -6.8% |    -3 |  2.9% → 2.0% |  44 → 41 | `ZMarkTask::work`                                                                                                                            | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |    3 → 0 | `ZMarkYoungRootsTask::work`                                                                                                                  | `<unknown>` |
|  -60.0% |    -3 |  0.3% → 0.1% |    5 → 2 | `ZRelocate::relocate_object`                                                                                                                 | `<unknown>` |
|  -30.0% |    -3 |  0.7% → 0.3% |   10 → 7 | `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object`                                                                                    | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |    3 → 0 | `ZRemapNMethodClosure::do_nmethod`                                                                                                           | `<unknown>` |
|  -14.3% |    -3 |  1.4% → 0.9% |  21 → 18 | `ZRememberedScanMarkFollowTask::work`                                                                                                        | `<unknown>` |
|  -14.3% |    -3 |  1.4% → 0.9% |  21 → 18 | `ZRememberedScanMarkFollowTask::work_inner`                                                                                                  | `<unknown>` |
|  -50.0% |    -3 |  0.4% → 0.1% |    6 → 3 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
|  -33.3% |    -2 |  0.4% → 0.2% |    6 → 4 | `ZBarrierSetNMethod::nmethod_entry_barrier`                                                                                                  | `<unknown>` |
|  -50.0% |    -2 |  0.3% → 0.1% |    4 → 2 | `ZCompiledICProtectionBehaviour::lock`                                                                                                       | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |    2 → 0 | `ZMarkThreadClosure::do_thread`                                                                                                              | `<unknown>` |
|  -50.0% |    -2 |  0.3% → 0.1% |    4 → 2 | `ZNMethodTableIteration::nmethods_do`                                                                                                        | `<unknown>` |

##### Compiler

|  Change | Delta |            % | Samples | Function                                    | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
|  -33.3% |    -7 |  1.4% → 0.7% | 21 → 14 | `Compile::Code_Gen`                         | `<unknown>` |
|  -70.0% |    -7 |  0.7% → 0.1% |  10 → 3 | `PhaseChaitin::Register_Allocate`           | `<unknown>` |
|  -13.6% |    -6 |  2.9% → 1.8% | 44 → 38 | `C2Compiler::compile_method`                | `<unknown>` |
|  -13.6% |    -6 |  2.9% → 1.8% | 44 → 38 | `Compile::Compile`                          | `<unknown>` |
|  -41.7% |    -5 |  0.8% → 0.3% |  12 → 7 | `PhaseIdealLoop::optimize`                  | `<unknown>` |
| removed |    -4 |  0.3% → 0.0% |   4 → 0 | `CompileBroker::compile_method`             | `<unknown>` |
|  -36.4% |    -4 |  0.7% → 0.3% |  11 → 7 | `PhaseIdealLoop::PhaseIdealLoop`            | `<unknown>` |
|  -36.4% |    -4 |  0.7% → 0.3% |  11 → 7 | `PhaseIdealLoop::build_and_optimize`        | `<unknown>` |
|  -33.3% |    -3 |  0.6% → 0.3% |   9 → 6 | `Compilation::build_hir`                    | `<unknown>` |
|  -42.9% |    -3 |  0.5% → 0.2% |   7 → 4 | `Compile::optimize_loops`                   | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `CompileBroker::compile_method_base`        | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `PhaseCFG::do_global_code_motion`           | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `PhaseCFG::global_code_motion`              | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `PhaseIdealLoop::build_loop_early`          | `<unknown>` |
|  -75.0% |    -3 | 0.3% → <0.1% |   4 → 1 | `PhaseIdealLoop::build_loop_late`           | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `ciBytecodeStream::get_method`              | `<unknown>` |
|   -3.3% |    -2 |  4.0% → 2.8% | 61 → 59 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `PhaseCFG::schedule_late`                   | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `PhaseChaitin::gather_lrg_masks`            | `<unknown>` |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
| +57.3% |  +607 | 100.0% | 1,059 → 1,666 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller    | Location                                               |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------ |
| +57.3% |  +607 | 100.0% | 1,059 → 1,666 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |     Samples | Caller      | Location                            |
| -----: | ----: | -----: | ----------: | ----------- | ----------------------------------- |
| +61.4% |  +604 | 100.0% | 984 → 1,588 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |       Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------------- |
| +45.6% |  +581 | 100.0% | 1,274 → 1,855 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |       Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
| +45.7% |  +557 | 100.0% | 1,218 → 1,775 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
| +45.4% |  +553 | 100.0% | 1,217 → 1,770 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |       Samples | Caller             | Location                                      |
| -----: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------- |
| +61.4% |  +604 | 80.9% → 89.8% |   984 → 1,588 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +45.4% |  +552 |        100.0% | 1,217 → 1,769 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +61.2% |  +167 | 22.4% → 24.9% |     273 → 440 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| +30.0% |   +80 | 21.9% → 19.6% |     267 → 347 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |      % |       Samples | Caller | Location                             |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------ |
| +45.5% |  +551 | 100.0% | 1,210 → 1,761 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % |   Samples | Caller            | Location                                                   |
| ------: | ----: | ------------: | --------: | ----------------- | ---------------------------------------------------------- |
| +141.0% |  +547 | 99.5% → 99.4% | 388 → 935 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| +141.0% |  +547 | 99.5% → 99.4% | 388 → 935 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +200.0% |    +4 |   0.5% → 0.6% |     2 → 6 | `[unknown]`       | `<unknown>`                                                |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |      % |       Samples | Caller   | Location                            |
| -----: | ----: | -----: | ------------: | -------- | ----------------------------------- |
| +45.5% |  +551 | 100.0% | 1,210 → 1,761 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|   Change | Delta |      % |  Samples | Caller            | Location                                                   |
| -------: | ----: | -----: | -------: | ----------------- | ---------------------------------------------------------- |
| +1129.5% |  +497 | 100.0% | 44 → 541 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hash` (`java.util.HashMap`)

|   Change | Delta |      % | Samples | Caller            | Location            |
| -------: | ----: | -----: | ------: | ----------------- | ------------------- |
| +9700.0% |  +485 | 100.0% | 5 → 490 | `computeIfAbsent` | `java.util.HashMap` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |      % |   Samples | Caller            | Location                                                   |
| ------: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| +296.3% |  +483 | 100.0% | 163 → 646 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hashCode` (`java.lang.Object`)

|    Change | Delta |      % | Samples | Caller | Location            |
| --------: | ----: | -----: | ------: | ------ | ------------------- |
| +23900.0% |  +478 | 100.0% | 2 → 480 | `hash` | `java.util.HashMap` |

##### `JVM_IHashCode` (`<unknown>`)

|    Change | Delta |      % | Samples | Caller     | Location           |
| --------: | ----: | -----: | ------: | ---------- | ------------------ |
| +22750.0% |  +455 | 100.0% | 2 → 457 | `hashCode` | `java.lang.Object` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|    Change | Delta |             % | Samples | Caller                                   | Location           |
| --------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------ |
| +19600.0% |  +392 | 22.2% → 98.0% | 2 → 394 | `JVM_IHashCode`                          | `<unknown>`        |
|       new |    +3 |   0.0% → 0.7% |   0 → 3 | `hashCode`                               | `java.lang.Object` |
|   removed |    -1 |  11.1% → 0.0% |   1 → 0 | `InterpreterRuntime::resolve_from_cache` | `<unknown>`        |
|   removed |    -1 |  11.1% → 0.0% |   1 → 0 | `JVM_FindLoadedClass`                    | `<unknown>`        |
|       new |    +1 |   0.0% → 0.2% |   0 → 1 | `JVM_IsInterface`                        | `<unknown>`        |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |   Samples | Caller      | Location                            |
| -----: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| +59.9% |  +167 | 100.0% | 279 → 446 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % |   Samples | Caller            | Location                                                  |
| ------: | ----: | ------------: | --------: | ----------------- | --------------------------------------------------------- |
|  +37.3% |   +91 | 97.2% → 95.7% | 244 → 335 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
|  +37.3% |   +91 | 97.2% → 95.7% | 244 → 335 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| +114.3% |    +8 |   2.8% → 4.3% |    7 → 15 | `[unknown]`       | `<unknown>`                                               |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
| +37.3% |   +91 | 100.0% | 244 → 335 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

| Change | Delta |            % | Samples | Caller          | Location           |
| -----: | ----: | -----------: | ------: | --------------- | ------------------ |
|    new |   +14 | 0.0% → 73.7% |  0 → 14 | `JVM_IHashCode` | `<unknown>`        |
|    new |    +5 | 0.0% → 26.3% |   0 → 5 | `hashCode`      | `java.lang.Object` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                  | Location    |
| -----: | ----: | ------------: | --------: | ----------------------- | ----------- |
|  +8.0% |   +16 | 92.6% → 92.7% | 200 → 216 | `Parker::park`          | `<unknown>` |
|  +6.3% |    +1 |   7.4% → 7.3% |   16 → 17 | `PlatformMonitor::wait` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller | Location                   |
| -----: | ----: | -----: | --------: | ------ | -------------------------- |
|  +7.9% |   +16 | 100.0% | 203 → 219 | `park` | `jdk.internal.misc.Unsafe` |

##### `Parker::park` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller        | Location    |
| -----: | ----: | -----: | --------: | ------------- | ----------- |
|  +6.9% |   +14 | 100.0% | 202 → 216 | `Unsafe_Park` | `<unknown>` |

##### `__psynch_cvsignal` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller          | Location    |
| ------: | ----: | -----: | ------: | --------------- | ----------- |
| +150.0% |   +12 | 100.0% |  8 → 20 | `Unsafe_Unpark` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller   | Location                   |
| ------: | ----: | -----: | ------: | -------- | -------------------------- |
| +100.0% |   +10 | 100.0% | 10 → 20 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller   | Location              |
| ------: | ----: | -------------: | ------: | -------- | --------------------- |
|  +25.6% |   +11 | 97.7% → 100.0% | 43 → 54 | `addAll` | `java.util.ArrayList` |
| removed |    -1 |    2.3% → 0.0% |   1 → 0 | `copyOf` | `java.util.Arrays`    |

##### `stub:pthread_jit_write_protect_np` (`<unknown>`)

| Change | Delta |            % | Samples | Caller          | Location    |
| -----: | ----: | -----------: | ------: | --------------- | ----------- |
|    new |    +8 | 0.0% → 88.9% |   0 → 8 | `JVM_IHashCode` | `<unknown>` |
|    new |    +1 | 0.0% → 11.1% |   0 → 1 | `Unsafe_Park`   | `<unknown>` |

##### `read_stable_mark` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +7 | 0.0% → 100.0% |   0 → 7 | `ObjectSynchronizer::FastHashCode` | `<unknown>` |

##### `JavaFrameAnchor::make_walkable` (`<unknown>`)

| Change | Delta |             % | Samples | Caller          | Location    |
| -----: | ----: | ------------: | ------: | --------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `JVM_IHashCode` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Parse::do_call` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                | Location    |
| ------: | ----: | -----: | ------: | --------------------- | ----------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Parse::do_one_block` | `<unknown>` |

##### `PredictedCallGenerator::generate` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                             | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
| +400.0% |    +4 |         100.0% |   1 → 5 | `Parse::do_call`                   | `<unknown>` |
| +300.0% |    +3 | 100.0% → 80.0% |   1 → 4 | `PredictedCallGenerator::generate` | `<unknown>` |

##### `MemAllocator::mem_allocate_inside_tlab_slow` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| +27.3% |    +3 | 100.0% | 11 → 14 | `MemAllocator::allocate` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `ParseGenerator::generate` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

| Change | Delta |      % | Samples | Caller         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `Parse::Parse` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location    |
| -----: | ----: | -----: | ------: | ---------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `Parse::do_all_blocks` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +400.0% |    +4 | 20.0% → 62.5% |   1 → 5 | `PredictedCallGenerator::generate` | `<unknown>` |
|  +60.0% |    +3 |        100.0% |   5 → 8 | `Compile::Compile`                 | `<unknown>` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
| +48.1% |   +76 | 100.0% | 158 → 234 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| +28.4% |   +64 | 100.0% | 225 → 289 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -------------: | --------: | --------------------- | ---------------------------------------------------------- |
| +36.4% |   +43 | 100.0% → 96.4% | 118 → 161 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    new |    +6 |    0.0% → 3.6% |     0 → 6 | `[unknown]`           | `<unknown>`                                                |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | --------: | ------------------------ | ------------------------------------------------------ |
| +38.7% |   +48 | 100.0% | 124 → 172 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                               |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------ |
| +34.4% |   +44 | 100.0% | 128 → 172 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |              % |   Samples | Caller            | Location                                               |
| -----: | ----: | -------------: | --------: | ----------------- | ------------------------------------------------------ |
| +34.4% |   +44 | 99.2% → 100.0% | 128 → 172 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +33.3% |   +43 |         100.0% | 129 → 172 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8`)

| Change | Delta |      % |   Samples | Caller | Location                                            |
| -----: | ----: | -----: | --------: | ------ | --------------------------------------------------- |
| +22.3% |   +40 | 100.0% | 179 → 219 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller | Location                                                               |
| -----: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
| +22.3% |   +40 | 100.0% | 179 → 219 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8` |

##### `setUpBeforeAll` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |      % | Samples | Caller             | Location                                  |
| -----: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| +77.8% |    +7 | 100.0% |  9 → 16 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |

##### `apply` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x00000080011239e8`)

| Change | Delta |             % | Samples | Caller   | Location                                 |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `accept` | `java.util.stream.ReferencePipeline$3$1` |

##### `lambda$toCsvRows$2` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |             % | Samples | Caller  | Location                                                                                      |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `apply` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x00000080011239e8` |

##### `toCsvRows` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |             % | Samples | Caller           | Location                                  |
| -----: | ----: | ------------: | ------: | ---------------- | ----------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `setUpBeforeAll` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `rowToArray$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |             % | Samples | Caller                      | Location                                  |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `setUpBeforeAll$$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `setUpBeforeAll$$anonfun$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |             % | Samples | Caller  | Location                                          |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `apply` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda` |

##### `apply` (`org.renaissance.jdk.concurrent.FjKmeans$$Lambda`)

| Change | Delta |              % | Samples | Caller               | Location                                                           |
| -----: | ----: | -------------: | ------: | -------------------- | ------------------------------------------------------------------ |
|    new |    +5 |   0.0% → 83.3% |   0 → 5 | `lambda$toCsvRows$2` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |
| -50.0% |    -1 | 100.0% → 16.7% |   2 → 1 | `map`                | `scala.collection.immutable.Range`                                 |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |   Samples | Caller         | Location                                               |
| -----: | ----: | ------------: | --------: | -------------- | ------------------------------------------------------ |
| +38.7% |   +48 | 46.4% → 49.6% | 124 → 172 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +22.3% |   +40 | 67.0% → 63.1% | 179 → 219 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

| Change | Delta |      % |   Samples | Caller   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
| +22.3% |   +40 | 100.0% | 179 → 219 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| +39.3% |   +22 | 100.0% | 56 → 78 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `doubleValue` (`java.lang.Double`)

|  Change | Delta |      % | Samples | Caller     | Location                                                   |
| ------: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------- |
| +440.0% |   +22 | 100.0% |  5 → 27 | `distance` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |             % | Samples | Caller      | Location                            |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
| +40.0% |   +20 | 25.4% → 32.3% | 50 → 70 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `park` (`jdk.internal.misc.Unsafe`)

| Change | Delta |             % |   Samples | Caller      | Location                                 |
| -----: | ----: | ------------: | --------: | ----------- | ---------------------------------------- |
| +10.2% |   +20 | 97.0% → 98.2% | 197 → 217 | `park`      | `java.util.concurrent.locks.LockSupport` |
| -33.3% |    -2 |   3.0% → 1.8% |     6 → 4 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `unpark` (`java.util.concurrent.locks.LockSupport`)

|  Change | Delta |             % | Samples | Caller          | Location                            |
| ------: | ----: | ------------: | ------: | --------------- | ----------------------------------- |
| +500.0% |    +5 |  9.1% → 28.6% |   1 → 6 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |
| +300.0% |    +3 |  9.1% → 19.0% |   1 → 4 | `signalWork`    | `java.util.concurrent.ForkJoinPool` |
|  +22.2% |    +2 | 81.8% → 52.4% |  9 → 11 | `signalWaiters` | `java.util.concurrent.ForkJoinTask` |

##### `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location                                                   |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ---------------------------------------------------------- |
| +300.0% |    +9 | 42.9% → 57.1% |  3 → 12 | `computeDirectly`                       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +300.0% |    +3 | 14.3% → 19.0% |   1 → 4 | `computeDirectly`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +3 |  0.0% → 14.3% |   0 → 3 | `distance`                              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`                                                |

##### `ZBarrier::mark_from_old_slow_path` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
|  +38.5% |    +5 | 92.9% → 90.0% | 13 → 18 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
| +100.0% |    +1 |  7.1% → 10.0% |   1 → 2 | `ZMark::follow_array_elements_small`      | `<unknown>` |

##### `ZPageAllocator::alloc_page_finalize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `ZPageAllocator::alloc_page` | `<unknown>` |

##### `ZPhysicalMemoryBacking::commit` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZPhysicalMemoryManager::commit` | `<unknown>` |

##### `ZPhysicalMemoryBacking::commit_inner` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZPhysicalMemoryBacking::commit` | `<unknown>` |

##### `ZPhysicalMemoryManager::commit` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZPageAllocator::alloc_page_finalize` | `<unknown>` |

##### `ZBarrier::relocate_or_remap` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                  | Location                                                   |
| -----: | ----: | -----------: | ------: | --------------------------------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `ZBarrier::remset_barrier_on_oop_field` | `<unknown>`                                                |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `computeDirectly`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ZCollectedHeap::allocate_new_tlab` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                        | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| +20.0% |    +2 | 100.0% | 10 → 12 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `ZMark::follow_object` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                   | Location    |
| -----: | ----: | -------------: | ------: | ------------------------ | ----------- |
|    new |    +1 |    0.0% → 9.1% |   0 → 1 | `ZMark::drain`           | `<unknown>` |
| +11.1% |    +1 | 100.0% → 90.9% |  9 → 10 | `ZMark::mark_and_follow` | `<unknown>` |

##### `ZObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| +20.0% |    +2 | 71.4% → 75.0% | 10 → 12 | `ZCollectedHeap::allocate_new_tlab` | `<unknown>` |
| -25.0% |    -1 | 28.6% → 18.8% |   4 → 3 | `ZCollectedHeap::mem_allocate`      | `<unknown>` |
|    new |    +1 |   0.0% → 6.3% |   0 → 1 | `ZRelocate::relocate_object`        | `<unknown>` |

##### `ZBarrier::mark_from_young_slow_path` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +16.7% |    +1 | 100.0% |   6 → 7 | `ZMark::follow_array_elements_small` | `<unknown>` |

##### `ZBarrier::promote_barrier_on_young_oop_field` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                                                                                                            | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `bool BitMap::IterateInvoker<bool>::operator()<void ZLiveMap::iterate<void ZPage::object_iterate<ZFlipAgePagesTask::work()::'lambda'(oopDesc*)>(ZFlipAgePagesTask::work()::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZFlipAgePagesTask::work()::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `ZBarrier::remset_barrier_on_oop_field` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `ZRemembered::scan_page` | `<unknown>` |

##### `ZDriverMajor::collect_young` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZDriverMajor::gc` | `<unknown>` |

##### `ZDriverMajor::gc` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZDriverMajor::run_thread` | `<unknown>` |

##### `ZDriverMajor::run_thread` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                 | Location    |
| ------: | ----: | -----: | ------: | ---------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZThread::run_service` | `<unknown>` |

##### `ZFlipAgePagesTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `WorkerThread::run` | `<unknown>` |

##### `ZGenerationYoung::collect` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZDriverMajor::collect_young` | `<unknown>` |

##### `ZGenerationYoung::concurrent_mark` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location    |
| ------: | ----: | -----: | ------: | --------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZGenerationYoung::collect` | `<unknown>` |

##### `ZHeap::alloc_page` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
|  +7.1% |    +1 | 100.0% | 14 → 15 | `ZObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +100.0% |    +5 | 100.0% |  5 → 10 | `Compilation::compile_java_method` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `LinearScan::allocate_registers` | `<unknown>` |
|    new |    +3 |  0.0% → 60.0% |   0 → 3 | `IntervalWalker::walk_to`        | `<unknown>` |

##### `LinearScan::allocate_registers` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                  | Location    |
| ------: | ----: | -----: | ------: | ----------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `Compilation::emit_lir` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +26.7% |    +4 | 100.0% | 15 → 19 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `Compilation::Compilation` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller              | Location    |
| ------: | ----: | -----: | ------: | ------------------- | ----------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Compile::Code_Gen` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller           | Location    |
| ------: | ----: | -----: | ------: | ---------------- | ----------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `Matcher::match` | `<unknown>` |

##### `Compilation::emit_code_body` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `Compilation::compile_java_method` | `<unknown>` |

##### `LIR_Assembler::emit_code` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `Compilation::emit_code_body` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|     new |    +2 |  0.0% → 50.0% |   0 → 2 | `Compile::Optimize`                        | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `PhaseMacroExpand::expand_macro_nodes`     | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `PhaseIterGVN::optimize` | `<unknown>` |

##### `TypePtr::xmeet` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                        | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `GraphKit::null_check_common` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `TypeOopPtr::filter_helper`   | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `TypePtr::speculative_type`   | `<unknown>` |

##### `Compile::call_generator` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Parse::do_call` | `<unknown>` |

##### `LIRGenerator::block_do` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `BlockList::iterate_forward` | `<unknown>` |

##### `LIR_Assembler::emit_lir_list` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `LIR_Assembler::emit_code` | `<unknown>` |

##### `LinearScanWalker::activate_current` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `IntervalWalker::walk_to` | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Matcher::Label_Root` | `<unknown>` |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Matcher::match_tree` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller           | Location    |
| ------: | ----: | -----: | ------: | ---------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `Matcher::xform` | `<unknown>` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |   Samples | Caller           | Location                                                   |
| -----: | ----: | -------------: | --------: | ---------------- | ---------------------------------------------------------- |
| -24.0% |   -97 |         100.0% | 405 → 308 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| -23.8% |   -96 | 99.8% → 100.0% | 404 → 308 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |              % |   Samples | Caller           | Location                                                   |
| ------: | ----: | -------------: | --------: | ---------------- | ---------------------------------------------------------- |
|  -23.8% |   -96 | 99.8% → 100.0% | 404 → 308 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |      % |   Samples | Caller  | Location                                    |
| -----: | ----: | -----: | --------: | ------- | ------------------------------------------- |
| -23.3% |   -93 | 100.0% | 400 → 307 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`)

| Change | Delta |      % |   Samples | Caller    | Location            |
| -----: | ----: | -----: | --------: | --------- | ------------------- |
| -23.1% |   -92 | 100.0% | 398 → 306 | `forEach` | `java.util.HashMap` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller   | Location                                                               |
| -----: | ----: | -----: | --------: | -------- | ---------------------------------------------------------------------- |
| -22.9% |   -91 | 100.0% | 397 → 306 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188` |

##### `merge` (`java.util.HashMap`)

| Change | Delta |      % |   Samples | Caller           | Location                                    |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------- |
| -22.5% |   -89 | 100.0% | 395 → 306 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `copyOf` (`java.util.Arrays`)

| Change | Delta |             % |   Samples | Caller    | Location              |
| -----: | ----: | ------------: | --------: | --------- | --------------------- |
| -29.5% |   -59 | 58.3% → 54.4% | 200 → 141 | `toArray` | `java.util.ArrayList` |
| -17.5% |   -25 | 41.7% → 45.6% | 143 → 118 | `grow`    | `java.util.ArrayList` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

| Change | Delta |             % |   Samples | Caller   | Location                           |
| -----: | ----: | ------------: | --------: | -------- | ---------------------------------- |
| -18.1% |   -59 | 97.3% → 97.1% | 326 → 267 | `merge`  | `java.util.HashMap`                |
| -11.1% |    -1 |   2.7% → 2.9% |     9 → 8 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller  | Location                                            |
| -----: | ----: | -----: | --------: | ------- | --------------------------------------------------- |
| -18.1% |   -59 | 100.0% | 326 → 267 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `toArray` (`java.util.ArrayList`)

| Change | Delta |             % |  Samples | Caller   | Location              |
| -----: | ----: | ------------: | -------: | -------- | --------------------- |
| -37.0% |   -40 | 53.7% → 47.6% | 108 → 68 | `<init>` | `java.util.ArrayList` |
| -19.4% |   -18 | 46.3% → 52.4% |  93 → 75 | `addAll` | `java.util.ArrayList` |

##### `_new_array_Java` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller   | Location           |
| -----: | ----: | -----: | -------: | -------- | ------------------ |
| -38.8% |   -50 | 100.0% | 129 → 79 | `copyOf` | `java.util.Arrays` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller            | Location    |
| -----: | ----: | -----: | -------: | ----------------- | ----------- |
| -38.6% |   -49 | 100.0% | 127 → 78 | `_new_array_Java` | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                     | Location    |
| -----: | ----: | -----: | -------: | -------------------------- | ----------- |
| -37.6% |   -47 | 100.0% | 125 → 78 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                           | Location    |
| -----: | ----: | -----: | -------: | -------------------------------- | ----------- |
| -37.6% |   -47 | 100.0% | 125 → 78 | `ZCollectedHeap::array_allocate` | `<unknown>` |

##### `ZCollectedHeap::array_allocate` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                             | Location    |
| -----: | ----: | -----: | -------: | ---------------------------------- | ----------- |
| -37.6% |   -47 | 100.0% | 125 → 78 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `<init>` (`java.util.ArrayList`)

| Change | Delta |      % |  Samples | Caller           | Location                                    |
| -----: | ----: | -----: | -------: | ---------------- | ------------------------------------------- |
| -37.0% |   -40 | 100.0% | 108 → 68 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `grow` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
| -35.1% |   -27 | 48.7% → 42.4% | 77 → 50 | `add`    | `java.util.ArrayList` |
| -26.5% |   -18 | 43.0% → 42.4% | 68 → 50 | `grow`   | `java.util.ArrayList` |
| -16.0% |   -13 | 51.3% → 57.6% | 81 → 68 | `addAll` | `java.util.ArrayList` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location                                                   |
| ------: | ----: | ------------: | ------: | --------------------- | ---------------------------------------------------------- |
|  -47.1% |   -32 | 63.0% → 51.4% | 68 → 36 | `merge`               | `java.util.HashMap`                                        |
|   -8.6% |    -3 | 32.4% → 45.7% | 35 → 32 | `copyOf`              | `java.util.Arrays`                                         |
| removed |    -2 |   1.9% → 0.0% |   2 → 0 | `grow`                | `java.util.ArrayList`                                      |
|  -33.3% |    -1 |   2.8% → 2.9% |   3 → 2 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ZObjArrayAllocator::initialize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -41.6% |   -32 | 100.0% | 77 → 45 | `MemAllocator::allocate` | `<unknown>` |

##### `ZUtils::fill` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -40.0% |   -30 | 100.0% | 75 → 45 | `ZObjArrayAllocator::initialize` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|  Change | Delta |           % |   Samples | Caller                                  | Location           |
| ------: | ----: | ----------: | --------: | --------------------------------------- | ------------------ |
|  -17.8% |   -30 |      100.0% | 169 → 139 | `copyOf`                                | `java.util.Arrays` |
| removed |    -2 | 1.2% → 0.0% |     2 → 0 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`        |

##### `forward_copy_longs` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                                                    | Location    |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------- | ----------- |
|  -17.7% |   -29 | 78.8% → 70.7% | 164 → 135 | `arrayof_oop_disjoint_arraycopy_uninit`                   | `<unknown>` |
|  +23.3% |   +10 | 20.7% → 27.7% |   43 → 53 | `arrayof_oop_disjoint_arraycopy`                          | `<unknown>` |
|     new |    +2 |   0.0% → 1.0% |     0 → 2 | `forward_copy_longs`                                      | `<unknown>` |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |
|     new |    +1 |   0.0% → 0.5% |     0 → 1 | `jbyte_disjoint_arraycopy`                                | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller         | Location    |
| -----: | ----: | -----: | --------: | -------------- | ----------- |
|  -8.6% |   -15 | 100.0% | 175 → 160 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
|  -8.0% |   -14 | 100.0% | 174 → 160 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
|  -8.0% |   -14 | 100.0% | 174 → 160 | `_pthread_start` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -13.8% |   -13 | 100.0% | 94 → 81 | `Thread::call_run` | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -52.6% |   -10 | 100.0% |  19 → 9 | `MemAllocator::allocate` | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
|  -75.0% |    -3 | 40.0% → 33.3% |   4 → 1 | `ZBarrier::mark_barrier_on_old_oop_field` | `<unknown>` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `Compile::Compile`                        | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `Parse::do_one_bytecode`                  | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `PhaseCCP::do_transform`                  | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `PhaseCFG::build_cfg`                     | `<unknown>` |

##### `StackWatermarkFramesIterator::process_one` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                  | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------- | ----------- |
| removed |    -4 |   57.1% → 0.0% |   4 → 0 | `StackWatermark::start_processing_impl` | `<unknown>` |
|  -66.7% |    -2 | 42.9% → 100.0% |   3 → 1 | `StackWatermark::process_one`           | `<unknown>` |

##### `OSXSemaphore::~OSXSemaphore` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `ZPageAllocator::alloc_page` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -38.5% |    -5 | 100.0% |  13 → 8 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| removed |    -2 |  15.4% → 0.0% |   2 → 0 | `Mutex::lock`                          | `<unknown>` |
|  -50.0% |    -2 | 30.8% → 25.0% |   4 → 2 | `ZCompiledICProtectionBehaviour::lock` | `<unknown>` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `Parker::unpark`                       | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `ZPageAllocator::alloc_page`           | `<unknown>` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `_pthread_cond_wait`                   | `<unknown>` |

##### `semaphore_destroy` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `OSXSemaphore::~OSXSemaphore` | `<unknown>` |

##### `SafepointBlob` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location                                               |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------------------ |
| removed |    -2 |  40.0% → 0.0% |   2 → 0 | `join`           | `java.util.concurrent.ForkJoinTask`                    |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `doExec`         | `java.util.concurrent.ForkJoinTask`                    |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `grow`           | `java.util.ArrayList`                                  |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |      % | Samples | Caller             | Location                                  |
| -----: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `executeOperation` | `org.renaissance.harness.ExecutionDriver` |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

| Change | Delta |      % | Samples | Caller             | Location                                  |
| -----: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000e801186b38`)

|  Change | Delta |             % | Samples | Caller            | Location            |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `computeIfAbsent` | `java.util.HashMap` |

##### `boxed` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller                   | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller  | Location                                                                              |
| ------: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000e801186b38` |

##### `$anonfun$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |             % | Samples | Caller               | Location                                  |
| ------: | ----: | ------------: | ------: | -------------------- | ----------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `$anonfun$adapted$1` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `parse` (`org.renaissance.harness.ConfigParser`)

| Change | Delta |      % | Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `main` | `org.renaissance.harness.RenaissanceSuite$` |

##### `$anonfun$adapted$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |      % | Samples | Caller  | Location                                          |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `apply` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda` |

##### `<init>` (`org.renaissance.harness.Config`)

|  Change | Delta |             % | Samples | Caller  | Location                               |
| ------: | ----: | ------------: | ------: | ------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `parse` | `org.renaissance.harness.ConfigParser` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller           | Location                                               |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `create` (`org.renaissance.core.BenchmarkSuite`)

|  Change | Delta |             % | Samples | Caller       | Location                                    |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `$anonfun$1` | `org.renaissance.harness.RenaissanceSuite$` |

##### `createBenchmarkDescriptors` (`org.renaissance.core.BenchmarkSuite`)

|  Change | Delta |             % | Samples | Caller   | Location                              |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `create` | `org.renaissance.core.BenchmarkSuite` |

##### `createScratchRoot` (`org.renaissance.core.Launcher`)

| Change | Delta |      % | Samples | Caller               | Location                        |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `addAll` (`java.util.ArrayList`)

| Change | Delta |      % |   Samples | Caller           | Location                                    |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------- |
|  -9.2% |   -20 | 100.0% | 218 → 198 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `add` (`java.util.ArrayList`)

| Change | Delta |              % | Samples | Caller            | Location                                                   |
| -----: | ----: | -------------: | ------: | ----------------- | ---------------------------------------------------------- |
| -23.2% |   -19 |  98.8% → 95.5% | 82 → 63 | `add`             | `java.util.ArrayList`                                      |
| -21.7% |   -18 | 100.0% → 98.5% | 83 → 65 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    new |    +1 |    0.0% → 1.5% |   0 → 1 | `accept`          | `java.util.stream.Collectors$$Lambda.0x000000800106fda0`   |

##### `defineClass` (`java.security.SecureClassLoader`)

|  Change | Delta |              % | Samples | Caller        | Location                                 |
| ------: | ----: | -------------: | ------: | ------------- | ---------------------------------------- |
|  -30.8% |    -4 | 92.9% → 100.0% |  13 → 9 | `defineClass` | `java.net.URLClassLoader`                |
| removed |    -1 |    7.1% → 0.0% |   1 → 0 | `defineClass` | `jdk.internal.loader.BuiltinClassLoader` |

##### `loadClass` (`jdk.internal.loader.BuiltinClassLoader`)

| Change | Delta |      % | Samples | Caller      | Location                                          |
| -----: | ----: | -----: | ------: | ----------- | ------------------------------------------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `loadClass` | `jdk.internal.loader.ClassLoaders$AppClassLoader` |

##### `loadClass` (`jdk.internal.loader.ClassLoaders$AppClassLoader`)

| Change | Delta |      % | Samples | Caller      | Location                |
| -----: | ----: | -----: | ------: | ----------- | ----------------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `loadClass` | `java.lang.ClassLoader` |

##### `loadClassOrNull` (`jdk.internal.loader.BuiltinClassLoader`)

|  Change | Delta |            % | Samples | Caller            | Location                                 |
| ------: | ----: | -----------: | ------: | ----------------- | ---------------------------------------- |
|  -80.0% |    -4 |       100.0% |   5 → 1 | `loadClass`       | `jdk.internal.loader.BuiltinClassLoader` |
| removed |    -4 | 80.0% → 0.0% |   4 → 0 | `loadClassOrNull` | `jdk.internal.loader.BuiltinClassLoader` |

##### `putVal` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Caller          | Location            |
| ------: | ----: | -----------: | ------: | --------------- | ------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `putMapEntries` | `java.util.HashMap` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `put`           | `java.util.HashMap` |

##### `read` (`java.io.FilterInputStream`)

| Change | Delta |      % | Samples | Caller       | Location              |
| -----: | ----: | -----: | ------: | ------------ | --------------------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `transferTo` | `java.io.InputStream` |

##### `<init>` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller  | Location                                    |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `defineClass` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Caller        | Location                          |
| -----: | ----: | -----: | ------: | ------------- | --------------------------------- |
| -25.0% |    -3 | 100.0% |  12 → 9 | `defineClass` | `java.security.SecureClassLoader` |

##### `defineClass1` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Caller        | Location                |
| -----: | ----: | -----: | ------: | ------------- | ----------------------- |
| -25.0% |    -3 | 100.0% |  12 → 9 | `defineClass` | `java.lang.ClassLoader` |

##### `evaluateToArrayNode` (`java.util.stream.AbstractPipeline`)

| Change | Delta |      % | Samples | Caller    | Location                             |
| -----: | ----: | -----: | ------: | --------- | ------------------------------------ |
| -30.0% |    -3 | 100.0% |  10 → 7 | `toArray` | `java.util.stream.ReferencePipeline` |

##### `findBootstrapClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Caller                     | Location                |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `findBootstrapClassOrNull` | `java.lang.ClassLoader` |

##### `findBootstrapClassOrNull` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Caller                     | Location             |
| ------: | ----: | ------------: | ------: | -------------------------- | -------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `findBootstrapClassOrNull` | `java.lang.System$2` |

##### `ZMark::follow_work` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|  -6.8% |    -3 | 74.6% → 77.4% | 44 → 41 | `ZMarkTask::work`                           | `<unknown>` |
| -20.0% |    -3 | 25.4% → 22.6% | 15 → 12 | `ZRememberedScanMarkFollowTask::work_inner` | `<unknown>` |

##### `ZRemapYoungRootsTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -66.7% |    -6 | 100.0% |   9 → 3 | `WorkerThread::run` | `<unknown>` |

##### `ZStackWatermark::process` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `StackWatermarkFramesIterator::process_one` | `<unknown>` |

##### `ZMark::mark_and_follow` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller               | Location    |
| ------: | ----: | -------------: | ------: | -------------------- | ----------- |
|   -7.5% |    -4 | 98.1% → 100.0% | 53 → 49 | `ZMark::drain`       | `<unknown>` |
| removed |    -1 |    1.9% → 0.0% |   1 → 0 | `ZMark::follow_work` | `<unknown>` |

##### `ZMark::drain` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
|  -7.0% |    -4 | 100.0% | 57 → 53 | `ZMark::follow_work` | `<unknown>` |

##### `ZJavaThreadsIterator::apply` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                              | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ZRootsIteratorAllUncolored::apply`                 | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `ZRelocateStoreBufferInstallBasePointersTask::work` | `<unknown>` |

##### `ZMarkTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
|  -6.8% |    -3 | 100.0% | 44 → 41 | `WorkerThread::run` | `<unknown>` |

##### `ZMarkYoungRootsTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `WorkerThread::run` | `<unknown>` |

##### `ZRelocate::relocate_object` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -66.7% |    -2 | 60.0% → 50.0% |   3 → 1 | `ZBarrier::remset_barrier_on_oop_field`                                                                                                      | `<unknown>` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                                                    | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `ZUncoloredRoot::process`                                                                                                                    | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)0>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                                                                                                                                                                                                                                                                                                                                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| -30.0% |    -3 | 100.0% |  10 → 7 | `void ZLiveMap::iterate_segment<void ZLiveMap::iterate<void ZPage::object_iterate<ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*)>(ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>(ZGenerationId, ZRelocateWork<ZRelocateSmallAllocator>::do_forwarding(ZForwarding*)::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `ZRemapNMethodClosure::do_nmethod` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `ZNMethodTableIteration::nmethods_do` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -14.3% |    -3 | 100.0% | 21 → 18 | `WorkerThread::run` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work_inner` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| -14.3% |    -3 | 100.0% | 21 → 18 | `ZRememberedScanMarkFollowTask::work` | `<unknown>` |

##### `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                 | Location    |
| -----: | ----: | ------------: | ------: | ---------------------- | ----------- |
| -60.0% |    -3 | 83.3% → 66.7% |   5 → 2 | `ZMark::follow_object` | `<unknown>` |

##### `ZBarrierSetNMethod::nmethod_entry_barrier` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| -75.0% |    -3 | 66.7% → 25.0% |   4 → 1 | `frame::oops_code_blob_do`                      | `<unknown>` |
| +50.0% |    +1 | 33.3% → 75.0% |   2 → 3 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>` |

##### `ZCompiledICProtectionBehaviour::lock` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `CompiledICLocker::CompiledICLocker` | `<unknown>` |

##### `ZMarkThreadClosure::do_thread` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ZJavaThreadsIterator::apply` | `<unknown>` |

##### `ZNMethodTableIteration::nmethods_do` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                             | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `void ZParallelApply<ZNMethodsIteratorAll>::apply<NMethodClosure>` | `<unknown>` |
|     new |    +2 | 0.0% → 100.0% |   0 → 2 | `WorkerThread::run`                                                | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -33.3% |    -7 | 100.0% | 21 → 14 | `Compile::Compile` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -70.0% |    -7 | 100.0% |  10 → 3 | `Compile::Code_Gen` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| -13.6% |    -6 | 100.0% | 44 → 38 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| -13.6% |    -6 | 100.0% | 44 → 38 | `C2Compiler::compile_method` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
| -42.9% |    -3 | 58.3% → 57.1% |   7 → 4 | `Compile::optimize_loops` | `<unknown>` |
| -40.0% |    -2 | 41.7% → 42.9% |   5 → 3 | `Compile::Optimize`       | `<unknown>` |

##### `CompileBroker::compile_method` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                        | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------- | ----------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `CompilationPolicy::event`                    | `<unknown>` |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `CompileBroker::compile_method`               | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `CompilationPolicy::method_back_branch_event` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -36.4% |    -4 | 100.0% |  11 → 7 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -36.4% |    -4 | 100.0% |  11 → 7 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -33.3% |    -3 | 100.0% |   9 → 6 | `Compilation::compile_java_method` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -42.9% |    -3 | 100.0% |   7 → 4 | `Compile::Optimize` | `<unknown>` |

##### `CompileBroker::compile_method_base` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `CompileBroker::compile_method` | `<unknown>` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseCFG::global_code_motion` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseCFG::do_global_code_motion` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `ciBytecodeStream::get_method` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                               | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `GraphBuilder::invoke`               | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `ciTypeFlow::StateVector::do_invoke` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------- | ----------- |
|  -3.3% |    -2 | 100.0% | 61 → 59 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `PhaseCFG::schedule_late` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |     Samples | Callee             | Location                                      |
| -----: | ----: | ------------: | ----------: | ------------------ | --------------------------------------------- |
| +61.4% |  +604 | 92.9% → 95.3% | 984 → 1,588 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +59.9% |  +167 | 26.3% → 26.8% |   279 → 446 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|    new |    +1 |   0.0% → 0.1% |       0 → 1 | `UncommonTrapBlob` | `<unknown>`                                   |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |           % |       Samples | Callee                     | Location                             |
| ------: | ----: | ----------: | ------------: | -------------------------- | ------------------------------------ |
|  +57.3% |  +607 |      100.0% | 1,059 → 1,666 | `awaitDone`                | `java.util.concurrent.ForkJoinTask`  |
| removed |    -2 | 0.2% → 0.0% |         2 → 0 | `SafepointBlob`            | `<unknown>`                          |
|     new |    +2 | 0.0% → 0.1% |         0 → 2 | `getRawResult`             | `java.util.concurrent.RecursiveTask` |
| removed |    -1 | 0.1% → 0.0% |         1 → 0 | `resolve_opt_virtual_call` | `<unknown>`                          |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |           % |     Samples | Callee                                          | Location                                      |
| ------: | ----: | ----------: | ----------: | ----------------------------------------------- | --------------------------------------------- |
|  +61.4% |  +604 |      100.0% | 984 → 1,588 | `doExec`                                        | `java.util.concurrent.ForkJoinTask`           |
|     new |    +1 | 0.0% → 0.1% |       0 → 1 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>`                                   |
| removed |    -1 | 0.1% → 0.0% |       1 → 0 | `getAndClearSlot`                               | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|     new |    +1 | 0.0% → 0.1% |       0 → 1 | `releaseAccess`                                 | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|     new |    +1 | 0.0% → 0.1% |       0 → 1 | `resolve_opt_virtual_call`                      | `<unknown>`                                   |

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

| Change | Delta |              % |       Samples | Callee                             | Location                            |
| -----: | ----: | -------------: | ------------: | ---------------------------------- | ----------------------------------- |
| +45.6% |  +581 | 100.0% → 99.9% | 1,274 → 1,855 | `runWorker`                        | `java.util.concurrent.ForkJoinPool` |
|    new |    +1 |    0.0% → 0.1% |         0 → 1 | `ZNMethod::nmethod_patch_barriers` | `<unknown>`                         |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % |       Samples | Callee      | Location                            |
| -----: | ----: | ------------: | ------------: | ----------- | ----------------------------------- |
| +45.7% |  +557 | 95.6% → 95.7% | 1,218 → 1,775 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| +39.3% |   +22 |   4.4% → 4.2% |       56 → 78 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % |       Samples | Callee                                          | Location                                      |
| -----: | ----: | ------------: | ------------: | ----------------------------------------------- | --------------------------------------------- |
| +45.4% |  +553 | 99.9% → 99.7% | 1,217 → 1,770 | `topLevelExec`                                  | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|    new |    +1 |   0.0% → 0.1% |         0 → 1 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>`                                   |
|    new |    +1 |   0.0% → 0.1% |         0 → 1 | `signalWork`                                    | `java.util.concurrent.ForkJoinPool`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |              % |       Samples | Callee    | Location                                      |
| -----: | ----: | -------------: | ------------: | --------- | --------------------------------------------- |
| +45.4% |  +552 | 100.0% → 99.9% | 1,217 → 1,769 | `doExec`  | `java.util.concurrent.ForkJoinTask`           |
|    new |    +1 |    0.0% → 0.1% |         0 → 1 | `tryPoll` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % |       Samples | Callee          | Location                                            |
| ------: | ----: | ------------: | ------------: | --------------- | --------------------------------------------------- |
|  +45.5% |  +551 | 99.4% → 99.5% | 1,210 → 1,761 | `exec`          | `java.util.concurrent.RecursiveTask`                |
|  +22.3% |   +40 | 14.7% → 12.4% |     179 → 219 | `exec`          | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  +22.2% |    +2 |   0.7% → 0.6% |        9 → 11 | `setDone`       | `java.util.concurrent.ForkJoinTask`                 |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `SafepointBlob` | `<unknown>`                                         |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|  Change | Delta |             % |       Samples | Callee            | Location                                                   |
| ------: | ----: | ------------: | ------------: | ----------------- | ---------------------------------------------------------- |
|  +57.3% |  +607 | 87.5% → 94.6% | 1,059 → 1,666 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| +141.0% |  +547 | 32.1% → 53.1% |     388 → 935 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -24.0% |   -97 | 33.5% → 17.5% |     405 → 308 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +37.3% |   +91 | 20.2% → 19.0% |     244 → 335 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +33.3% |   +43 |  10.7% → 9.8% |     129 → 172 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % |   Samples | Callee                                                    | Location                                                   |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| +141.0% |  +547 | 99.5% → 99.4% | 388 → 935 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +296.3% |  +483 | 41.8% → 68.7% | 163 → 646 | `collectClusters`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +28.4% |   +64 | 57.7% → 30.7% | 225 → 289 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +300.0% |    +3 |   0.3% → 0.4% |     1 → 4 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `ZBarrier::relocate_or_remap`                             | `<unknown>`                                                |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |      % |       Samples | Callee    | Location                                               |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------ |
| +45.5% |  +551 | 100.0% | 1,210 → 1,761 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|   Change | Delta |             % | Samples | Callee   | Location                                                                              |
| -------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------------------------------------- |
| +9700.0% |  +485 | 11.4% → 90.6% | 5 → 490 | `hash`   | `java.util.HashMap`                                                                   |
|  removed |    -3 |   6.8% → 0.0% |   3 → 0 | `apply`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000e801186b38` |
|      new |    +1 |   0.0% → 0.2% |   0 → 1 | `resize` | `java.util.HashMap`                                                                   |

##### `hash` (`java.util.HashMap`)

|    Change | Delta |             % | Samples | Callee     | Location           |
| --------: | ----: | ------------: | ------: | ---------- | ------------------ |
| +23900.0% |  +478 | 40.0% → 98.0% | 2 → 480 | `hashCode` | `java.lang.Object` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|   Change | Delta |             % |  Samples | Callee               | Location                           |
| -------: | ----: | ------------: | -------: | -------------------- | ---------------------------------- |
| +1129.5% |  +497 | 27.0% → 83.7% | 44 → 541 | `computeIfAbsent`    | `java.util.HashMap`                |
|   -21.7% |   -18 | 50.9% → 10.1% |  83 → 65 | `add`                | `java.util.ArrayList`              |
|   +54.5% |    +6 |   6.7% → 2.6% |  11 → 17 | `get`                | `java.util.ArrayList`              |
|  removed |    -3 |   1.8% → 0.0% |    3 → 0 | `wrong_method_stub`  | `<unknown>`                        |
|      new |    +1 |   0.0% → 0.2% |    0 → 1 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `hashCode` (`java.lang.Object`)

|    Change | Delta |              % | Samples | Callee                             | Location    |
| --------: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
| +22750.0% |  +455 | 100.0% → 95.2% | 2 → 457 | `JVM_IHashCode`                    | `<unknown>` |
|       new |    +5 |    0.0% → 1.0% |   0 → 5 | `ObjectSynchronizer::FastHashCode` | `<unknown>` |
|       new |    +3 |    0.0% → 0.6% |   0 → 3 | `pthread_jit_write_protect_np`     | `<unknown>` |
|       new |    +1 |    0.0% → 0.2% |   0 → 1 | `os::current_thread_enable_wx`     | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

|    Change | Delta |              % | Samples | Callee                              | Location    |
| --------: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
| +19600.0% |  +392 | 100.0% → 86.2% | 2 → 394 | `pthread_jit_write_protect_np`      | `<unknown>` |
|       new |   +14 |    0.0% → 3.1% |  0 → 14 | `ObjectSynchronizer::FastHashCode`  | `<unknown>` |
|       new |    +8 |    0.0% → 1.8% |   0 → 8 | `stub:pthread_jit_write_protect_np` | `<unknown>` |
|       new |    +6 |    0.0% → 1.3% |   0 → 6 | `JavaFrameAnchor::make_walkable`    | `<unknown>` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |   Samples | Callee          | Location                            |
| ------: | ----: | ------------: | --------: | --------------- | ----------------------------------- |
|  +61.2% |  +167 | 97.8% → 98.7% | 273 → 440 | `doExec`        | `java.util.concurrent.ForkJoinTask` |
| +200.0% |    +4 |   0.7% → 1.3% |     2 → 6 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % |   Samples | Callee                                                    | Location                                                  |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------- | --------------------------------------------------------- |
|  +37.3% |   +91 | 97.2% → 95.7% | 244 → 335 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +37.3% |   +91 | 97.2% → 95.7% | 244 → 335 | `vectorSum`                                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| +300.0% |    +9 |   1.2% → 3.4% |    3 → 12 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                               |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % |   Samples | Callee                                           | Location                                                  |
| ------: | ----: | ------------: | --------: | ------------------------------------------------ | --------------------------------------------------------- |
|  +48.1% |   +76 | 64.8% → 69.9% | 158 → 234 | `accumulate`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +33.3% |    +7 |   8.6% → 8.4% |   21 → 28 | `get`                                            | `java.util.ArrayList`                                     |
|     new |    +2 |   0.0% → 0.6% |     0 → 2 | `DeoptimizationBlob`                             | `<unknown>`                                               |
| removed |    -2 |   0.8% → 0.0% |     2 → 0 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`                                               |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

| Change | Delta |            % | Samples | Callee             | Location    |
| -----: | ----: | -----------: | ------: | ------------------ | ----------- |
|    new |    +7 | 0.0% → 36.8% |   0 → 7 | `read_stable_mark` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                              | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------------- | ----------- |
|   +6.9% |   +14 | 99.5% → 98.6% | 202 → 216 | `Parker::park`                      | `<unknown>` |
| +100.0% |    +1 |   0.5% → 0.9% |     1 → 2 | `pthread_jit_write_protect_np`      | `<unknown>` |
|     new |    +1 |   0.0% → 0.5% |     0 → 1 | `stub:pthread_jit_write_protect_np` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|  Change | Delta |              % |   Samples | Callee                        | Location    |
| ------: | ----: | -------------: | --------: | ----------------------------- | ----------- |
|   +8.0% |   +16 | 99.0% → 100.0% | 200 → 216 | `__psynch_cvwait`             | `<unknown>` |
| removed |    -1 |    0.5% → 0.0% |     1 → 0 | `SafepointMechanism::process` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee              | Location    |
| ------: | ----: | -------------: | ------: | ------------------- | ----------- |
| +150.0% |   +12 | 80.0% → 100.0% |  8 → 20 | `__psynch_cvsignal` | `<unknown>` |
| removed |    -2 |   20.0% → 0.0% |   2 → 0 | `Parker::unpark`    | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |             % | Samples | Callee               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
| +23.3% |   +10 | 97.7% → 98.1% | 43 → 53 | `forward_copy_longs` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `Compilation::Compilation` | `<unknown>` |

##### `Parse::do_call` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- | ----------- |
| +400.0% |    +4 | 33.3% → 71.4% |   1 → 5 | `PredictedCallGenerator::generate`                    | `<unknown>` |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `Compile::call_generator`                             | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `GraphKit::record_profiled_arguments_for_speculation` | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `LibraryIntrinsic::generate`                          | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `ciMethod::get_method_at_bci`                         | `<unknown>` |

##### `PredictedCallGenerator::generate` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                             | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
| +400.0% |    +4 |         100.0% |   1 → 5 | `ParseGenerator::generate`         | `<unknown>` |
| +300.0% |    +3 | 100.0% → 80.0% |   1 → 4 | `PredictedCallGenerator::generate` | `<unknown>` |

##### `MemAllocator::mem_allocate_inside_tlab_slow` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|  +20.0% |    +2 | 90.9% → 85.7% | 10 → 12 | `ZCollectedHeap::allocate_new_tlab`                | `<unknown>` |
|     new |    +1 |   0.0% → 7.1% |   0 → 1 | `CollectedHeap::fill_with_object`                  | `<unknown>` |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `ThreadLocalAllocBuffer::retire_before_allocation` | `<unknown>` |
|     new |    +1 |   0.0% → 7.1% |   0 → 1 | `ZHeap::unsafe_max_tlab_alloc`                     | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                 | Location    |
| -----: | ----: | -----: | ------: | ---------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `Parse::do_all_blocks` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `Parse::do_one_block` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| +133.3% |    +4 | 60.0% → 87.5% |   3 → 7 | `Parse::do_call`      | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `Parse::array_load`   | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `Parse::do_checkcast` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

| Change | Delta |      % | Samples | Callee         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `Parse::Parse` | `<unknown>` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |   Samples | Callee                           | Location                                                   |
| -----: | ----: | ------------: | --------: | -------------------------------- | ---------------------------------------------------------- |
| +36.4% |   +43 | 52.4% → 55.7% | 118 → 161 | `distance`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -39.1% |    -9 |  10.2% → 4.8% |   23 → 14 | `get`                            | `java.util.ArrayList`                                      |
| +50.0% |    +1 |   0.9% → 1.0% |     2 → 3 | `counter_overflow Runtime1 stub` | `<unknown>`                                                |
|    new |    +1 |   0.0% → 0.3% |     0 → 1 | `size`                           | `java.util.ArrayList`                                      |
| -33.3% |    -1 |   1.3% → 0.7% |     3 → 2 | `zero_blocks`                    | `<unknown>`                                                |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |            % | Samples | Callee                                                    | Location           |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------- | ------------------ |
| +440.0% |   +22 | 4.2% → 16.2% |  5 → 27 | `doubleValue`                                             | `java.lang.Double` |
|     new |    +3 |  0.0% → 1.8% |   0 → 3 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`        |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Callee   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
| +38.7% |   +48 | 100.0% | 124 → 172 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |              % |   Samples | Callee    | Location                                               |
| ------: | ----: | -------------: | --------: | --------- | ------------------------------------------------------ |
|  +38.7% |   +48 | 96.9% → 100.0% | 124 → 172 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| removed |    -3 |    2.3% → 0.0% |     3 → 0 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| removed |    -1 |    0.8% → 0.0% |     1 → 0 | `put`     | `java.util.HashMap`                                    |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |              % |   Samples | Callee                   | Location                                               |
| -----: | ----: | -------------: | --------: | ------------------------ | ------------------------------------------------------ |
| +34.4% |   +44 | 99.2% → 100.0% | 128 → 172 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +34.4% |   +44 | 99.2% → 100.0% | 128 → 172 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8`)

| Change | Delta |      % |   Samples | Callee         | Location                                    |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------- |
| +22.3% |   +40 | 100.0% | 179 → 219 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Callee   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
| +22.3% |   +40 | 100.0% | 179 → 219 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `setUpBeforeAll` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |            % | Samples | Callee      | Location                                                           |
| -----: | ----: | -----------: | ------: | ----------- | ------------------------------------------------------------------ |
|    new |    +6 | 0.0% → 37.5% |   0 → 6 | `toCsvRows` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |
|    new |    +1 |  0.0% → 6.3% |   0 → 1 | `asScala`   | `scala.collection.convert.AsScalaExtensions$ListHasAsScala`        |

##### `apply` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x00000080011239e8`)

| Change | Delta |             % | Samples | Callee               | Location                                                           |
| -----: | ----: | ------------: | ------: | -------------------- | ------------------------------------------------------------------ |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `lambda$toCsvRows$2` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |

##### `lambda$toCsvRows$2` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |            % | Samples | Callee    | Location                                          |
| -----: | ----: | -----------: | ------: | --------- | ------------------------------------------------- |
|    new |    +5 | 0.0% → 83.3% |   0 → 5 | `apply`   | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `collect` | `java.util.stream.IntPipeline`                    |

##### `toCsvRows` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |             % | Samples | Callee    | Location                             |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------ |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `collect` | `java.util.stream.ReferencePipeline` |

##### `rowToArray$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |            % | Samples | Callee     | Location                           |
| -----: | ----: | -----------: | ------: | ---------- | ---------------------------------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `<clinit>` | `scala.Predef$`                    |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `map`      | `scala.collection.immutable.Range` |

##### `setUpBeforeAll$$anonfun$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |             % | Samples | Callee         | Location                                  |
| -----: | ----: | ------------: | ------: | -------------- | ----------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `rowToArray$1` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `apply` (`org.renaissance.jdk.concurrent.FjKmeans$$Lambda`)

| Change | Delta |              % | Samples | Callee                      | Location                                  |
| -----: | ----: | -------------: | ------: | --------------------------- | ----------------------------------------- |
|    new |    +5 |   0.0% → 83.3% |   0 → 5 | `setUpBeforeAll$$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans` |
| -50.0% |    -1 | 100.0% → 16.7% |   2 → 1 | `$anonfun$adapted$1`        | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |   Samples | Callee   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
| +30.0% |   +80 | 100.0% | 267 → 347 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

| Change | Delta |      % |   Samples | Callee | Location                                                               |
| -----: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
| +22.3% |   +40 | 100.0% | 179 → 219 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % | Samples | Callee                  | Location                                 |
| -----: | ----: | ------------: | ------: | ----------------------- | ---------------------------------------- |
| +40.0% |   +20 | 89.3% → 89.7% | 50 → 70 | `park`                  | `java.util.concurrent.locks.LockSupport` |
| -33.3% |    -2 |  10.7% → 5.1% |   6 → 4 | `parkUntil`             | `java.util.concurrent.locks.LockSupport` |
|    new |    +2 |   0.0% → 2.6% |   0 → 2 | `setCurrentBlocker`     | `java.util.concurrent.locks.LockSupport` |
|    new |    +1 |   0.0% → 1.3% |   0 → 1 | `compareAndExchangeCtl` | `java.util.concurrent.ForkJoinPool`      |

##### `park` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % |   Samples | Callee | Location                   |
| -----: | ----: | -----: | --------: | ------ | -------------------------- |
| +10.2% |   +20 | 100.0% | 197 → 217 | `park` | `jdk.internal.misc.Unsafe` |

##### `park` (`jdk.internal.misc.Unsafe`)

| Change | Delta |              % |   Samples | Callee        | Location    |
| -----: | ----: | -------------: | --------: | ------------- | ----------- |
|  +7.9% |   +16 | 100.0% → 99.1% | 203 → 219 | `Unsafe_Park` | `<unknown>` |

##### `unpark` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |              % | Samples | Callee   | Location                   |
| -----: | ----: | -------------: | ------: | -------- | -------------------------- |
| +81.8% |    +9 | 100.0% → 95.2% | 11 → 20 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------- | ----------- |
|     new |    +1 |  0.0% → 4.8% |   0 → 1 | `ZRelocate::relocate_object` | `<unknown>` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `forward_copy_longs`         | `<unknown>` |

##### `ZBarrier::mark_from_old_slow_path` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
|  +75.0% |    +3 | 28.6% → 35.0% |   4 → 7 | `ZPage::mark_object` | `<unknown>` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `ZPage::generation`  | `<unknown>` |

##### `ZPageAllocator::alloc_page_finalize` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                              | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
|    new |    +3 |   0.0% → 42.9% |   0 → 3 | `ZPhysicalMemoryManager::commit`    | `<unknown>` |
|    new |    +1 |   0.0% → 14.3% |   0 → 1 | `ZPageAllocator::alloc_page_create` | `<unknown>` |
| -25.0% |    -1 | 100.0% → 42.9% |   4 → 3 | `ZPhysicalMemoryManager::map`       | `<unknown>` |

##### `ZPhysicalMemoryBacking::commit` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZPhysicalMemoryBacking::commit_inner` | `<unknown>` |

##### `ZPhysicalMemoryBacking::commit_inner` (`<unknown>`)

| Change | Delta |             % | Samples | Callee   | Location    |
| -----: | ----: | ------------: | ------: | -------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `__mmap` | `<unknown>` |

##### `ZPhysicalMemoryManager::commit` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ZPhysicalMemoryBacking::commit` | `<unknown>` |

##### `ZCollectedHeap::allocate_new_tlab` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| +20.0% |    +2 | 100.0% | 10 → 12 | `ZObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `ZMark::follow_object` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -60.0% |    -3 | 55.6% → 18.2% |   5 → 2 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `ClassLoaderData::oops_do`                                                                                                                   | `<unknown>` |
|     new |    +1 |   0.0% → 9.1% |   0 → 1 | `void InstanceMirrorKlass::oop_oop_iterate<oopDesc*, ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>`                         | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)0>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |

##### `ZObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

| Change | Delta |              % | Samples | Callee              | Location    |
| -----: | ----: | -------------: | ------: | ------------------- | ----------- |
|  +7.1% |    +1 | 100.0% → 93.8% | 14 → 15 | `ZHeap::alloc_page` | `<unknown>` |

##### `ZBarrier::mark_from_young_slow_path` (`<unknown>`)

| Change | Delta |              % | Samples | Callee               | Location    |
| -----: | ----: | -------------: | ------: | -------------------- | ----------- |
|    new |    +1 |   0.0% → 14.3% |   0 → 1 | `ZPage::generation`  | `<unknown>` |
| -16.7% |    -1 | 100.0% → 71.4% |   6 → 5 | `ZPage::mark_object` | `<unknown>` |

##### `ZBarrier::remset_barrier_on_oop_field` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                        | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------- | ----------- |
| -66.7% |    -2 | 100.0% → 25.0% |   3 → 1 | `ZRelocate::relocate_object`  | `<unknown>` |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `ZBarrier::relocate_or_remap` | `<unknown>` |

##### `ZDriverMajor::collect_young` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                      | Location    |
| ------: | ----: | -----: | ------: | --------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZGenerationYoung::collect` | `<unknown>` |

##### `ZDriverMajor::gc` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZDriverMajor::collect_young` | `<unknown>` |

##### `ZDriverMajor::run_thread` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZDriverMajor::gc` | `<unknown>` |

##### `ZFlipAgePagesTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                                                                                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void ZLiveMap::iterate<void ZPage::object_iterate<ZFlipAgePagesTask::work()::'lambda'(oopDesc*)>(ZFlipAgePagesTask::work()::'lambda'(oopDesc*))::'lambda'(unsigned long)>` | `<unknown>` |

##### `ZGenerationYoung::collect` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                              | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ZGenerationYoung::concurrent_mark` | `<unknown>` |

##### `ZGenerationYoung::concurrent_mark` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                         | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------ | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ZRemembered::scan_and_follow` | `<unknown>` |

##### `ZHeap::alloc_page` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
|  +7.1% |    +1 | 100.0% | 14 → 15 | `ZPageAllocator::alloc_page` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| +166.7% |    +5 | 60.0% → 80.0% |   3 → 8 | `LinearScan::do_linear_scan` | `<unknown>` |
| +100.0% |    +1 |         20.0% |   1 → 2 | `BlockList::iterate_forward` | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `LIRGenerator::LIRGenerator` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                               | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `IntervalWalker::walk_to`            | `<unknown>` |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `LinearScan::allocate_registers` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `IntervalWalker::walk_to` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                   | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
|     new |    +5 | 0.0% → 62.5% |   0 → 5 | `LinearScan::allocate_registers`         | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `LinearScan::build_intervals`            | `<unknown>` |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `LinearScan::compute_global_live_sets`   | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `LinearScan::init_compute_oop_maps`      | `<unknown>` |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `LinearScan::resolve_exception_handlers` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| +100.0% |    +5 | 33.3% → 52.6% |  5 → 10 | `Compilation::emit_lir`        | `<unknown>` |
|  -33.3% |    -3 | 60.0% → 31.6% |   9 → 6 | `Compilation::build_hir`       | `<unknown>` |
|     new |    +3 |  0.0% → 15.8% |   0 → 3 | `Compilation::emit_code_body`  | `<unknown>` |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +26.7% |    +4 | 93.8% → 95.0% | 15 → 19 | `Compilation::compile_java_method` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| +200.0% |    +4 | 66.7% → 85.7% |   2 → 6 | `Matcher::xform`   | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `ConNode::Opcode`  | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `ParmNode::Opcode` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                | Location    |
| ------: | ----: | -----------: | ------: | --------------------- | ----------- |
| +200.0% |    +2 |        50.0% |   1 → 3 | `Matcher::match_tree` | `<unknown>` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `Arena::contains`     | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Node::out_grow`      | `<unknown>` |

##### `Compilation::emit_code_body` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `LIR_Assembler::emit_code` | `<unknown>` |

##### `LIR_Assembler::emit_code` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `LIR_Assembler::emit_lir_list`     | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `LIR_Assembler::emit_profile_type` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `CheckCastPPNode::Value` | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `IfNode::Ideal`          | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `RegionNode::Ideal`      | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SubLNode::Ideal`        | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `Type::hashcons`         | `<unknown>` |

##### `TypePtr::xmeet` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                      | Location    |
| -----: | ----: | -----------: | ------: | --------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `TypeInstPtr::xmeet_helper` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `TypeAryPtr::xmeet_helper`  | `<unknown>` |

##### `Compile::call_generator` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `InlineTree::ok_to_inline` | `<unknown>` |

##### `LIRGenerator::block_do` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                           | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LIRGenerator::do_Base`          | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LIRGenerator::do_ProfileInvoke` | `<unknown>` |

##### `LIR_Assembler::emit_lir_list` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                      | Location    |
| -----: | ----: | -----------: | ------: | --------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LIR_Assembler::cmove`      | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `StateSplit::as_StateSplit` | `<unknown>` |

##### `LinearScanWalker::activate_current` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                       | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LinearScanWalker::alloc_locked_reg`         | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LinearScanWalker::split_and_spill_interval` | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Matcher::Label_Root` | `<unknown>` |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `State::DFA`          | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|     new |    +2 |  0.0% → 66.7% |   0 → 2 | `Matcher::Label_Root`         | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `arrays_hashcodeNode::Expand` | `<unknown>` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |   Samples | Callee           | Location                                                   |
| -----: | ----: | -------------: | --------: | ---------------- | ---------------------------------------------------------- |
| -23.8% |   -96 | 99.8% → 100.0% | 404 → 308 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -23.8% |   -96 | 99.8% → 100.0% | 404 → 308 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |             % |   Samples | Callee               | Location                           |
| ------: | ----: | ------------: | --------: | -------------------- | ---------------------------------- |
|  -23.3% |   -93 | 98.8% → 99.7% | 400 → 307 | `forEach`            | `java.util.HashMap`                |
|  -75.0% |    -3 |   1.0% → 0.3% |     4 → 1 | `<init>`             | `java.util.HashMap`                |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |             % |   Samples | Callee   | Location                                                               |
| -----: | ----: | ------------: | --------: | -------- | ---------------------------------------------------------------------- |
| -23.1% |   -92 | 99.5% → 99.7% | 398 → 306 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`)

| Change | Delta |              % |   Samples | Callee           | Location                                    |
| -----: | ----: | -------------: | --------: | ---------------- | ------------------------------------------- |
| -22.9% |   -91 | 99.7% → 100.0% | 397 → 306 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |              % |   Samples | Callee          | Location            |
| ------: | ----: | -------------: | --------: | --------------- | ------------------- |
|  -22.5% |   -89 | 99.5% → 100.0% | 395 → 306 | `merge`         | `java.util.HashMap` |
| removed |    -1 |    0.3% → 0.0% |     1 → 0 | `SafepointBlob` | `<unknown>`         |

##### `merge` (`java.util.HashMap`)

|  Change | Delta |             % |   Samples | Callee                                          | Location                                            |
| ------: | ----: | ------------: | --------: | ----------------------------------------------- | --------------------------------------------------- |
|  -18.1% |   -59 | 82.5% → 87.3% | 326 → 267 | `apply`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |
|  -47.1% |   -32 | 17.2% → 11.8% |   68 → 36 | `zero_blocks`                                   | `<unknown>`                                         |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>`                                         |

##### `copyOf` (`java.util.Arrays`)

|  Change | Delta |             % |   Samples | Callee                                  | Location    |
| ------: | ----: | ------------: | --------: | --------------------------------------- | ----------- |
|  -38.8% |   -50 | 37.6% → 30.5% |  129 → 79 | `_new_array_Java`                       | `<unknown>` |
|  -17.8% |   -30 | 49.3% → 53.7% | 169 → 139 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
|   -8.6% |    -3 | 10.2% → 12.4% |   35 → 32 | `zero_blocks`                           | `<unknown>` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

| Change | Delta |             % |   Samples | Callee                  | Location                                    |
| -----: | ----: | ------------: | --------: | ----------------------- | ------------------------------------------- |
| -18.1% |   -59 | 97.3% → 97.1% | 326 → 267 | `lambda$merge$6`        | `org.renaissance.jdk.concurrent.JavaKMeans` |
| -11.1% |    -1 |   2.7% → 2.9% |     9 → 8 | `lambda$generateData$5` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % |   Samples | Callee   | Location              |
| -----: | ----: | ------------: | --------: | -------- | --------------------- |
| -37.0% |   -40 | 33.1% → 25.5% |  108 → 68 | `<init>` | `java.util.ArrayList` |
|  -9.2% |   -20 | 66.9% → 74.2% | 218 → 198 | `addAll` | `java.util.ArrayList` |

##### `toArray` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Callee   | Location           |
| -----: | ----: | ------------: | --------: | -------- | ------------------ |
| -29.5% |   -59 | 99.5% → 98.6% | 200 → 141 | `copyOf` | `java.util.Arrays` |

##### `_new_array_Java` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee                     | Location    |
| -----: | ----: | ------------: | -------: | -------------------------- | ----------- |
| -38.6% |   -49 | 98.4% → 98.7% | 127 → 78 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

|  Change | Delta |              % |  Samples | Callee                             | Location    |
| ------: | ----: | -------------: | -------: | ---------------------------------- | ----------- |
|  -37.6% |   -47 | 98.4% → 100.0% | 125 → 78 | `InstanceKlass::allocate_objArray` | `<unknown>` |
| removed |    -1 |    0.8% → 0.0% |    1 → 0 | `InstanceKlass::array_klass`       | `<unknown>` |
| removed |    -1 |    0.8% → 0.0% |    1 → 0 | `pthread_jit_write_protect_np`     | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

| Change | Delta |      % |  Samples | Callee                           | Location    |
| -----: | ----: | -----: | -------: | -------------------------------- | ----------- |
| -37.6% |   -47 | 100.0% | 125 → 78 | `ZCollectedHeap::array_allocate` | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
|  -41.6% |   -32 | 61.6% → 57.7% | 77 → 45 | `ZObjArrayAllocator::initialize`              | `<unknown>` |
|  -52.6% |   -10 | 15.2% → 11.5% |  19 → 9 | `ObjArrayAllocator::initialize`               | `<unknown>` |
|  -41.7% |    -5 |   9.6% → 9.0% |  12 → 7 | `__bzero`                                     | `<unknown>` |
|  +27.3% |    +3 |  8.8% → 17.9% | 11 → 14 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |
| removed |    -2 |   1.6% → 0.0% |   2 → 0 | `_platform_memset`                            | `<unknown>` |

##### `ZCollectedHeap::array_allocate` (`<unknown>`)

| Change | Delta |      % |  Samples | Callee                   | Location    |
| -----: | ----: | -----: | -------: | ------------------------ | ----------- |
| -37.6% |   -47 | 100.0% | 125 → 78 | `MemAllocator::allocate` | `<unknown>` |

##### `<init>` (`java.util.ArrayList`)

| Change | Delta |      % |  Samples | Callee    | Location              |
| -----: | ----: | -----: | -------: | --------- | --------------------- |
| -37.0% |   -40 | 100.0% | 108 → 68 | `toArray` | `java.util.ArrayList` |

##### `grow` (`java.util.ArrayList`)

|  Change | Delta |              % |   Samples | Callee          | Location              |
| ------: | ----: | -------------: | --------: | --------------- | --------------------- |
|  -17.5% |   -25 | 90.5% → 100.0% | 143 → 118 | `copyOf`        | `java.util.Arrays`    |
|  -26.5% |   -18 |  43.0% → 42.4% |   68 → 50 | `grow`          | `java.util.ArrayList` |
| removed |    -2 |    1.3% → 0.0% |     2 → 0 | `zero_blocks`   | `<unknown>`           |
| removed |    -1 |    0.6% → 0.0% |     1 → 0 | `SafepointBlob` | `<unknown>`           |

##### `ZObjArrayAllocator::initialize` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------- |
|  -40.0% |   -30 | 97.4% → 100.0% | 75 → 45 | `ZUtils::fill`                | `<unknown>` |
| removed |    -1 |    1.3% → 0.0% |   1 → 0 | `SafepointMechanism::process` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                                    | Location    |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------- | ----------- |
|  -17.7% |   -29 | 97.0% → 97.1% | 164 → 135 | `forward_copy_longs`                                      | `<unknown>` |
| removed |    -2 |   1.2% → 0.0% |     2 → 0 | `arrayof_oop_disjoint_arraycopy_uninit`                   | `<unknown>` |
| removed |    -1 |   0.6% → 0.0% |     1 → 0 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |           % | Samples | Callee               | Location    |
| -----: | ----: | ----------: | ------: | -------------------- | ----------- |
|    new |    +2 | 0.0% → 1.0% |   0 → 2 | `forward_copy_longs` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|  Change | Delta |              % |   Samples | Callee                | Location    |
| ------: | ----: | -------------: | --------: | --------------------- | ----------- |
|   -8.0% |   -14 | 99.4% → 100.0% | 174 → 160 | `thread_native_entry` | `<unknown>` |
| removed |    -1 |    0.6% → 0.0% |     1 → 0 | `ThreadJavaMain`      | `<unknown>` |

##### `thread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
|  -8.6% |   -15 | 100.0% | 175 → 160 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|  -13.8% |   -13 | 54.0% → 50.6% | 94 → 81 | `WorkerThread::run`             | `<unknown>` |
|   -2.9% |    -2 | 40.2% → 42.5% | 70 → 68 | `JavaThread::thread_main_inner` | `<unknown>` |
|  +12.5% |    +1 |   4.6% → 5.6% |   8 → 9 | `ConcurrentGCThread::run`       | `<unknown>` |
| removed |    -1 |   0.6% → 0.0% |   1 → 0 | `VMThread::run`                 | `<unknown>` |
| +100.0% |    +1 |   0.6% → 1.3% |   1 → 2 | `WatcherThread::run`            | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
|  -8.0% |   -14 | 100.0% | 174 → 160 | `Thread::call_run` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|  -66.7% |    -6 |   9.6% → 3.7% |   9 → 3 | `ZRemapYoungRootsTask::work`          | `<unknown>` |
|   -6.8% |    -3 | 46.8% → 50.6% | 44 → 41 | `ZMarkTask::work`                     | `<unknown>` |
| removed |    -3 |   3.2% → 0.0% |   3 → 0 | `ZMarkYoungRootsTask::work`           | `<unknown>` |
|  -14.3% |    -3 | 22.3% → 22.2% | 21 → 18 | `ZRememberedScanMarkFollowTask::work` | `<unknown>` |
|     new |    +2 |   0.0% → 2.5% |   0 → 2 | `ZNMethodTableIteration::nmethods_do` | `<unknown>` |

##### `StackWatermarkFramesIterator::process_one` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `ZStackWatermark::process` | `<unknown>` |

##### `OSXSemaphore::~OSXSemaphore` (`<unknown>`)

| Change | Delta |      % | Samples | Callee              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `semaphore_destroy` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

| Change | Delta |      % | Samples | Callee               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -38.5% |    -5 | 100.0% |  13 → 8 | `__psynch_mutexwait` | `<unknown>` |

##### `semaphore_destroy` (`<unknown>`)

| Change | Delta |              % | Samples | Callee           | Location    |
| -----: | ----: | -------------: | ------: | ---------------- | ----------- |
| -80.0% |    -4 | 83.3% → 100.0% |   5 → 1 | `mach_msg2_trap` | `<unknown>` |

##### `SafepointBlob` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------- | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `SafepointSynchronize::handle_polling_page_exception` | `<unknown>` |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |              % | Samples | Callee      | Location                           |
| ------: | ----: | -------------: | ------: | ----------- | ---------------------------------- |
| removed |    -4 |   57.1% → 0.0% |   4 → 0 | `<clinit>`  | `scala.Predef$`                    |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `loadClass` | `java.lang.ClassLoader`            |
|  -50.0% |    -1 | 28.6% → 100.0% |   2 → 1 | `map`       | `scala.collection.immutable.Range` |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

| Change | Delta |              % | Samples | Callee     | Location                                                             |
| -----: | ----: | -------------: | ------: | ---------- | -------------------------------------------------------------------- |
| -85.7% |    -6 | 100.0% → 50.0% |   7 → 1 | `run`      | `org.renaissance.jdk.concurrent.FjKmeans`                            |
|    new |    +1 |   0.0% → 50.0% |   0 → 1 | `validate` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x00000080011a7000` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000e801186b38`)

|  Change | Delta |             % | Samples | Callee                     | Location                                                   |
| ------: | ----: | ------------: | ------: | -------------------------- | ---------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `boxed` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Callee    | Location                             |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `toArray` | `java.util.stream.ReferencePipeline` |

##### `$anonfun$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |            % | Samples | Callee                             | Location                                    |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `StackWatermarkSet::before_unwind` | `<unknown>`                                 |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `run`                              | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `parse` (`org.renaissance.harness.ConfigParser`)

|  Change | Delta |              % | Samples | Callee   | Location                         |
| ------: | ----: | -------------: | ------: | -------- | -------------------------------- |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `<init>` | `org.renaissance.harness.Config` |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `parse`  | `scopt.OptionParser`             |

##### `$anonfun$adapted$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |             % | Samples | Callee       | Location                                  |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `$anonfun$2` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `<init>` (`org.renaissance.harness.Config`)

|  Change | Delta |             % | Samples | Callee  | Location                                |
| ------: | ----: | ------------: | ------: | ------- | --------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `apply` | `scala.collection.mutable.ArrayBuffer$` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Callee           | Location                                               |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `create` (`org.renaissance.core.BenchmarkSuite`)

|  Change | Delta |             % | Samples | Callee                       | Location                              |
| ------: | ----: | ------------: | ------: | ---------------------------- | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `createBenchmarkDescriptors` | `org.renaissance.core.BenchmarkSuite` |

##### `createBenchmarkDescriptors` (`org.renaissance.core.BenchmarkSuite`)

|  Change | Delta |             % | Samples | Callee      | Location                |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `loadClass` | `java.lang.ClassLoader` |

##### `createScratchRoot` (`org.renaissance.core.Launcher`)

|  Change | Delta |            % | Samples | Callee      | Location                |
| ------: | ----: | -----------: | ------: | ----------- | ----------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `loadClass` | `java.lang.ClassLoader` |

##### `addAll` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Callee                           | Location              |
| -----: | ----: | ------------: | ------: | -------------------------------- | --------------------- |
| -19.4% |   -18 | 42.7% → 37.9% | 93 → 75 | `toArray`                        | `java.util.ArrayList` |
| -16.0% |   -13 | 37.2% → 34.3% | 81 → 68 | `grow`                           | `java.util.ArrayList` |
| +25.6% |   +11 | 19.7% → 27.3% | 43 → 54 | `arrayof_oop_disjoint_arraycopy` | `<unknown>`           |
|    new |    +1 |   0.0% → 0.5% |   0 → 1 | `arrayof_oop_arraycopy`          | `<unknown>`           |

##### `add` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Callee | Location              |
| -----: | ----: | ------------: | ------: | ------ | --------------------- |
| -35.1% |   -27 | 92.8% → 75.8% | 77 → 50 | `grow` | `java.util.ArrayList` |
| -23.2% |   -19 | 98.8% → 95.5% | 82 → 63 | `add`  | `java.util.ArrayList` |

##### `defineClass` (`java.security.SecureClassLoader`)

|  Change | Delta |              % | Samples | Callee                | Location                          |
| ------: | ----: | -------------: | ------: | --------------------- | --------------------------------- |
|  -25.0% |    -3 | 85.7% → 100.0% |  12 → 9 | `defineClass`         | `java.lang.ClassLoader`           |
| removed |    -2 |   14.3% → 0.0% |   2 → 0 | `getProtectionDomain` | `java.security.SecureClassLoader` |

##### `loadClass` (`jdk.internal.loader.BuiltinClassLoader`)

| Change | Delta |      % | Samples | Callee            | Location                                 |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `loadClassOrNull` | `jdk.internal.loader.BuiltinClassLoader` |

##### `loadClass` (`jdk.internal.loader.ClassLoaders$AppClassLoader`)

| Change | Delta |      % | Samples | Callee      | Location                                 |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `loadClass` | `jdk.internal.loader.BuiltinClassLoader` |

##### `loadClassOrNull` (`jdk.internal.loader.BuiltinClassLoader`)

|  Change | Delta |            % | Samples | Callee            | Location                                           |
| ------: | ----: | -----------: | ------: | ----------------- | -------------------------------------------------- |
| removed |    -4 | 80.0% → 0.0% |   4 → 0 | `loadClassOrNull` | `jdk.internal.loader.BuiltinClassLoader`           |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `loadClassOrNull` | `jdk.internal.loader.ClassLoaders$BootClassLoader` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `findLoadedClass` | `java.lang.ClassLoader`                            |

##### `putVal` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Callee    | Location            |
| ------: | ----: | -----------: | ------: | --------- | ------------------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `resize`  | `java.util.HashMap` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `newNode` | `java.util.HashMap` |

##### `read` (`java.io.FilterInputStream`)

| Change | Delta |      % | Samples | Callee | Location                            |
| -----: | ----: | -----: | ------: | ------ | ----------------------------------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `read` | `java.util.zip.InflaterInputStream` |

##### `<init>` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Callee          | Location            |
| -----: | ----: | -----: | ------: | --------------- | ------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `putMapEntries` | `java.util.HashMap` |

##### `defineClass` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Callee         | Location                |
| -----: | ----: | -----: | ------: | -------------- | ----------------------- |
| -25.0% |    -3 | 100.0% |  12 → 9 | `defineClass1` | `java.lang.ClassLoader` |

##### `defineClass1` (`java.lang.ClassLoader`)

| Change | Delta |             % | Samples | Callee      | Location                |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------- |
| -14.3% |    -1 | 58.3% → 66.7% |   7 → 6 | `loadClass` | `java.lang.ClassLoader` |

##### `evaluateToArrayNode` (`java.util.stream.AbstractPipeline`)

| Change | Delta |      % | Samples | Callee     | Location                            |
| -----: | ----: | -----: | ------: | ---------- | ----------------------------------- |
| -30.0% |    -3 | 100.0% |  10 → 7 | `evaluate` | `java.util.stream.AbstractPipeline` |

##### `findBootstrapClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Callee                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `Java_java_lang_ClassLoader_findBootstrapClass` | `<unknown>` |

##### `findBootstrapClassOrNull` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Callee               | Location                |
| ------: | ----: | ------------: | ------: | -------------------- | ----------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `findBootstrapClass` | `java.lang.ClassLoader` |

##### `ZMark::follow_work` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                          | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------- | ----------- |
|   -7.0% |    -4 | 96.6% → 100.0% | 57 → 53 | `ZMark::drain`                  | `<unknown>` |
| removed |    -1 |    1.7% → 0.0% |   1 → 0 | `ZMark::mark_and_follow`        | `<unknown>` |
| removed |    -1 |    1.7% → 0.0% |   1 → 0 | `ZMarkTerminate::try_terminate` | `<unknown>` |

##### `ZRemapYoungRootsTask::work` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                                                                                                                                                                                                                                                                       | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -50.0% |    -3 | 66.7% → 100.0% |   6 → 3 | `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` | `<unknown>` |
| removed |    -3 |   33.3% → 0.0% |   3 → 0 | `void ZParallelApply<ZNMethodsIteratorAll>::apply<NMethodClosure>`                                                                                                                                                                                                                                                           | `<unknown>` |

##### `ZStackWatermark::process` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                       | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------- | ----------- |
|  -75.0% |    -3 | 57.1% → 100.0% |   4 → 1 | `frame::oops_code_blob_do`   | `<unknown>` |
| removed |    -3 |   42.9% → 0.0% |   3 → 0 | `frame::oops_interpreted_do` | `<unknown>` |

##### `ZMark::mark_and_follow` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                 | Location    |
| -----: | ----: | ------------: | ------: | ---------------------- | ----------- |
| +11.1% |    +1 | 16.7% → 20.4% |  9 → 10 | `ZMark::follow_object` | `<unknown>` |

##### `ZMark::drain` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|  -7.5% |    -4 | 93.0% → 92.5% | 53 → 49 | `ZMark::mark_and_follow` | `<unknown>` |
|    new |    +1 |   0.0% → 1.9% |   0 → 1 | `ZMark::follow_object`   | `<unknown>` |

##### `ZJavaThreadsIterator::apply` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                       | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ZMarkThreadClosure::do_thread`              | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `ZStoreBarrierBuffer::install_base_pointers` | `<unknown>` |

##### `ZMarkTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Callee               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
|  -6.8% |    -3 | 100.0% | 44 → 41 | `ZMark::follow_work` | `<unknown>` |

##### `ZMarkYoungRootsTask::work` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                             | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------ | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ZRootsIteratorAllUncolored::apply`                                | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `void ZParallelApply<ZNMethodsIteratorAll>::apply<NMethodClosure>` | `<unknown>` |

##### `ZRelocate::relocate_object` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                          | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ZObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `ZRelocateWork<ZRelocateSmallAllocator>::relocate_object` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                      | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 10.0% → 0.0% |   1 → 0 | `ZRelocateWork<ZRelocateSmallAllocator>::update_remset_promoted_filter_and_remap_per_field` | `<unknown>` |

##### `ZRemapNMethodClosure::do_nmethod` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `BarrierSetNMethod::is_armed`  | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `ZNMethod::color`              | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `nmethod::fix_oop_relocations` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| -14.3% |    -3 | 100.0% | 21 → 18 | `ZRememberedScanMarkFollowTask::work_inner` | `<unknown>` |

##### `ZRememberedScanMarkFollowTask::work_inner` (`<unknown>`)

| Change | Delta |             % | Samples | Callee               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
| -20.0% |    -3 | 71.4% → 66.7% | 15 → 12 | `ZMark::follow_work` | `<unknown>` |

##### `void OopOopIterateDispatch<ZMarkBarrierFollowOopClosure<false, (ZGenerationIdOptional)1>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                     | Location    |
| ------: | ----: | -----------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `ClassLoaderData::oops_do` | `<unknown>` |

##### `ZBarrierSetNMethod::nmethod_entry_barrier` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                             | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `BarrierSetNMethod::is_armed`      | `<unknown>` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `ZNMethod::nmethod_patch_barriers` | `<unknown>` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `nmethod::fix_oop_relocations`     | `<unknown>` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `sys_icache_invalidate`            | `<unknown>` |

##### `ZCompiledICProtectionBehaviour::lock` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `ZMarkThreadClosure::do_thread` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `StackWatermark::finish_processing` | `<unknown>` |

##### `ZNMethodTableIteration::nmethods_do` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                 | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `ZRemapNMethodClosure::do_nmethod`     | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `ZMarkYoungNMethodClosure::do_nmethod` | `<unknown>` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `ZNMethodUnlinkClosure::do_nmethod`    | `<unknown>` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `nmethod::is_unloading`                | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|  -70.0% |    -7 | 47.6% → 21.4% |  10 → 3 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| +133.3% |    +4 | 14.3% → 50.0% |   3 → 7 | `Matcher::match`                  | `<unknown>` |
| removed |    -3 |  14.3% → 0.0% |   3 → 0 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
| removed |    -1 |   4.8% → 0.0% |   1 → 0 | `PhaseOutput::install_code`       | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                     | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------ | ----------- |
| removed |    -2 | 20.0% → 0.0% |   2 → 0 | `PhaseChaitin::gather_lrg_masks`           | `<unknown>` |
| removed |    -1 | 10.0% → 0.0% |   1 → 0 | `PhaseChaitin::Simplify`                   | `<unknown>` |
| removed |    -1 | 10.0% → 0.0% |   1 → 0 | `PhaseChaitin::build_ifg_virtual`          | `<unknown>` |
| removed |    -1 | 10.0% → 0.0% |   1 → 0 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
| removed |    -1 | 10.0% → 0.0% |   1 → 0 | `PhaseLive::compute`                       | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -13.6% |    -6 | 100.0% | 44 → 38 | `Compile::Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|  -33.3% |    -7 | 47.7% → 36.8% | 21 → 14 | `Compile::Code_Gen`                      | `<unknown>` |
| removed |    -3 |   6.8% → 0.0% |   3 → 0 | `CallGenerator::for_inline`              | `<unknown>` |
|  +60.0% |    +3 | 11.4% → 21.1% |   5 → 8 | `ParseGenerator::generate`               | `<unknown>` |
|   -6.7% |    -1 | 34.1% → 36.8% | 15 → 14 | `Compile::Optimize`                      | `<unknown>` |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                           | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------- | ----------- |
|  -36.4% |    -4 | 91.7% → 100.0% |  11 → 7 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| removed |    -1 |    8.3% → 0.0% |   1 → 0 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `CompileBroker::compile_method` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------- | ----------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `CompileBroker::compile_method`         | `<unknown>` |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `CompileBroker::compile_method_base`    | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `DirectivesStack::getMatchingDirective` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -36.4% |    -4 | 100.0% |  11 → 7 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| removed |    -3 |  27.3% → 0.0% |   3 → 0 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
|  -75.0% |    -3 | 36.4% → 14.3% |   4 → 1 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
| +200.0% |    +2 |  9.1% → 42.9% |   1 → 3 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `IdealLoopTree::loop_predication`      | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `MultiNode::is_CFG`                    | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                      | Location    |
| ------: | ----: | -------------: | ------: | --------------------------- | ----------- |
|  -14.3% |    -1 | 77.8% → 100.0% |   7 → 6 | `IR::IR`                    | `<unknown>` |
| removed |    -1 |   11.1% → 0.0% |   1 → 0 | `IR::compute_code`          | `<unknown>` |
| removed |    -1 |   11.1% → 0.0% |   1 → 0 | `IR::eliminate_null_checks` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -42.9% |    -3 | 100.0% |   7 → 4 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `CompileBroker::compile_method_base` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `Mutex::lock`                         | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseCFG::global_code_motion` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                     | Location    |
| ------: | ----: | -----------: | ------: | -------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `PhaseCFG::schedule_late`  | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseCFG::schedule_early` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                           | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `PhaseIdealLoop::get_early_ctrl` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                                      | Location    |
| -----: | ----: | -------------: | ------: | ------------------------------------------- | ----------- |
| -66.7% |    -2 | 75.0% → 100.0% |   3 → 1 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `ciBytecodeStream::get_method` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                            | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ciObjectFactory::get_metadata`   | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `ciEnv::get_method_by_index_impl` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|  -13.6% |    -6 | 72.1% → 64.4% | 44 → 38 | `C2Compiler::compile_method`    | `<unknown>` |
|  +25.0% |    +4 | 26.2% → 33.9% | 16 → 20 | `Compiler::compile_method`      | `<unknown>` |
| removed |    -1 |   1.6% → 0.0% |   1 → 0 | `CompilationLog::log_compile`   | `<unknown>` |
|     new |    +1 |   0.0% → 1.7% |   0 → 1 | `ciEnv::get_method_from_handle` | `<unknown>` |

##### `PhaseCFG::schedule_late` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Node_Backward_Iterator::next`      | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseCFG::insert_anti_dependences` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                        | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `Node::unique_ctrl_out_or_null`               | `<unknown>` |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|   Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| -------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|      new |   +66 | 0.0% → 3.1% |  0 → 66 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|      new |   +52 | 0.0% → 2.5% |  0 → 52 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +3900.0% |   +39 | 0.1% → 1.9% |  1 → 40 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|      new |   +37 | 0.0% → 1.8% |  0 → 37 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
| +3600.0% |   +36 | 0.1% → 1.8% |  1 → 37 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|      new |   +29 | 0.0% → 1.4% |  0 → 29 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|      new |   +24 | 0.0% → 1.1% |  0 → 24 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|   +38.0% |   +19 |        3.3% | 50 → 69 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  +136.4% |   +15 | 0.7% → 1.2% | 11 → 26 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|      new |    +9 | 0.0% → 0.4% |   0 → 9 | `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  +450.0% |    +9 | 0.1% → 0.5% |  2 → 11 | `ZBarrierSetRuntime::load_barrier_on_oop_field_preloaded` ← `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `[unknown]`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  +112.5% |    +9 | 0.5% → 0.8% |  8 → 17 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|      new |    +9 | 0.0% → 0.4% |   0 → 9 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|      new |    +8 | 0.0% → 0.4% |   0 → 8 | `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   +47.1% |    +8 | 1.1% → 1.2% | 17 → 25 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +350.0% |    +7 | 0.1% → 0.4% |   2 → 9 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  +700.0% |    +7 | 0.1% → 0.4% |   1 → 8 | `doubleValue` (`java.lang.Double`) ← `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  +700.0% |    +7 | 0.1% → 0.4% |   1 → 8 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy` ← `addAll` (`java.util.ArrayList`) ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|      new |    +7 | 0.0% → 0.3% |   0 → 7 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|   +85.7% |    +6 | 0.5% → 0.6% |  7 → 13 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |            % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  -75.0% |   -12 |  1.1% → 0.2% |  16 → 4 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -64.7% |   -11 |  1.1% → 0.3% |  17 → 6 | `ZUtils::fill` ← `ZObjArrayAllocator::initialize` ← `MemAllocator::allocate` ← `ZCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -80.0% |    -8 |  0.7% → 0.1% |  10 → 2 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -58.3% |    -7 |  0.8% → 0.2% |  12 → 5 | `ZUtils::fill` ← `ZObjArrayAllocator::initialize` ← `MemAllocator::allocate` ← `ZCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -50.0% |    -7 |  0.9% → 0.3% |  14 → 7 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy` ← `addAll` (`java.util.ArrayList`) ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -37.5% |    -6 |  1.1% → 0.5% | 16 → 10 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -60.0% |    -6 |  0.7% → 0.2% |  10 → 4 | `zero_blocks` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `grow` ← `add` ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                         |
|  -75.0% |    -6 |  0.5% → 0.1% |   8 → 2 | `zero_blocks` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `grow` ← `add` ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  -62.5% |    -5 |  0.5% → 0.1% |   8 → 3 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -33.3% |    -5 |  1.0% → 0.5% | 15 → 10 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -33.3% |    -5 |  1.0% → 0.5% | 15 → 10 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -71.4% |    -5 |  0.5% → 0.1% |   7 → 2 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -50.0% |    -4 |  0.5% → 0.2% |   8 → 4 | `ZMark::mark_and_follow` ← `ZMark::drain` ← `ZMark::follow_work` ← `ZMarkTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -4 |  0.3% → 0.0% |   4 → 0 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -50.0% |    -4 |  0.5% → 0.2% |   8 → 4 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -66.7% |    -4 |  0.4% → 0.1% |   6 → 2 | `elementData` (`java.util.ArrayList`) ← `get` ← `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -4 |  0.3% → 0.0% |   4 → 0 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `grow` ← `add` ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -57.1% |    -4 |  0.5% → 0.1% |   7 → 3 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x00000080011a3188`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -4 |  0.3% → 0.0% |   4 → 0 | `inflate_fast` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.io.FilterInputStream`) ← `transferTo` (`java.io.InputStream`) ← `copy` (`java.nio.file.Files`) ← `extractResource` (`org.renaissance.core.ResourceUtils`) ← `extractResources` ← `createClassLoaderForModule` (`org.renaissance.core.ModuleLoader`) ← `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`) ← `launchHarnessClass` ← `main`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -80.0% |    -4 | 0.3% → <0.1% |   5 → 1 | `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` ← `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` ← `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` ← `void ZIndexDistributorClaimTree::claim_and_do<void ZPageTableParallelIterator::do_pages<void ZGenerationPagesParallelIterator::do_pages<ZRemapYoungRootsTask::work()::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(ZPage*)>(ZRemapYoungRootsTask::work()::'lambda'(ZPage*))::'lambda'(int)>` ← `ZRemapYoungRootsTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
