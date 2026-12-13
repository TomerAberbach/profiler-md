# Sampling profile diff

Collected 4,682 → 4,436 samples (-246 samples, -5.3%).

| Category          | Change | Delta |             % |       Samples |
| ----------------- | -----: | ----: | ------------: | ------------: |
| Ours              |  -3.8% |  -101 | 57.4% → 58.3% | 2,688 → 2,587 |
| Native            |  -6.0% |   -66 | 23.7% → 23.5% | 1,109 → 1,043 |
| Standard library  |  -5.9% |   -39 | 14.2% → 14.1% |     665 → 626 |
| Garbage collector | -25.2% |   -27 |   2.3% → 1.8% |      107 → 80 |
| JIT               | -31.3% |   -20 |   1.4% → 1.0% |       64 → 44 |
| Compiler          | +14.3% |    +7 |   1.0% → 1.3% |       49 → 56 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 4,424 → 4,187 samples (94.5% → 94.4%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 4,424 → 4,187 samples (94.5% → 94.4%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 4,154 → 3,880 samples (88.7% → 87.5%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 4,108 → 3,842 samples (87.7% → 86.6%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 4,108 → 3,839 samples (87.7% → 86.5%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── 1,773 → 1,572 samples (37.9% → 35.4%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 1,321 → 1,150 samples (28.2% → 25.9%, self 7.6% → 7.4%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 902 → 777 samples (19.3% → 17.5%, self 18.8% → 17.4%) distance
│       │   │       │   │   │   └── 19 → 5 samples (0.4% → 0.1%) doubleValue at java.lang.Double
│       │   │       │   │   └── 53 → 40 samples (1.1% → 0.9%) get at java.util.ArrayList
│       │   │       │   │       ├── 39 → 38 samples (0.8% → 0.9%, self 3.1% → 3.4% globally) elementData
│       │   │       │   │       └── 14 → 2 samples (0.3% → <0.1%, self 0.9% → 0.6% globally) checkIndex at java.util.Objects
│       │   │       │   └── … 452 → 422 samples (9.7% → 9.5%, self 2.4% → 1.9%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │       ├── 122 → 110 samples (2.6% → 2.5%, self 1.3% → 1.1%) add at java.util.ArrayList
│       │   │       │       │   └── 63 samples (1.3% → 1.4%) 3 more callees, led by (1.3% → 1.4%) grow at java.util.ArrayList
│       │   │       │       └── 218 → 226 samples (4.7% → 5.1%) 6 more callees, led by (3.3% → 3.6%) computeIfAbsent at java.util.HashMap
│       │   │       ├── 1,499 → 1,561 samples (32.0% → 35.2%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 1,498 → 1,560 samples (32.0% → 35.2%, self 9.8% → 10.3%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 966 → 1,027 samples (20.6% → 23.2%, self 18.2% → 20.7%) accumulate
│       │   │       │       │   └── 113 → 107 samples (2.4%) doubleValue at java.lang.Double
│       │   │       │       └── 72 → 78 samples (1.5% → 1.8%) get at java.util.ArrayList …
│       │   │       ├── 438 → 354 samples (9.4% → 8.0%) join at java.util.concurrent.ForkJoinTask
│       │   │       │   └── 436 → 353 samples (9.3% → 8.0%) awaitDone
│       │   │       │       ├── … 380 → 310 samples (8.1% → 7.0%, self 13.8% → 14.0% globally) __psynch_cvwait
│       │   │       │       └── 37 → 27 samples (0.8% → 0.6%, self 0.5%) helpJoin at java.util.concurrent.ForkJoinPool
│       │   │       │           └── … 12 → 6 samples (0.3% → 0.1%, self 1.0% → 0.9% globally) __psynch_cvsignal
│       │   │       ├── … 350 → 309 samples (7.5% → 7.0%) merge at java.util.HashMap
│       │   │       │   ├── 238 → 225 samples (5.1%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda
│       │   │       │   │   └── 238 → 224 samples (5.1% → 5.0%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │   │       ├── 157 → 152 samples (3.4%) addAll at java.util.ArrayList
│       │   │       │   │       │   ├── … 63 → 49 samples (1.3% → 1.1%) arrayof_jint_disjoint_arraycopy
│       │   │       │   │       │   │   └── 61 → 40 samples (1.3% → 0.9%, self 5.0% → 4.6% globally) forward_copy_longs
│       │   │       │   │       │   └── 77 → 83 samples (1.6% → 1.9%) 5 more callees, led by (1.1% → 1.3%) arrayof_oop_disjoint_arraycopy
│       │   │       │   │       └── 81 → 72 samples (1.7% → 1.6%) <init> at java.util.ArrayList …
│       │   │       │   ├── 66 → 54 samples (1.4% → 1.2%) arrayof_jint_disjoint_arraycopy …
│       │   │       │   └── 36 → 23 samples (0.8% → 0.5%, self 1.3% → 1.0% globally) zero_blocks
│       │   │       └── 31 → 23 samples (0.7% → 0.5%) 7 more callees, led by (0.1%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask
│       │   └── 44 → 38 samples (0.9%) 4 more callees, led by (0.9% → 0.8%) setDone
│       └── 257 → 296 samples (5.5% → 6.7%) awaitWork …
└── 258 → 249 samples (5.5% → 5.6%) 7 more root frames, led by (4.5% → 4.4%) thread_start
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                                                                        | Location                                                  |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
|   +7.9% |   +67 | 18.2% → 20.7% | 853 → 920 | `accumulate`                                                                                    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +60.0% |    +9 |   0.3% → 0.5% |   15 → 24 | `arrayof_jint_disjoint_arraycopy`                                                               | `<unknown>`                                               |
|   +5.6% |    +8 |   3.1% → 3.4% | 143 → 151 | `elementData`                                                                                   | `java.util.ArrayList`                                     |
|     new |    +5 |   0.0% → 0.1% |     0 → 5 | `G1FullGCCompactTask::copy_object_to_new_location`                                              | `<unknown>`                                               |
|     new |    +5 |   0.0% → 0.1% |     0 → 5 | `PhaseChaitin::Split`                                                                           | `<unknown>`                                               |
|  +27.8% |    +5 |   0.4% → 0.5% |   18 → 23 | `hash`                                                                                          | `java.util.HashMap`                                       |
|  +50.0% |    +4 |   0.2% → 0.3% |    8 → 12 | `copyOf`                                                                                        | `java.util.Arrays`                                        |
| +300.0% |    +3 |  <0.1% → 0.1% |     1 → 4 | `ClassLoaderData::oops_do`                                                                      | `<unknown>`                                               |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `LinearScanWalker::free_collect_inactive_fixed`                                                 | `<unknown>`                                               |
| +100.0% |    +3 |          0.1% |     3 → 6 | `arrayof_oop_disjoint_arraycopy`                                                                | `<unknown>`                                               |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `exec`                                                                                          | `java.util.concurrent.RecursiveTask`                      |
| +150.0% |    +3 |  <0.1% → 0.1% |     2 → 5 | `runWorker`                                                                                     | `java.util.concurrent.ForkJoinPool`                       |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>`    | `<unknown>`                                               |
| +300.0% |    +3 |  <0.1% → 0.1% |     1 → 4 | `void OopOopIterateDispatch<G1AdjustClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>`                                               |
|     new |    +2 |  0.0% → <0.1% |     0 → 2 | `G1BarrierSet::write_ref_array_work`                                                            | `<unknown>`                                               |
|     new |    +2 |  0.0% → <0.1% |     0 → 2 | `G1BarrierSetRuntime::write_ref_array_post_entry`                                               | `<unknown>`                                               |
|     new |    +2 |  0.0% → <0.1% |     0 → 2 | `G1FullGCCompactionPoint::forward`                                                              | `<unknown>`                                               |
|  +40.0% |    +2 |   0.1% → 0.2% |     5 → 7 | `G1FullGCMarker::follow_object`                                                                 | `<unknown>`                                               |
|     new |    +2 |  0.0% → <0.1% |     0 → 2 | `G1MergeHeapRootsTask::G1MergeCardSetClosure::do_heap_region`                                   | `<unknown>`                                               |
|     new |    +2 |  0.0% → <0.1% |     0 → 2 | `LinearScanWalker::alloc_free_reg`                                                              | `<unknown>`                                               |

##### Ours

|  Change | Delta |             % |   Samples | Function                   | Location                                                               |
| ------: | ----: | ------------: | --------: | -------------------------- | ---------------------------------------------------------------------- |
|   +7.9% |   +67 | 18.2% → 20.7% | 853 → 920 | `accumulate`               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| +200.0% |    +2 |  <0.1% → 0.1% |     1 → 3 | `merge`                    | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `<init>`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000` |
| +100.0% |    +1 |         <0.1% |     1 → 2 | `<init>`                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `<init>`                   | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `apply`                    | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`                    |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `average`                  | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `combineResults`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `forkThreshold`            | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `lambda$generateData$4`    | `org.renaissance.jdk.concurrent.JavaKMeans`                            |

##### Native

|  Change | Delta |            % | Samples | Function                                                                                                                                                   | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +60.0% |    +9 |  0.3% → 0.5% | 15 → 24 | `arrayof_jint_disjoint_arraycopy`                                                                                                                          | `<unknown>` |
| +300.0% |    +3 | <0.1% → 0.1% |   1 → 4 | `ClassLoaderData::oops_do`                                                                                                                                 | `<unknown>` |
| +100.0% |    +3 |         0.1% |   3 → 6 | `arrayof_oop_disjoint_arraycopy`                                                                                                                           | `<unknown>` |
|  +50.0% |    +2 |         0.1% |   4 → 6 | `ObjArrayAllocator::initialize`                                                                                                                            | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `Unsafe_Unpark`                                                                                                                                            | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `__mmap`                                                                                                                                                   | `<unknown>` |
|  +25.0% |    +2 |         0.2% |  8 → 10 | `_platform_memset`                                                                                                                                         | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `os::javaTimeNanos`                                                                                                                                        | `<unknown>` |
|  +16.7% |    +2 |         0.3% | 12 → 14 | `semaphore_wait_trap`                                                                                                                                      | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `sys_icache_invalidate`                                                                                                                                    | `<unknown>` |
|  +40.0% |    +2 |  0.1% → 0.2% |   5 → 7 | `tlv_get_addr`                                                                                                                                             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `AccessInternal::PostRuntimeDispatch<G1BarrierSet::AccessBarrier<548964ull, G1BarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `BarrierSetC2::has_load_barrier_nodes`                                                                                                                     | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ClassFileParser::parse_constant_pool_entries`                                                                                                             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ClassFileParser::skip_over_field_signature`                                                                                                               | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ClassVerifier::verify_method`                                                                                                                             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `CollectedHeap::array_allocate`                                                                                                                            | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `FastThreadsListHandle::FastThreadsListHandle`                                                                                                             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `GlobalValueNumbering::GlobalValueNumbering`                                                                                                               | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `HierarchyVisitor<FindMethodsByErasedSig>::run`                                                                                                            | `<unknown>` |

##### Standard library

|  Change | Delta |            % |   Samples | Function                 | Location                                     |
| ------: | ----: | -----------: | --------: | ------------------------ | -------------------------------------------- |
|   +5.6% |    +8 |  3.1% → 3.4% | 143 → 151 | `elementData`            | `java.util.ArrayList`                        |
|  +27.8% |    +5 |  0.4% → 0.5% |   18 → 23 | `hash`                   | `java.util.HashMap`                          |
|  +50.0% |    +4 |  0.2% → 0.3% |    8 → 12 | `copyOf`                 | `java.util.Arrays`                           |
|     new |    +3 |  0.0% → 0.1% |     0 → 3 | `exec`                   | `java.util.concurrent.RecursiveTask`         |
| +150.0% |    +3 | <0.1% → 0.1% |     2 → 5 | `runWorker`              | `java.util.concurrent.ForkJoinPool`          |
| +200.0% |    +2 | <0.1% → 0.1% |     1 → 3 | `addAll`                 | `java.util.ArrayList`                        |
|   +8.0% |    +2 |  0.5% → 0.6% |   25 → 27 | `grow`                   | `java.util.ArrayList`                        |
|     new |    +2 | 0.0% → <0.1% |     0 → 2 | `park`                   | `jdk.internal.misc.Unsafe`                   |
| +200.0% |    +2 | <0.1% → 0.1% |     1 → 3 | `putVal`                 | `java.util.HashMap`                          |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `<init>`                 | `java.util.HashMap`                          |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `add`                    | `java.util.HashSet`                          |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `addConstant`            | `jdk.internal.org.objectweb.asm.SymbolTable` |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `awaitWork`              | `java.util.concurrent.ForkJoinPool`          |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `casAux`                 | `java.util.concurrent.ForkJoinTask`          |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `compareAndSet`          | `java.util.concurrent.atomic.AtomicLong`     |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `exactOutputSizeIfKnown` | `java.util.stream.AbstractPipeline`          |
| +100.0% |    +1 |        <0.1% |     1 → 2 | `get`                    | `java.util.ArrayList`                        |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `getAndAddLong`          | `jdk.internal.misc.Unsafe`                   |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `getChars`               | `java.lang.StringUTF16`                      |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `getEntry`               | `java.util.zip.ZipFile`                      |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                                                             | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------- | ----------- |
|     new |    +5 |  0.0% → 0.1% |   0 → 5 | `G1FullGCCompactTask::copy_object_to_new_location`                                                   | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>`         | `<unknown>` |
| +300.0% |    +3 | <0.1% → 0.1% |   1 → 4 | `void OopOopIterateDispatch<G1AdjustClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`      | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `G1BarrierSet::write_ref_array_work`                                                                 | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `G1BarrierSetRuntime::write_ref_array_post_entry`                                                    | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `G1FullGCCompactionPoint::forward`                                                                   | `<unknown>` |
|  +40.0% |    +2 |  0.1% → 0.2% |   5 → 7 | `G1FullGCMarker::follow_object`                                                                      | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `G1MergeHeapRootsTask::G1MergeCardSetClosure::do_heap_region`                                        | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `G1FromCardCache::clear`                                                                             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `G1FullGCCompactTask::compact_region`                                                                | `<unknown>` |
|  +33.3% |    +1 |         0.1% |   3 → 4 | `G1FullGCMarker::follow_marking_stacks`                                                              | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `G1ParScanThreadState::steal_and_trim_queue`                                                         | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `G1RegionMarkStatsCache::evict_all`                                                                  | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `HeapRegion::update_bot_for_block`                                                                   | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `HeapRegionClaimer::claim_region`                                                                    | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `HeapRegionRemSet::clear`                                                                            | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `g1_post_barrier_slow`                                                                               | `<unknown>` |
| +100.0% |    +1 |        <0.1% |   1 → 2 | `void HeapRegion::apply_to_marked_objects<G1AdjustLiveClosure>`                                      | `<unknown>` |
|  +25.0% |    +1 |         0.1% |   4 → 5 | `void OopOopIterateDispatch<G1MarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|  +25.0% |    +1 |         0.1% |   4 → 5 | `void objArrayOopDesc::oop_iterate_range<G1MarkAndPushClosure>`                                      | `<unknown>` |

##### Compiler

| Change | Delta |            % | Samples | Function                                        | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------------------- | ----------- |
|    new |    +5 |  0.0% → 0.1% |   0 → 5 | `PhaseChaitin::Split`                           | `<unknown>` |
|    new |    +3 |  0.0% → 0.1% |   0 → 3 | `LinearScanWalker::free_collect_inactive_fixed` | `<unknown>` |
|    new |    +2 | 0.0% → <0.1% |   0 → 2 | `LinearScanWalker::alloc_free_reg`              | `<unknown>` |
|    new |    +2 | 0.0% → <0.1% |   0 → 2 | `Node_Backward_Iterator::next`                  | `<unknown>` |
|    new |    +2 | 0.0% → <0.1% |   0 → 2 | `PhaseCFG::schedule_local`                      | `<unknown>` |
|    new |    +2 | 0.0% → <0.1% |   0 → 2 | `PhaseLive::add_liveout`                        | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Compile::final_graph_reshaping_walk`           | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphBuilder::iterate_bytecodes_for_block`     | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `IfNode::Ideal_common`                          | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `IfNode::Value`                                 | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `IndexSetIterator::advance_and_next`            | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LIR_List::checkcast`                           | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LoadNNode::Opcode`                             | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LoopNode::is_valid_counted_loop`               | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Matcher::Label_Root`                           | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `MergeMemNode::MergeMemNode`                    | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Node::add_req`                                 | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Node::is_CFG`                                  | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Node::jvms`                                    | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Node::latency`                                 | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                                                          | Location                                                   |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------------------------------- | ---------------------------------------------------------- |
|  -12.6% |  -111 | 18.8% → 17.4% | 881 → 770 | `distance`                                                                        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -14.0% |   -33 |   5.0% → 4.6% | 236 → 203 | `forward_copy_longs`                                                              | `<unknown>`                                                |
|   -4.5% |   -29 | 13.8% → 14.0% | 648 → 619 | `__psynch_cvwait`                                                                 | `<unknown>`                                                |
|   -8.1% |   -29 |   7.6% → 7.4% | 357 → 328 | `findNearestCentroid`                                                             | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -23.2% |   -26 |   2.4% → 1.9% |  112 → 86 | `collectClusters`                                                                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -15.2% |   -20 |   2.8% → 2.5% | 132 → 112 | `doubleValue`                                                                     | `java.lang.Double`                                         |
|  -26.7% |   -16 |   1.3% → 1.0% |   60 → 44 | `zero_blocks`                                                                     | `<unknown>`                                                |
|  -33.3% |   -14 |   0.9% → 0.6% |   42 → 28 | `checkIndex`                                                                      | `java.util.Objects`                                        |
|  -20.3% |   -12 |   1.3% → 1.1% |   59 → 47 | `add`                                                                             | `java.util.ArrayList`                                      |
| removed |    -8 |   0.2% → 0.0% |     8 → 0 | `G1FullGCResetMetadataTask::G1ResetMetadataClosure::scrub_skip_compacting_region` | `<unknown>`                                                |
|  -16.7% |    -8 |   1.0% → 0.9% |   48 → 40 | `__psynch_cvsignal`                                                               | `<unknown>`                                                |
|  -58.3% |    -7 |   0.3% → 0.1% |    12 → 5 | `__psynch_mutexwait`                                                              | `<unknown>`                                                |
|  -87.5% |    -7 |  0.2% → <0.1% |     8 → 1 | `newLength`                                                                       | `jdk.internal.util.ArraysSupport`                          |
|  -87.5% |    -7 |  0.2% → <0.1% |     8 → 1 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`                          | `<unknown>`                                                |
|  -23.1% |    -6 |   0.6% → 0.5% |   26 → 20 | `G1FullGCMarker::mark_object`                                                     | `<unknown>`                                                |
|  -60.0% |    -6 |   0.2% → 0.1% |    10 → 4 | `G1ParScanThreadState::do_copy_to_survivor_space`                                 | `<unknown>`                                                |
| removed |    -6 |   0.1% → 0.0% |     6 → 0 | `G1ParScanThreadState::do_partial_array`                                          | `<unknown>`                                                |
|  -66.7% |    -6 |   0.2% → 0.1% |     9 → 3 | `G1RegionMarkStatsCache::add_live_words`                                          | `<unknown>`                                                |
| removed |    -5 |   0.1% → 0.0% |     5 → 0 | `ClassLoaderDataGraphKlassIteratorAtomic::next_klass`                             | `<unknown>`                                                |
| removed |    -5 |   0.1% → 0.0% |     5 → 0 | `G1ParScanThreadState::trim_queue_to_threshold`                                   | `<unknown>`                                                |

##### Ours

|  Change | Delta |             % |   Samples | Function              | Location                                                               |
| ------: | ----: | ------------: | --------: | --------------------- | ---------------------------------------------------------------------- |
|  -12.6% |  -111 | 18.8% → 17.4% | 881 → 770 | `distance`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|   -8.1% |   -29 |   7.6% → 7.4% | 357 → 328 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  -23.2% |   -26 |   2.4% → 1.9% |  112 → 86 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|   -1.1% |    -5 |  9.8% → 10.3% | 460 → 455 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| removed |    -3 |   0.1% → 0.0% |     3 → 0 | `accept`              | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000` |
|  -40.0% |    -2 |          0.1% |     5 → 3 | `add`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  -66.7% |    -2 |  0.1% → <0.1% |     3 → 1 | `createSubtask`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| removed |    -1 |  <0.1% → 0.0% |     1 → 0 | `createSubtask`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |

##### Native

|  Change | Delta |             % |   Samples | Function                                                                                                                                                   | Location    |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -14.0% |   -33 |   5.0% → 4.6% | 236 → 203 | `forward_copy_longs`                                                                                                                                       | `<unknown>` |
|   -4.5% |   -29 | 13.8% → 14.0% | 648 → 619 | `__psynch_cvwait`                                                                                                                                          | `<unknown>` |
|  -16.7% |    -8 |   1.0% → 0.9% |   48 → 40 | `__psynch_cvsignal`                                                                                                                                        | `<unknown>` |
|  -58.3% |    -7 |   0.3% → 0.1% |    12 → 5 | `__psynch_mutexwait`                                                                                                                                       | `<unknown>` |
| removed |    -5 |   0.1% → 0.0% |     5 → 0 | `ClassLoaderDataGraphKlassIteratorAtomic::next_klass`                                                                                                      | `<unknown>` |
|  -83.3% |    -5 |  0.1% → <0.1% |     6 → 1 | `_sigtramp`                                                                                                                                                | `<unknown>` |
|  -37.5% |    -3 |   0.2% → 0.1% |     8 → 5 | `inflate_fast`                                                                                                                                             | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `AccessInternal::PostRuntimeDispatch<G1BarrierSet::AccessBarrier<544868ull, G1BarrierSet>, (AccessInternal::BarrierType)2, 544868ull>::oop_access_barrier` | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `Continuation::is_return_barrier_entry`                                                                                                                    | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `InstanceKlass::clean_weak_instanceklass_links`                                                                                                            | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `JavaThreadParkedState::JavaThreadParkedState`                                                                                                             | `<unknown>` |
|  -10.0% |    -2 |          0.4% |   20 → 18 | `_platform_bzero`                                                                                                                                          | `<unknown>` |
| removed |    -1 |  <0.1% → 0.0% |     1 → 0 | `Arena::contains`                                                                                                                                          | `<unknown>` |
| removed |    -1 |  <0.1% → 0.0% |     1 → 0 | `ClassFileParser::parse_constant_pool`                                                                                                                     | `<unknown>` |
| removed |    -1 |  <0.1% → 0.0% |     1 → 0 | `ClassFileParser::parse_method`                                                                                                                            | `<unknown>` |
| removed |    -1 |  <0.1% → 0.0% |     1 → 0 | `ClassLoaderData::is_alive`                                                                                                                                | `<unknown>` |
| removed |    -1 |  <0.1% → 0.0% |     1 → 0 | `ComputeLinearScanOrder::assign_loop_depth`                                                                                                                | `<unknown>` |
| removed |    -1 |  <0.1% → 0.0% |     1 → 0 | `ConstantPool::copy_entry_to`                                                                                                                              | `<unknown>` |
| removed |    -1 |  <0.1% → 0.0% |     1 → 0 | `Dependencies::assert_common_1`                                                                                                                            | `<unknown>` |
| removed |    -1 |  <0.1% → 0.0% |     1 → 0 | `Dictionary::find`                                                                                                                                         | `<unknown>` |

##### Standard library

|  Change | Delta |            % |   Samples | Function                    | Location                                           |
| ------: | ----: | -----------: | --------: | --------------------------- | -------------------------------------------------- |
|  -15.2% |   -20 |  2.8% → 2.5% | 132 → 112 | `doubleValue`               | `java.lang.Double`                                 |
|  -33.3% |   -14 |  0.9% → 0.6% |   42 → 28 | `checkIndex`                | `java.util.Objects`                                |
|  -20.3% |   -12 |  1.3% → 1.1% |   59 → 47 | `add`                       | `java.util.ArrayList`                              |
|  -87.5% |    -7 | 0.2% → <0.1% |     8 → 1 | `newLength`                 | `jdk.internal.util.ArraysSupport`                  |
|  -71.4% |    -5 | 0.1% → <0.1% |     7 → 2 | `scan`                      | `java.util.concurrent.ForkJoinPool`                |
|  -16.7% |    -4 |         0.5% |   24 → 20 | `helpJoin`                  | `java.util.concurrent.ForkJoinPool`                |
|  -66.7% |    -4 | 0.1% → <0.1% |     6 → 2 | `tryRemoveAndExec`          | `java.util.concurrent.ForkJoinPool$WorkQueue`      |
|   -2.2% |    -3 |  2.9% → 3.0% | 134 → 131 | `computeIfAbsent`           | `java.util.HashMap`                                |
| removed |    -3 |  0.1% → 0.0% |     3 → 0 | `getAndSetAccess`           | `java.util.concurrent.ForkJoinPool$WorkQueue`      |
|  -30.0% |    -3 |         0.2% |    10 → 7 | `merge`                     | `java.util.HashMap`                                |
| removed |    -3 |  0.1% → 0.0% |     3 → 0 | `signalWaiters`             | `java.util.concurrent.ForkJoinTask`                |
| removed |    -2 | <0.1% → 0.0% |     2 → 0 | `doExec`                    | `java.util.concurrent.ForkJoinTask`                |
| removed |    -2 | <0.1% → 0.0% |     2 → 0 | `resize`                    | `java.util.HashMap`                                |
| removed |    -2 | <0.1% → 0.0% |     2 → 0 | `size`                      | `java.util.ArrayList`                              |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `<init>`                    | `java.util.Spliterators$DoubleArraySpliterator`    |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `<init>`                    | `java.util.zip.ZipFile$ZipFileInflaterInputStream` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `accept`                    | `java.util.stream.IntPipeline$1$1`                 |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `addConstantIntegerOrFloat` | `jdk.internal.org.objectweb.asm.SymbolTable`       |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `advance`                   | `java.util.concurrent.ConcurrentHashMap$Traverser` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `begin`                     | `java.util.stream.Nodes$FixedNodeBuilder`          |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                                                                                     | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -8 |  0.2% → 0.0% |   8 → 0 | `G1FullGCResetMetadataTask::G1ResetMetadataClosure::scrub_skip_compacting_region`                                            | `<unknown>` |
|  -87.5% |    -7 | 0.2% → <0.1% |   8 → 1 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`                                                                     | `<unknown>` |
|  -23.1% |    -6 |  0.6% → 0.5% | 26 → 20 | `G1FullGCMarker::mark_object`                                                                                                | `<unknown>` |
|  -60.0% |    -6 |  0.2% → 0.1% |  10 → 4 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
| removed |    -6 |  0.1% → 0.0% |   6 → 0 | `G1ParScanThreadState::do_partial_array`                                                                                     | `<unknown>` |
|  -66.7% |    -6 |  0.2% → 0.1% |   9 → 3 | `G1RegionMarkStatsCache::add_live_words`                                                                                     | `<unknown>` |
| removed |    -5 |  0.1% → 0.0% |   5 → 0 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `<unknown>` |
| removed |    -4 |  0.1% → 0.0% |   4 → 0 | `G1FullGCMarker::publish_and_drain_oop_tasks`                                                                                | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `G1BarrierSet::invalidate`                                                                                                   | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `void G1ScanClosureBase::handle_non_cset_obj_common<narrowOop>`                                                              | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `G1FullGCMarker::complete_marking`                                                                                           | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `G1MonitoringSupport::recalculate_sizes`                                                                                     | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `G1MonotonicArena::slot_size`                                                                                                | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `HeapRegionManager::allocate_free_region`                                                                                    | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `void OopOopIterateBoundedDispatch<G1AdjustClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>`               | `<unknown>` |

##### JIT

|  Change | Delta |            % | Samples | Function                  | Location    |
| ------: | ----: | -----------: | ------: | ------------------------- | ----------- |
|  -26.7% |   -16 |  1.3% → 1.0% | 60 → 44 | `zero_blocks`             | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `vtable stub`             | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `I2C/C2I adapters(0xbbb)` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `itable stub`             | `<unknown>` |

##### Compiler

|  Change | Delta |            % | Samples | Function                                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -5 |  0.1% → 0.0% |   5 → 0 | `PhaseChaitin::gather_lrg_masks`               | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `PhaseAggressiveCoalesce::insert_copies`       | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `PhaseIdealLoop::Dominators`                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `BufferNode::Allocator::allocate`              | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Canonicalizer::do_Constant`                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Compile::disconnect_useless_nodes`            | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ConnectionGraph::compute_escape`              | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `GraphBuilder::state_at_entry`                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `LIRGenerator::state_for`                      | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `MachCallJavaNode::in_RegMask`                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Matcher::is_vshift_con_pattern`               | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Matcher::match_tree`                          | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Matcher::xform`                               | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Node::is_iteratively_computed`                | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Node::pinned`                                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Node::replace_edge`                           | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `OopFlow::compute_reach`                       | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseCFG::schedule_pinned_nodes`              | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseChaitin::build_ifg_virtual`              | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseChaitin::compute_initial_block_pressure` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
|  +7.9% |   +67 | 100.0% | 853 → 920 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
| +50.0% |    +4 | 53.3% → 50.0% |  8 → 12 | `copyOf` | `java.util.Arrays`    |
| +80.0% |    +4 | 33.3% → 37.5% |   5 → 9 | `grow`   | `java.util.ArrayList` |
| +50.0% |    +1 | 13.3% → 12.5% |   2 → 3 | `merge`  | `java.util.HashMap`   |

##### `elementData` (`java.util.ArrayList`)

| Change | Delta |      % |   Samples | Caller | Location              |
| -----: | ----: | -----: | --------: | ------ | --------------------- |
|  +5.6% |    +8 | 100.0% | 143 → 151 | `get`  | `java.util.ArrayList` |

##### `G1FullGCCompactTask::copy_object_to_new_location` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                               | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `G1FullGCCompactTask::G1CompactRegionClosure::apply` | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `G1FullGCCompactTask::compact_region`                | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `hash` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller            | Location            |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------- |
|  +29.4% |    +5 | 94.4% → 95.7% | 17 → 22 | `computeIfAbsent` | `java.util.HashMap` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `merge`           | `java.util.HashMap` |
|     new |    +1 |   0.0% → 4.3% |   0 → 1 | `putMapEntries`   | `java.util.HashMap` |

##### `copyOf` (`java.util.Arrays`)

|  Change | Delta |             % | Samples | Caller    | Location              |
| ------: | ----: | ------------: | ------: | --------- | --------------------- |
| +100.0% |    +2 | 25.0% → 33.3% |   2 → 4 | `grow`    | `java.util.ArrayList` |
|  +33.3% |    +2 | 75.0% → 66.7% |   6 → 8 | `toArray` | `java.util.ArrayList` |

##### `ClassLoaderData::oops_do` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                        | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `G1FullGCMarker::publish_and_drain_oop_tasks` | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_fixed` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller   | Location              |
| ------: | ----: | -----: | ------: | -------- | --------------------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `addAll` | `java.util.ArrayList` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |             % | Samples | Caller   | Location                            |
| -----: | ----: | ------------: | ------: | -------- | ----------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |      % | Samples | Caller | Location                                    |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `G1FullGCPrepareTask::work` | `<unknown>` |

##### `void OopOopIterateDispatch<G1AdjustClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                          | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------- | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `void HeapRegion::apply_to_marked_objects<G1AdjustLiveClosure>` | `<unknown>` |

##### `G1BarrierSet::write_ref_array_work` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `addAll` | `java.util.ArrayList` |

##### `G1BarrierSetRuntime::write_ref_array_post_entry` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `addAll` | `java.util.ArrayList` |

##### `G1FullGCCompactionPoint::forward` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>` | `<unknown>` |

##### `G1FullGCMarker::follow_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                        | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| +50.0% |    +1 | 40.0% → 42.9% |   2 → 3 | `G1FullGCMarker::follow_marking_stacks`       | `<unknown>` |
| +33.3% |    +1 | 60.0% → 57.1% |   3 → 4 | `G1FullGCMarker::publish_and_drain_oop_tasks` | `<unknown>` |

##### `G1MergeHeapRootsTask::G1MergeCardSetClosure::do_heap_region` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                    | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1MergeHeapRootsTask::G1CombinedClosure::do_heap_region` | `<unknown>` |

##### `LinearScanWalker::alloc_free_reg` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |            % | Samples | Caller           | Location                                                   |
| -----: | ----: | -----------: | ------: | ---------------- | ---------------------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000`)

| Change | Delta |             % | Samples | Caller             | Location                                     |
| -----: | ----: | ------------: | ------: | ------------------ | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |      % | Samples | Caller          | Location                                                   |
| ------: | ----: | -----: | ------: | --------------- | ---------------------------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

| Change | Delta |             % | Samples | Caller  | Location            |
| -----: | ----: | ------------: | ------: | ------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `merge` | `java.util.HashMap` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller                   | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Caller  | Location                                                                              |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000a8011a3940` |

##### `lambda$generateData$4` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % | Samples | Caller  | Location                                            |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| +50.0% |    +2 | 100.0% |   4 → 6 | `MemAllocator::allocate` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location                   |
| -----: | ----: | ------------: | ------: | -------- | -------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `__mmap` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `os::pd_uncommit_memory` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                     | Location    |
| -----: | ----: | -------------: | ------: | ------------------------------------------ | ----------- |
| +12.5% |    +1 | 100.0% → 90.0% |   8 → 9 | `MemAllocator::allocate`                   | `<unknown>` |
|    new |    +1 |   0.0% → 10.0% |   0 → 1 | `PhaseMacroExpand::expand_allocate_common` | `<unknown>` |

##### `os::javaTimeNanos` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                | Location                                    |
| -----: | ----: | -----------: | ------: | --------------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `getVmStartNanos`     | `org.renaissance.harness.RenaissanceSuite$` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `os::elapsed_counter` | `<unknown>`                                 |

##### `semaphore_wait_trap` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
| +11.1% |    +1 | 75.0% → 71.4% |  9 → 10 | `WorkerThread::run`       | `<unknown>` |
|    new |    +1 |   0.0% → 7.1% |   0 → 1 | `WorkerThreads::run_task` | `<unknown>` |

##### `sys_icache_invalidate` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                           | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `CompiledIC::set_to_monomorphic` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `nmethod::nmethod`               | `<unknown>` |

##### `tlv_get_addr` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `LinkResolver::resolve_static_call` | `<unknown>` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `Matcher::ReduceInst`               | `<unknown>` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `PhaseBlockLayout::find_edges`      | `<unknown>` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `PhaseValues::intcon`               | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `Symbol::as_unicode`                | `<unknown>` |

##### `AccessInternal::PostRuntimeDispatch<G1BarrierSet::AccessBarrier<548964ull, G1BarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` (`<unknown>`)

| Change | Delta |             % | Samples | Caller         | Location    |
| -----: | ----: | ------------: | ------: | -------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Parker::park` | `<unknown>` |

##### `BarrierSetC2::has_load_barrier_nodes` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIterGVN::PhaseIterGVN` | `<unknown>` |

##### `ClassFileParser::parse_constant_pool_entries` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ClassFileParser::parse_constant_pool` | `<unknown>` |

##### `ClassFileParser::skip_over_field_signature` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                           | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ClassFileParser::verify_legal_method_signature` | `<unknown>` |

##### `ClassVerifier::verify_method` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ClassVerifier::verify_class` | `<unknown>` |

##### `CollectedHeap::array_allocate` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `FastThreadsListHandle::FastThreadsListHandle` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location                   |
| -----: | ----: | ------------: | ------: | -------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `GlobalValueNumbering::GlobalValueNumbering` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Compilation::build_hir` | `<unknown>` |

##### `HierarchyVisitor<FindMethodsByErasedSig>::run` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                     | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `DefaultMethods::generate_default_methods` | `<unknown>` |

##### `addAll` (`java.util.ArrayList`)

|  Change | Delta |      % | Samples | Caller           | Location                                    |
| ------: | ----: | -----: | ------: | ---------------- | ------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `grow` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller | Location              |
| -----: | ----: | ------------: | ------: | ------ | --------------------- |
| +14.3% |    +1 | 28.0% → 29.6% |   7 → 8 | `add`  | `java.util.ArrayList` |
|  +5.6% |    +1 | 72.0% → 70.4% | 18 → 19 | `grow` | `java.util.ArrayList` |

##### `park` (`jdk.internal.misc.Unsafe`)

| Change | Delta |             % | Samples | Caller | Location                                 |
| -----: | ----: | ------------: | ------: | ------ | ---------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `park` | `java.util.concurrent.locks.LockSupport` |

##### `putVal` (`java.util.HashMap`)

|  Change | Delta |      % | Samples | Caller          | Location            |
| ------: | ----: | -----: | ------: | --------------- | ------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `putMapEntries` | `java.util.HashMap` |

##### `<init>` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller  | Location                                    |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `add` (`java.util.HashSet`)

| Change | Delta |             % | Samples | Caller   | Location                       |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `addAll` | `java.util.AbstractCollection` |

##### `addConstant` (`jdk.internal.org.objectweb.asm.SymbolTable`)

| Change | Delta |             % | Samples | Caller         | Location                                      |
| -----: | ----: | ------------: | ------: | -------------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visitLdcInsn` | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % | Samples | Caller      | Location                            |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `casAux` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % | Samples | Caller      | Location                            |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `compareAndSet` (`java.util.concurrent.atomic.AtomicLong`)

| Change | Delta |             % | Samples | Caller | Location           |
| -----: | ----: | ------------: | ------: | ------ | ------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `next` | `java.util.Random` |

##### `exactOutputSizeIfKnown` (`java.util.stream.AbstractPipeline`)

| Change | Delta |             % | Samples | Caller     | Location                            |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `evaluate` | `java.util.stream.AbstractPipeline` |

##### `get` (`java.util.ArrayList`)

| Change | Delta |            % | Samples | Caller      | Location                                                  |
| -----: | ----: | -----------: | ------: | ----------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `getAndAddLong` (`jdk.internal.misc.Unsafe`)

| Change | Delta |             % | Samples | Caller         | Location                            |
| -----: | ----: | ------------: | ------: | -------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getAndAddCtl` | `java.util.concurrent.ForkJoinPool` |

##### `getChars` (`java.lang.StringUTF16`)

| Change | Delta |             % | Samples | Caller    | Location                |
| -----: | ----: | ------------: | ------: | --------- | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `toChars` | `java.lang.StringUTF16` |

##### `getEntry` (`java.util.zip.ZipFile`)

| Change | Delta |             % | Samples | Caller     | Location                |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getEntry` | `java.util.jar.JarFile` |

##### `G1FromCardCache::clear` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1RemSetTrackingPolicy::update_at_allocate` | `<unknown>` |

##### `G1FullGCCompactTask::compact_region` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1FullGCCompactTask::work` | `<unknown>` |

##### `G1FullGCMarker::follow_marking_stacks` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `G1FullGCMarker::complete_marking` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1RegionMarkStatsCache::evict_all` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1FullGCMarkTask::work` | `<unknown>` |

##### `HeapRegion::update_bot_for_block` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>` | `<unknown>` |

##### `HeapRegionClaimer::claim_region` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CollectedHeap::par_iterate_regions_array` | `<unknown>` |

##### `HeapRegionRemSet::clear` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                 | Location    |
| -----: | ----: | ------------: | ------: | ---------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `HeapRegion::hr_clear` | `<unknown>` |

##### `g1_post_barrier_slow` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location                                               |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `void HeapRegion::apply_to_marked_objects<G1AdjustLiveClosure>` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                  | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `G1AdjustRegionClosure::do_heap_region` | `<unknown>` |

##### `void OopOopIterateDispatch<G1MarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| +50.0% |    +1 | 50.0% → 60.0% |   2 → 3 | `G1FullGCMarker::follow_marking_stacks` | `<unknown>` |

##### `void objArrayOopDesc::oop_iterate_range<G1MarkAndPushClosure>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| +200.0% |    +2 | 25.0% → 60.0% |   1 → 3 | `G1FullGCMarker::complete_marking`      | `<unknown>` |
|  -33.3% |    -1 | 75.0% → 40.0% |   3 → 2 | `G1FullGCMarker::follow_marking_stacks` | `<unknown>` |

##### `Node_Backward_Iterator::next` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseCFG::schedule_local` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseLive::add_liveout` (`<unknown>`)

| Change | Delta |             % | Samples | Caller               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseLive::compute` | `<unknown>` |

##### `Compile::final_graph_reshaping_walk` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Compile::final_graph_reshaping` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `IfNode::Ideal_common` (`<unknown>`)

| Change | Delta |             % | Samples | Caller          | Location    |
| -----: | ----: | ------------: | ------: | --------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `IfNode::Ideal` | `<unknown>` |

##### `IfNode::Value` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseCCP::analyze` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIFG::effective_degree` | `<unknown>` |

##### `LIR_List::checkcast` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LIRGenerator::do_CheckCast` | `<unknown>` |

##### `LoadNNode::Opcode` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphKit::make_load` | `<unknown>` |

##### `LoopNode::is_valid_counted_loop` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `IdealLoopTree::empty_loop_candidate` | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Matcher::Label_Root` | `<unknown>` |

##### `MergeMemNode::MergeMemNode` (`<unknown>`)

| Change | Delta |             % | Samples | Caller               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `MergeMemNode::make` | `<unknown>` |

##### `Node::add_req` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `MergeMemNode::iteration_setup` | `<unknown>` |

##### `Node::is_CFG` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `Node::jvms` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                        | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Scheduling::ComputeRegisterAntidependencies` | `<unknown>` |

##### `Node::latency` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseCFG::partial_latency_of_defs` | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -----: | --------: | --------------------- | ---------------------------------------------------------- |
| -12.6% |  -111 | 100.0% | 881 → 770 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                            | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------- | ----------- |
| -20.6% |   -40 | 82.2% → 75.9% | 194 → 154 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| +16.7% |    +7 | 17.8% → 24.1% |   42 → 49 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                  | Location    |
| -----: | ----: | ------------: | --------: | ----------------------- | ----------- |
|  -5.6% |   -35 | 97.2% → 96.1% | 630 → 595 | `Parker::park`          | `<unknown>` |
| +33.3% |    +6 |   2.8% → 3.9% |   18 → 24 | `PlatformMonitor::wait` | `<unknown>` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
|  -8.1% |   -29 | 100.0% | 357 → 328 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |  Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | -------: | ----------------- | ---------------------------------------------------------- |
| -23.2% |   -26 | 100.0% | 112 → 86 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `doubleValue` (`java.lang.Double`)

| Change | Delta |             % |   Samples | Caller       | Location                                                   |
| -----: | ----: | ------------: | --------: | ------------ | ---------------------------------------------------------- |
| -73.7% |   -14 |  14.4% → 4.5% |    19 → 5 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -5.3% |    -6 | 85.6% → 95.5% | 113 → 107 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location              |
| ------: | ----: | ------------: | ------: | -------- | --------------------- |
|  -36.1% |   -13 | 60.0% → 52.3% | 36 → 23 | `merge`  | `java.util.HashMap`   |
|  -11.1% |    -2 | 30.0% → 36.4% | 18 → 16 | `grow`   | `java.util.ArrayList` |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `copyOf` | `java.util.Arrays`    |

##### `checkIndex` (`java.util.Objects`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| -33.3% |   -14 | 100.0% | 42 → 28 | `get`  | `java.util.ArrayList` |

##### `add` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller | Location              |
| -----: | ----: | ------------: | ------: | ------ | --------------------- |
| -20.7% |   -12 | 98.3% → 97.9% | 58 → 46 | `add`  | `java.util.ArrayList` |

##### `G1FullGCResetMetadataTask::G1ResetMetadataClosure::scrub_skip_compacting_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                              | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ----------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `G1FullGCResetMetadataTask::G1ResetMetadataClosure::do_heap_region` | `<unknown>` |

##### `__psynch_cvsignal` (`<unknown>`)

| Change | Delta |      % | Samples | Caller          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| -16.7% |    -8 | 100.0% | 48 → 40 | `Unsafe_Unpark` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -58.3% |    -7 | 100.0% |  12 → 5 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `newLength` (`jdk.internal.util.ArraysSupport`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| -87.5% |    -7 | 100.0% |   8 → 1 | `grow` | `java.util.ArrayList` |

##### `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| removed |    -7 |  87.5% → 0.0% |   7 → 0 | `G1ParScanThreadState::do_partial_array`        | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1ParScanThreadState::start_partial_objarray`  | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1FullGCMarker::mark_object` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                               | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------- | ----------- |
|  -80.0% |    -4 | 19.2% → 5.0% |   5 → 1 | `G1FullGCMarker::follow_marking_stacks`                                                              | `<unknown>` |
| removed |    -1 |  3.8% → 0.0% |   1 → 0 | `G1FullGCMarker::complete_marking`                                                                   | `<unknown>` |
| removed |    -1 |  3.8% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1MarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                          | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
|  -55.6% |    -5 | 90.0% → 100.0% |   9 → 4 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |
| removed |    -1 |   10.0% → 0.0% |   1 → 0 | `G1ParScanThreadState::steal_and_trim_queue`    | `<unknown>` |

##### `G1ParScanThreadState::do_partial_array` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1RegionMarkStatsCache::add_live_words` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ----------- |
|  -87.5% |    -7 | 88.9% → 33.3% |   8 → 1 | `G1FullGCMarker::mark_object`                                   | `<unknown>` |
| +100.0% |    +1 | 11.1% → 66.7% |   1 → 2 | `void objArrayOopDesc::oop_iterate_range<G1MarkAndPushClosure>` | `<unknown>` |

##### `ClassLoaderDataGraphKlassIteratorAtomic::next_klass` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `KlassCleaningTask::work` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                       | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------- | ----------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `G1ScanHRForRegionClosure::scan_memregion`   | `<unknown>` |
| removed |    -2 | 40.0% → 0.0% |   2 → 0 | `G1ParScanThreadState::steal_and_trim_queue` | `<unknown>` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
|  -1.1% |    -5 | 100.0% | 460 → 455 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000`)

|  Change | Delta |             % | Samples | Caller    | Location            |
| ------: | ----: | ------------: | ------: | --------- | ------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `forEach` | `java.util.HashMap` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller           | Location                                                  |
| -----: | ----: | -----: | ------: | ---------------- | --------------------------------------------------------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller    | Location                                               |
| -----: | ----: | -----: | ------: | --------- | ------------------------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `inflate_fast` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -37.5% |    -3 | 100.0% |   8 → 5 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `AccessInternal::PostRuntimeDispatch<G1BarrierSet::AccessBarrier<544868ull, G1BarrierSet>, (AccessInternal::BarrierType)2, 544868ull>::oop_access_barrier` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller         | Location    |
| ------: | ----: | ------------: | ------: | -------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Parker::park` | `<unknown>` |

##### `Continuation::is_return_barrier_entry` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                     | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `frame::sender_for_compiled_frame`         | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `java_lang_Throwable::fill_in_stack_trace` | `<unknown>` |

##### `InstanceKlass::clean_weak_instanceklass_links` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `KlassCleaningTask::work` | `<unknown>` |

##### `JavaThreadParkedState::JavaThreadParkedState` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller        | Location                   |
| ------: | ----: | -----------: | ------: | ------------- | -------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Unsafe_Park` | `<unknown>`                |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `park`        | `jdk.internal.misc.Unsafe` |

##### `_platform_bzero` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -10.0% |    -2 | 100.0% | 20 → 18 | `MemAllocator::allocate` | `<unknown>` |

##### `Arena::contains` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::xform` | `<unknown>` |

##### `ClassFileParser::parse_constant_pool` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_stream` | `<unknown>` |

##### `ClassFileParser::parse_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_methods` | `<unknown>` |

##### `ClassLoaderData::is_alive` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller            | Location    |
| ------: | ----: | ------------: | ------: | ----------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Klass::subklass` | `<unknown>` |

##### `ComputeLinearScanOrder::assign_loop_depth` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                           | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ComputeLinearScanOrder::ComputeLinearScanOrder` | `<unknown>` |

##### `ConstantPool::copy_entry_to` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ConstantPool::copy_cp_to_impl` | `<unknown>` |

##### `Dependencies::assert_common_1` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compilation::compile_method` | `<unknown>` |

##### `Dictionary::find` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SystemDictionary::resolve_instance_class_or_null` | `<unknown>` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| -16.7% |    -4 | 100.0% | 24 → 20 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
|  -2.2% |    -3 | 100.0% | 134 → 131 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `getAndSetAccess` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |             % | Samples | Caller | Location                                      |
| ------: | ----: | ------------: | ------: | ------ | --------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `push` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `merge` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller           | Location                                    |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------------------- |
| -30.0% |    -3 | 100.0% |  10 → 7 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `signalWaiters` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |            % | Samples | Caller      | Location                            |
| ------: | ----: | -----------: | ------: | ----------- | ----------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `setDone`   | `java.util.concurrent.ForkJoinTask` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % | Samples | Caller             | Location                                      |
| ------: | ----: | ------------: | ------: | ------------------ | --------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `resize` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Caller            | Location            |
| ------: | ----: | -----------: | ------: | ----------------- | ------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `computeIfAbsent` | `java.util.HashMap` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `merge`           | `java.util.HashMap` |

##### `size` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller                | Location                                                   |
| ------: | ----: | ------------: | ------: | --------------------- | ---------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `<init>` (`java.util.Spliterators$DoubleArraySpliterator`)

|  Change | Delta |             % | Samples | Caller        | Location                 |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `spliterator` | `java.util.Spliterators` |

##### `<init>` (`java.util.zip.ZipFile$ZipFileInflaterInputStream`)

|  Change | Delta |             % | Samples | Caller   | Location                                           |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `java.util.zip.ZipFile$ZipFileInflaterInputStream` |

##### `accept` (`java.util.stream.IntPipeline$1$1`)

|  Change | Delta |             % | Samples | Caller             | Location                                       |
| ------: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `forEachRemaining` | `java.util.stream.Streams$RangeIntSpliterator` |

##### `addConstantIntegerOrFloat` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|  Change | Delta |             % | Samples | Caller               | Location                                     |
| ------: | ----: | ------------: | ------: | -------------------- | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `addConstantInteger` | `jdk.internal.org.objectweb.asm.SymbolTable` |

##### `advance` (`java.util.concurrent.ConcurrentHashMap$Traverser`)

|  Change | Delta |             % | Samples | Caller | Location                                             |
| ------: | ----: | ------------: | ------: | ------ | ---------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `next` | `java.util.concurrent.ConcurrentHashMap$KeyIterator` |

##### `begin` (`java.util.stream.Nodes$FixedNodeBuilder`)

|  Change | Delta |             % | Samples | Caller  | Location                              |
| ------: | ----: | ------------: | ------: | ------- | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `begin` | `java.util.stream.Sink$ChainedDouble` |

##### `G1FullGCMarker::publish_and_drain_oop_tasks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `G1FullGCMarker::follow_marking_stacks` | `<unknown>` |

##### `G1BarrierSet::invalidate` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                           | Location              |
| ------: | ----: | -------------: | ------: | -------------------------------- | --------------------- |
|  -66.7% |    -2 | 75.0% → 100.0% |   3 → 1 | `arrayof_oop_disjoint_arraycopy` | `<unknown>`           |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `addAll`                         | `java.util.ArrayList` |

##### `void G1ScanClosureBase::handle_non_cset_obj_common<narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                   | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_partial_array`                 | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                            | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |

##### `G1FullGCMarker::complete_marking` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1FullGCMarkTask::work` | `<unknown>` |

##### `G1MonitoringSupport::recalculate_sizes` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1AllocRegion::retire_internal` | `<unknown>` |

##### `G1MonotonicArena::slot_size` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CardSetMemoryManager::memory_stats` | `<unknown>` |

##### `HeapRegionManager::allocate_free_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1AllocRegion::new_alloc_region_and_allocate` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1AdjustClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1AdjustRegionClosure::do_heap_region` | `<unknown>` |

##### `vtable stub` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller   | Location                            |
| ------: | ----: | -----------: | ------: | -------- | ----------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `doExec` | `java.util.concurrent.ForkJoinTask` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `join`   | `java.util.concurrent.ForkJoinTask` |

##### `I2C/C2I adapters(0xbbb)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                           |
| ------: | ----: | ------------: | ------: | ------------------ | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `parseContextSpec` | `sun.net.www.protocol.jar.Handler` |

##### `itable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location                |
| ------: | ----: | ------------: | ------: | --------------------- | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getExactSizeIfKnown` | `java.util.Spliterator` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `BufferNode::Allocator::allocate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1DirtyCardQueueSet::enqueue` | `<unknown>` |

##### `Canonicalizer::do_Constant` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::append_with_bci` | `<unknown>` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCCP::transform` | `<unknown>` |

##### `ConnectionGraph::compute_escape` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ConnectionGraph::do_analysis` | `<unknown>` |

##### `GraphBuilder::state_at_entry` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::GraphBuilder` | `<unknown>` |

##### `LIRGenerator::state_for` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIRGenerator::do_ProfileInvoke` | `<unknown>` |

##### `MachCallJavaNode::in_RegMask` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::elide_copy` | `<unknown>` |

##### `Matcher::is_vshift_con_pattern` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::find_shared` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::xform` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::match` | `<unknown>` |

##### `Node::is_iteratively_computed` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCFG::schedule_local` | `<unknown>` |

##### `Node::pinned` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_loop_early` | `<unknown>` |

##### `Node::replace_edge` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIterGVN::remove_globally_dead_node` | `<unknown>` |

##### `OopFlow::compute_reach` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseOutput::BuildOopMaps` | `<unknown>` |

##### `PhaseCFG::schedule_pinned_nodes` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseChaitin::build_ifg_virtual` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::compute_initial_block_pressure` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |       Samples | Function                                   | Location                                                  |
| -----: | ----: | ------------: | ------------: | ------------------------------------------ | --------------------------------------------------------- |
|  +4.1% |   +62 | 32.0% → 35.2% | 1,499 → 1,561 | `computeDirectly`                          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +4.1% |   +62 | 32.0% → 35.2% | 1,498 → 1,560 | `vectorSum`                                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +6.3% |   +61 | 20.6% → 23.2% |   966 → 1,027 | `accumulate`                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +7.5% |   +48 | 13.7% → 15.5% |     641 → 689 | `average`                                  | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`    |
|  +7.1% |   +46 | 13.8% → 15.6% |     647 → 693 | `computeClusterAverages`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`    |
|  +7.1% |   +46 | 13.8% → 15.6% |     647 → 693 | `computeDirectly`                          | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`    |
| +15.2% |   +39 |   5.5% → 6.7% |     257 → 296 | `awaitWork`                                | `java.util.concurrent.ForkJoinPool`                       |
| +27.1% |   +16 |   1.3% → 1.7% |       59 → 75 | `CompileBroker::invoke_compiler_on_method` | `<unknown>`                                               |
|  +1.7% |   +16 | 20.0% → 21.4% |     935 → 951 | `invoke`                                   | `java.util.concurrent.ForkJoinTask`                       |
| +20.5% |   +15 |   1.6% → 2.0% |       73 → 88 | `JavaThread::thread_main_inner`            | `<unknown>`                                               |
| +17.8% |   +13 |   1.6% → 1.9% |       73 → 86 | `CompileBroker::compiler_thread_loop`      | `<unknown>`                                               |
| +28.6% |   +10 |   0.7% → 1.0% |       35 → 45 | `loadAndInvokeHarnessClass`                | `org.renaissance.core.Launcher`                           |
| +19.1% |    +9 |   1.0% → 1.3% |       47 → 56 | `C2Compiler::compile_method`               | `<unknown>`                                               |
| +19.1% |    +9 |   1.0% → 1.3% |       47 → 56 | `Compile::Compile`                         | `<unknown>`                                               |
| +50.0% |    +9 |   0.4% → 0.6% |       18 → 27 | `hash`                                     | `java.util.HashMap`                                       |
| +29.0% |    +9 |   0.7% → 0.9% |       31 → 40 | `invoke`                                   | `java.lang.invoke.LambdaForm$MH.0x000000a801009800`       |
| +29.0% |    +9 |   0.7% → 0.9% |       31 → 40 | `invoke`                                   | `java.lang.reflect.Method`                                |
| +29.0% |    +9 |   0.7% → 0.9% |       31 → 40 | `invoke`                                   | `jdk.internal.reflect.DirectMethodHandleAccessor`         |
| +29.0% |    +9 |   0.7% → 0.9% |       31 → 40 | `invokeImpl`                               | `jdk.internal.reflect.DirectMethodHandleAccessor`         |
| +29.0% |    +9 |   0.7% → 0.9% |       31 → 40 | `invokeStatic`                             | `java.lang.invoke.LambdaForm$DMH.0x000000a801004800`      |

##### Ours

|  Change | Delta |             % |       Samples | Function                    | Location                                                                                      |
| ------: | ----: | ------------: | ------------: | --------------------------- | --------------------------------------------------------------------------------------------- |
|   +4.1% |   +62 | 32.0% → 35.2% | 1,499 → 1,561 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|   +4.1% |   +62 | 32.0% → 35.2% | 1,498 → 1,560 | `vectorSum`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|   +6.3% |   +61 | 20.6% → 23.2% |   966 → 1,027 | `accumulate`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|   +7.5% |   +48 | 13.7% → 15.5% |     641 → 689 | `average`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|   +7.1% |   +46 | 13.8% → 15.6% |     647 → 693 | `computeClusterAverages`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|   +7.1% |   +46 | 13.8% → 15.6% |     647 → 693 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|  +28.6% |   +10 |   0.7% → 1.0% |       35 → 45 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`                                                               |
|  +24.3% |    +9 |   0.8% → 1.0% |       37 → 46 | `launchHarnessClass`        | `org.renaissance.core.Launcher`                                                               |
|  +24.3% |    +9 |   0.8% → 1.0% |       37 → 46 | `main`                      | `org.renaissance.core.Launcher`                                                               |
|  +29.0% |    +9 |   0.7% → 0.9% |       31 → 40 | `main`                      | `org.renaissance.harness.RenaissanceSuite`                                                    |
|  +31.0% |    +9 |   0.6% → 0.9% |       29 → 38 | `main`                      | `org.renaissance.harness.RenaissanceSuite$`                                                   |
| +133.3% |    +8 |   0.1% → 0.3% |        6 → 14 | `setUpBeforeAll`            | `org.renaissance.jdk.concurrent.FjKmeans`                                                     |
|  +43.8% |    +7 |   0.3% → 0.5% |       16 → 23 | `runBenchmarks`             | `org.renaissance.harness.RenaissanceSuite$`                                                   |
|     new |    +6 |   0.0% → 0.1% |         0 → 6 | `apply`                     | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda`                                             |
|  +40.0% |    +6 |   0.3% → 0.5% |       15 → 21 | `applyVoid`                 | `org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000a80111f1b8`                        |
|  +54.5% |    +6 |   0.2% → 0.4% |       11 → 17 | `executeBenchmark`          | `org.renaissance.harness.ExecutionDriver`                                                     |
|  +40.0% |    +6 |   0.3% → 0.5% |       15 → 21 | `runBenchmarks$$anonfun$1`  | `org.renaissance.harness.RenaissanceSuite$`                                                   |
|     new |    +5 |   0.0% → 0.1% |         0 → 5 | `apply`                     | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000a801123bf8` |
|     new |    +5 |   0.0% → 0.1% |         0 → 5 | `lambda$toCsvRows$2`        | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`                            |
|     new |    +5 |   0.0% → 0.1% |         0 → 5 | `rowToArray$1`              | `org.renaissance.jdk.concurrent.FjKmeans`                                                     |

##### Native

|  Change | Delta |            % | Samples | Function                                      | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------- | ----------- |
|  +20.5% |   +15 |  1.6% → 2.0% | 73 → 88 | `JavaThread::thread_main_inner`               | `<unknown>` |
|  +13.7% |    +7 |  1.1% → 1.3% | 51 → 58 | `arrayof_oop_disjoint_arraycopy`              | `<unknown>` |
|  +50.0% |    +6 |  0.3% → 0.4% | 12 → 18 | `Compiler::compile_method`                    | `<unknown>` |
|     new |    +5 |  0.0% → 0.1% |   0 → 5 | `WatcherThread::sleep`                        | `<unknown>` |
|     new |    +4 |  0.0% → 0.1% |   0 → 4 | `JVM_IHashCode`                               | `<unknown>` |
| +400.0% |    +4 | <0.1% → 0.1% |   1 → 5 | `WatcherThread::run`                          | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `ClassVerifier::verify_class`                 | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `ClassVerifier::verify_method`                | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `CompiledICLocker::~CompiledICLocker`         | `<unknown>` |
| +300.0% |    +3 | <0.1% → 0.1% |   1 → 4 | `ConcurrentGCThread::run`                     | `<unknown>` |
| +300.0% |    +3 | <0.1% → 0.1% |   1 → 4 | `InstanceKlass::initialize_impl`              | `<unknown>` |
| +150.0% |    +3 | <0.1% → 0.1% |   2 → 5 | `InstanceKlass::link_class_impl`              | `<unknown>` |
| +150.0% |    +3 | <0.1% → 0.1% |   2 → 5 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |
|  +33.3% |    +3 |  0.2% → 0.3% |  9 → 12 | `Monitor::wait_without_safepoint_check`       | `<unknown>` |
|  +75.0% |    +3 |  0.1% → 0.2% |   4 → 7 | `Parse::Parse`                                | `<unknown>` |
|  +75.0% |    +3 |  0.1% → 0.2% |   4 → 7 | `Parse::do_all_blocks`                        | `<unknown>` |
|  +75.0% |    +3 |  0.1% → 0.2% |   4 → 7 | `Parse::do_one_block`                         | `<unknown>` |
|  +75.0% |    +3 |  0.1% → 0.2% |   4 → 7 | `ParseGenerator::generate`                    | `<unknown>` |
|  +14.3% |    +3 |  0.4% → 0.5% | 21 → 24 | `PlatformMonitor::wait`                       | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `Verifier::verify`                            | `<unknown>` |

##### Standard library

|  Change | Delta |             % |   Samples | Function             | Location                                             |
| ------: | ----: | ------------: | --------: | -------------------- | ---------------------------------------------------- |
|  +15.2% |   +39 |   5.5% → 6.7% | 257 → 296 | `awaitWork`          | `java.util.concurrent.ForkJoinPool`                  |
|   +1.7% |   +16 | 20.0% → 21.4% | 935 → 951 | `invoke`             | `java.util.concurrent.ForkJoinTask`                  |
|  +50.0% |    +9 |   0.4% → 0.6% |   18 → 27 | `hash`               | `java.util.HashMap`                                  |
|  +29.0% |    +9 |   0.7% → 0.9% |   31 → 40 | `invoke`             | `java.lang.invoke.LambdaForm$MH.0x000000a801009800`  |
|  +29.0% |    +9 |   0.7% → 0.9% |   31 → 40 | `invoke`             | `java.lang.reflect.Method`                           |
|  +29.0% |    +9 |   0.7% → 0.9% |   31 → 40 | `invoke`             | `jdk.internal.reflect.DirectMethodHandleAccessor`    |
|  +29.0% |    +9 |   0.7% → 0.9% |   31 → 40 | `invokeImpl`         | `jdk.internal.reflect.DirectMethodHandleAccessor`    |
|  +29.0% |    +9 |   0.7% → 0.9% |   31 → 40 | `invokeStatic`       | `java.lang.invoke.LambdaForm$DMH.0x000000a801004800` |
|   +5.6% |    +8 |   3.1% → 3.4% | 143 → 151 | `elementData`        | `java.util.ArrayList`                                |
|  +25.0% |    +8 |   0.7% → 0.9% |   32 → 40 | `invokeExact_MT`     | `java.lang.invoke.Invokers$Holder`                   |
| +116.7% |    +7 |   0.1% → 0.3% |    6 → 13 | `collect`            | `java.util.stream.ReferencePipeline`                 |
| +116.7% |    +7 |   0.1% → 0.3% |    6 → 13 | `evaluateSequential` | `java.util.stream.ReduceOps$ReduceOp`                |
|  +40.0% |    +6 |   0.3% → 0.5% |   15 → 21 | `apply`              | `scala.runtime.function.JProcedure1`                 |
|   +3.9% |    +6 |   3.3% → 3.6% | 153 → 159 | `computeIfAbsent`    | `java.util.HashMap`                                  |
|  +40.0% |    +6 |   0.3% → 0.5% |   15 → 21 | `foreach`            | `scala.collection.immutable.List`                    |
|  +83.3% |    +5 |   0.1% → 0.2% |    6 → 11 | `<init>`             | `java.util.HashMap`                                  |
|     new |    +5 |   0.0% → 0.1% |     0 → 5 | `accept`             | `java.util.stream.ReferencePipeline$3$1`             |
|  +45.5% |    +5 |   0.2% → 0.4% |   11 → 16 | `evaluate`           | `java.util.stream.AbstractPipeline`                  |
|     new |    +5 |   0.0% → 0.1% |     0 → 5 | `forEachRemaining`   | `java.util.Spliterators$ArraySpliterator`            |
|  +62.5% |    +5 |   0.2% → 0.3% |    8 → 13 | `parkUntil`          | `java.util.concurrent.locks.LockSupport`             |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                                                        | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------------------------------------------- | ----------- |
|     new |    +6 |  0.0% → 0.1% |   0 → 6 | `G1FullGCCompactTask::compact_region`                                                           | `<unknown>` |
|     new |    +6 |  0.0% → 0.1% |   0 → 6 | `G1FullGCCompactTask::work`                                                                     | `<unknown>` |
|     new |    +6 |  0.0% → 0.1% |   0 → 6 | `G1FullGCPrepareTask::work`                                                                     | `<unknown>` |
|     new |    +6 |  0.0% → 0.1% |   0 → 6 | `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>`    | `<unknown>` |
|     new |    +5 |  0.0% → 0.1% |   0 → 5 | `G1FullGCCompactTask::copy_object_to_new_location`                                              | `<unknown>` |
|     new |    +4 |  0.0% → 0.1% |   0 → 4 | `G1CollectedHeap::par_iterate_regions_array`                                                    | `<unknown>` |
|     new |    +4 |  0.0% → 0.1% |   0 → 4 | `G1FullGCCompactTask::G1CompactRegionClosure::apply`                                            | `<unknown>` |
|     new |    +4 |  0.0% → 0.1% |   0 → 4 | `G1ServiceThread::run_service`                                                                  | `<unknown>` |
| +200.0% |    +4 | <0.1% → 0.1% |   2 → 6 | `void HeapRegion::apply_to_marked_objects<G1AdjustLiveClosure>`                                 | `<unknown>` |
| +100.0% |    +3 |         0.1% |   3 → 6 | `G1AdjustRegionClosure::do_heap_region`                                                         | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `G1BatchedTask::work`                                                                           | `<unknown>` |
| +100.0% |    +3 |         0.1% |   3 → 6 | `G1FullGCAdjustTask::work`                                                                      | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `G1MergeHeapRootsTask::work`                                                                    | `<unknown>` |
| +300.0% |    +3 | <0.1% → 0.1% |   1 → 4 | `void OopOopIterateDispatch<G1AdjustClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `G1BarrierSet::write_ref_array_work`                                                            | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `G1BarrierSetRuntime::write_ref_array_post_entry`                                               | `<unknown>` |
| +200.0% |    +2 | <0.1% → 0.1% |   1 → 3 | `G1CollectedHeap::attempt_allocation`                                                           | `<unknown>` |
| +100.0% |    +2 | <0.1% → 0.1% |   2 → 4 | `G1CollectedHeap::attempt_allocation_slow`                                                      | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `G1CollectedHeap::new_mutator_alloc_region`                                                     | `<unknown>` |
|     new |    +2 | 0.0% → <0.1% |   0 → 2 | `G1FullGCCompactionPoint::forward`                                                              | `<unknown>` |

##### Compiler

|  Change | Delta |            % | Samples | Function                                        | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------- | ----------- |
|  +27.1% |   +16 |  1.3% → 1.7% | 59 → 75 | `CompileBroker::invoke_compiler_on_method`      | `<unknown>` |
|  +17.8% |   +13 |  1.6% → 1.9% | 73 → 86 | `CompileBroker::compiler_thread_loop`           | `<unknown>` |
|  +19.1% |    +9 |  1.0% → 1.3% | 47 → 56 | `C2Compiler::compile_method`                    | `<unknown>` |
|  +19.1% |    +9 |  1.0% → 1.3% | 47 → 56 | `Compile::Compile`                              | `<unknown>` |
|  +88.9% |    +8 |  0.2% → 0.4% |  9 → 17 | `Compilation::compile_java_method`              | `<unknown>` |
| +800.0% |    +8 | <0.1% → 0.2% |   1 → 9 | `Compilation::emit_lir`                         | `<unknown>` |
|  +26.9% |    +7 |  0.6% → 0.7% | 26 → 33 | `Compile::Code_Gen`                             | `<unknown>` |
|     new |    +7 |  0.0% → 0.2% |   0 → 7 | `LinearScan::do_linear_scan`                    | `<unknown>` |
|  +50.0% |    +6 |  0.3% → 0.4% | 12 → 18 | `Compilation::Compilation`                      | `<unknown>` |
|  +50.0% |    +6 |  0.3% → 0.4% | 12 → 18 | `Compilation::compile_method`                   | `<unknown>` |
|     new |    +5 |  0.0% → 0.1% |   0 → 5 | `IntervalWalker::walk_to`                       | `<unknown>` |
|     new |    +5 |  0.0% → 0.1% |   0 → 5 | `LinearScan::allocate_registers`                | `<unknown>` |
|     new |    +5 |  0.0% → 0.1% |   0 → 5 | `LinearScanWalker::activate_current`            | `<unknown>` |
|     new |    +5 |  0.0% → 0.1% |   0 → 5 | `LinearScanWalker::alloc_free_reg`              | `<unknown>` |
| +166.7% |    +5 |  0.1% → 0.2% |   3 → 8 | `PhaseCFG::do_global_code_motion`               | `<unknown>` |
| +166.7% |    +5 |  0.1% → 0.2% |   3 → 8 | `PhaseCFG::global_code_motion`                  | `<unknown>` |
|     new |    +5 |  0.0% → 0.1% |   0 → 5 | `PhaseChaitin::Split`                           | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `LinearScanWalker::free_collect_inactive_fixed` | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `PhaseCCP::PhaseCCP`                            | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `PhaseCCP::analyze`                             | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |       Samples | Function              | Location                                                               |
| -----: | ----: | ------------: | ------------: | --------------------- | ---------------------------------------------------------------------- |
|  -6.7% |  -279 | 89.0% → 87.6% | 4,165 → 3,886 | `scan`                | `java.util.concurrent.ForkJoinPool`                                    |
|  -6.7% |  -277 | 88.2% → 86.9% | 4,130 → 3,853 | `compute`             | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
|  -6.7% |  -276 | 88.2% → 86.9% | 4,130 → 3,854 | `exec`                | `java.util.concurrent.RecursiveTask`                                   |
|  -6.6% |  -274 | 88.7% → 87.5% | 4,154 → 3,880 | `doExec`              | `java.util.concurrent.ForkJoinTask`                                    |
|  -6.6% |  -274 | 88.7% → 87.5% | 4,155 → 3,881 | `topLevelExec`        | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
|  -6.4% |  -250 | 84.0% → 83.1% | 3,935 → 3,685 | `awaitDone`           | `java.util.concurrent.ForkJoinTask`                                    |
|  -6.4% |  -250 | 84.0% → 83.1% | 3,935 → 3,685 | `join`                | `java.util.concurrent.ForkJoinTask`                                    |
|  -5.4% |  -237 | 94.5% → 94.4% | 4,424 → 4,187 | `run`                 | `java.util.concurrent.ForkJoinWorkerThread`                            |
|  -5.4% |  -237 | 94.5% → 94.4% | 4,424 → 4,187 | `runWorker`           | `java.util.concurrent.ForkJoinPool`                                    |
| -11.3% |  -201 | 37.9% → 35.4% | 1,773 → 1,572 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  -5.4% |  -201 | 79.7% → 79.6% | 3,731 → 3,530 | `tryRemoveAndExec`    | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
| -16.6% |  -175 | 22.5% → 19.8% |   1,052 → 877 | `helpJoin`            | `java.util.concurrent.ForkJoinPool`                                    |
| -12.9% |  -171 | 28.2% → 25.9% | 1,321 → 1,150 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -13.9% |  -125 | 19.3% → 17.5% |     902 → 777 | `distance`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -13.0% |   -46 |   7.6% → 7.0% |     355 → 309 | `accept`              | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000` |
| -12.5% |   -45 |   7.7% → 7.1% |     359 → 314 | `forEach`             | `java.util.HashMap`                                                    |
| -12.2% |   -43 |   7.5% → 7.0% |     352 → 309 | `lambda$merge$7`      | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -12.2% |   -43 |   7.5% → 7.0% |     352 → 309 | `merge`               | `java.util.HashMap`                                                    |
| -10.8% |   -40 |   7.9% → 7.4% |     369 → 329 | `merge`               | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  -6.1% |   -39 | 13.6% → 13.5% |     636 → 597 | `park`                | `java.util.concurrent.locks.LockSupport`                               |

##### Ours

| Change | Delta |             % |       Samples | Function              | Location                                                               |
| -----: | ----: | ------------: | ------------: | --------------------- | ---------------------------------------------------------------------- |
|  -6.7% |  -277 | 88.2% → 86.9% | 4,130 → 3,853 | `compute`             | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| -11.3% |  -201 | 37.9% → 35.4% | 1,773 → 1,572 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -12.9% |  -171 | 28.2% → 25.9% | 1,321 → 1,150 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -13.9% |  -125 | 19.3% → 17.5% |     902 → 777 | `distance`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -13.0% |   -46 |   7.6% → 7.0% |     355 → 309 | `accept`              | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000` |
| -12.2% |   -43 |   7.5% → 7.0% |     352 → 309 | `lambda$merge$7`      | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -10.8% |   -40 |   7.9% → 7.4% |     369 → 329 | `merge`               | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -10.4% |   -38 |   7.8% → 7.4% |     365 → 327 | `combineResults`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  -6.6% |   -30 |   9.7% → 9.5% |     452 → 422 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  -5.1% |   -23 |          9.6% |     450 → 427 | `call`                | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0` |
|  -5.1% |   -23 |          9.6% |     450 → 427 | `lambda$run$0`        | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  -5.9% |   -14 |   5.1% → 5.0% |     238 → 224 | `lambda$merge$6`      | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  -3.7% |    -9 |   5.2% → 5.3% |     242 → 233 | `apply`               | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`                    |
| -80.0% |    -4 |  0.1% → <0.1% |         5 → 1 | `run`                 | `org.renaissance.jdk.concurrent.FjKmeans`                              |
| -50.0% |    -3 |          0.1% |         6 → 3 | `boxed`               | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| -40.0% |    -2 |          0.1% |         5 → 3 | `add`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| -33.3% |    -2 |          0.1% |         6 → 4 | `combineResults`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| -40.0% |    -2 |          0.1% |         5 → 3 | `executeOperation`    | `org.renaissance.harness.ExecutionDriver`                              |
| -20.0% |    -1 |          0.1% |         5 → 4 | `combineResults`      | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| -33.3% |    -1 |  0.1% → <0.1% |         3 → 2 | `createSubtask`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |

##### Native

|  Change | Delta |             % |   Samples | Function                                              | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------- | ----------- |
|  -28.4% |   -38 |   2.9% → 2.2% |  134 → 96 | `WorkerThread::run`                                   | `<unknown>` |
|   -5.7% |   -36 | 13.6% → 13.5% | 635 → 599 | `Parker::park`                                        | `<unknown>` |
|   -5.3% |   -34 |         13.7% | 643 → 609 | `Unsafe_Park`                                         | `<unknown>` |
|  -14.0% |   -33 |   5.0% → 4.6% | 236 → 203 | `forward_copy_longs`                                  | `<unknown>` |
|  -14.8% |   -31 |   4.5% → 4.0% | 209 → 178 | `arrayof_jint_disjoint_arraycopy`                     | `<unknown>` |
|   -4.5% |   -29 | 13.8% → 14.0% | 648 → 619 | `__psynch_cvwait`                                     | `<unknown>` |
|   -7.5% |   -16 |   4.5% → 4.4% | 212 → 196 | `_pthread_start`                                      | `<unknown>` |
|   -7.5% |   -16 |   4.5% → 4.4% | 212 → 196 | `thread_start`                                        | `<unknown>` |
|   -7.1% |   -15 |   4.5% → 4.4% | 211 → 196 | `Thread::call_run`                                    | `<unknown>` |
|   -7.1% |   -15 |   4.5% → 4.4% | 211 → 196 | `thread_native_entry`                                 | `<unknown>` |
| removed |    -8 |   0.2% → 0.0% |     8 → 0 | `KlassCleaningTask::work`                             | `<unknown>` |
|  -16.7% |    -8 |   1.0% → 0.9% |   48 → 40 | `__psynch_cvsignal`                                   | `<unknown>` |
|  -63.6% |    -7 |   0.2% → 0.1% |    11 → 4 | `TaskTerminator::offer_termination`                   | `<unknown>` |
|  -13.7% |    -7 |   1.1% → 1.0% |   51 → 44 | `Unsafe_Unpark`                                       | `<unknown>` |
|  -58.3% |    -7 |   0.3% → 0.1% |    12 → 5 | `__psynch_mutexwait`                                  | `<unknown>` |
|  -58.3% |    -7 |   0.3% → 0.1% |    12 → 5 | `_pthread_mutex_firstfit_lock_slow`                   | `<unknown>` |
| removed |    -5 |   0.1% → 0.0% |     5 → 0 | `ClassLoaderDataGraphKlassIteratorAtomic::next_klass` | `<unknown>` |
|  -83.3% |    -5 |  0.1% → <0.1% |     6 → 1 | `_sigtramp`                                           | `<unknown>` |
|  -40.0% |    -4 |   0.2% → 0.1% |    10 → 6 | `JVM_DefineClassWithSource`                           | `<unknown>` |
|  -40.0% |    -4 |   0.2% → 0.1% |    10 → 6 | `Java_java_lang_ClassLoader_defineClass1`             | `<unknown>` |

##### Standard library

| Change | Delta |             % |       Samples | Function           | Location                                            |
| -----: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------------- |
|  -6.7% |  -279 | 89.0% → 87.6% | 4,165 → 3,886 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
|  -6.7% |  -276 | 88.2% → 86.9% | 4,130 → 3,854 | `exec`             | `java.util.concurrent.RecursiveTask`                |
|  -6.6% |  -274 | 88.7% → 87.5% | 4,154 → 3,880 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
|  -6.6% |  -274 | 88.7% → 87.5% | 4,155 → 3,881 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
|  -6.4% |  -250 | 84.0% → 83.1% | 3,935 → 3,685 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
|  -6.4% |  -250 | 84.0% → 83.1% | 3,935 → 3,685 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
|  -5.4% |  -237 | 94.5% → 94.4% | 4,424 → 4,187 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
|  -5.4% |  -237 | 94.5% → 94.4% | 4,424 → 4,187 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
|  -5.4% |  -201 | 79.7% → 79.6% | 3,731 → 3,530 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| -16.6% |  -175 | 22.5% → 19.8% |   1,052 → 877 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| -12.5% |   -45 |   7.7% → 7.1% |     359 → 314 | `forEach`          | `java.util.HashMap`                                 |
| -12.2% |   -43 |   7.5% → 7.0% |     352 → 309 | `merge`            | `java.util.HashMap`                                 |
|  -6.1% |   -39 | 13.6% → 13.5% |     636 → 597 | `park`             | `java.util.concurrent.locks.LockSupport`            |
|  -5.3% |   -34 |         13.8% |     644 → 610 | `park`             | `jdk.internal.misc.Unsafe`                          |
|  -5.1% |   -23 |          9.6% |     450 → 427 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
| -11.8% |   -22 |   4.0% → 3.7% |     187 → 165 | `copyOf`           | `java.util.Arrays`                                  |
| -13.8% |   -22 |   3.4% → 3.1% |     160 → 138 | `toArray`          | `java.util.ArrayList`                               |
| -15.2% |   -20 |   2.8% → 2.5% |     132 → 112 | `doubleValue`      | `java.lang.Double`                                  |
| -33.3% |   -14 |   0.9% → 0.6% |       42 → 28 | `checkIndex`       | `java.util.Objects`                                 |
|  -9.8% |   -12 |   2.6% → 2.5% |     122 → 110 | `add`              | `java.util.ArrayList`                               |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                                          | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------- | ----------- |
|  -77.8% |   -35 |  1.0% → 0.2% | 45 → 10 | `G1EvacuateRegionsBaseTask::work`                                                 | `<unknown>` |
|  -84.4% |   -27 |  0.7% → 0.1% |  32 → 5 | `G1ParScanThreadState::trim_queue_to_threshold`                                   | `<unknown>` |
|  -72.2% |   -26 |  0.8% → 0.2% | 36 → 10 | `G1EvacuateRegionsTask::evacuate_live_objects`                                    | `<unknown>` |
|  -72.2% |   -26 |  0.8% → 0.2% | 36 → 10 | `G1ParEvacuateFollowersClosure::do_void`                                          | `<unknown>` |
|  -72.7% |   -16 |  0.5% → 0.1% |  22 → 6 | `G1ParScanThreadState::steal_and_trim_queue`                                      | `<unknown>` |
| removed |   -15 |  0.3% → 0.0% |  15 → 0 | `G1ParScanThreadState::do_partial_array`                                          | `<unknown>` |
|  -37.1% |   -13 |  0.7% → 0.5% | 35 → 22 | `G1FullGCMarker::mark_object`                                                     | `<unknown>` |
| removed |    -9 |  0.2% → 0.0% |   9 → 0 | `G1EvacuateRegionsTask::scan_roots`                                               | `<unknown>` |
|  -15.0% |    -9 |  1.3% → 1.1% | 60 → 51 | `G1FullGCMarker::complete_marking`                                                | `<unknown>` |
|  -13.3% |    -8 |  1.3% → 1.2% | 60 → 52 | `G1FullGCMarkTask::work`                                                          | `<unknown>` |
| removed |    -8 |  0.2% → 0.0% |   8 → 0 | `G1FullGCResetMetadataTask::G1ResetMetadataClosure::do_heap_region`               | `<unknown>` |
| removed |    -8 |  0.2% → 0.0% |   8 → 0 | `G1FullGCResetMetadataTask::G1ResetMetadataClosure::scrub_skip_compacting_region` | `<unknown>` |
| removed |    -8 |  0.2% → 0.0% |   8 → 0 | `G1FullGCResetMetadataTask::work`                                                 | `<unknown>` |
|  -88.9% |    -8 | 0.2% → <0.1% |   9 → 1 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`                          | `<unknown>` |
|  -16.7% |    -7 |  0.9% → 0.8% | 42 → 35 | `G1FullGCMarker::follow_marking_stacks`                                           | `<unknown>` |
|  -60.0% |    -6 |  0.2% → 0.1% |  10 → 4 | `G1ParEvacuateFollowersClosure::offer_termination`                                | `<unknown>` |
|  -54.5% |    -6 |  0.2% → 0.1% |  11 → 5 | `G1ParScanThreadState::do_copy_to_survivor_space`                                 | `<unknown>` |
|  -66.7% |    -6 |  0.2% → 0.1% |   9 → 3 | `G1RegionMarkStatsCache::add_live_words`                                          | `<unknown>` |
| removed |    -6 |  0.1% → 0.0% |   6 → 0 | `G1RemSet::scan_heap_roots`                                                       | `<unknown>` |
| removed |    -6 |  0.1% → 0.0% |   6 → 0 | `G1ScanHRForRegionClosure::do_heap_region`                                        | `<unknown>` |

##### JIT

|  Change | Delta |            % | Samples | Function      | Location    |
| ------: | ----: | -----------: | ------: | ------------- | ----------- |
|  -26.7% |   -16 |  1.3% → 1.0% | 60 → 44 | `zero_blocks` | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `vtable stub` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `itable stub` | `<unknown>` |

##### Compiler

|  Change | Delta |            % | Samples | Function                                      | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------- | ----------- |
|  -41.7% |    -5 |  0.3% → 0.2% |  12 → 7 | `PhaseIdealLoop::PhaseIdealLoop`              | `<unknown>` |
|  -41.7% |    -5 |  0.3% → 0.2% |  12 → 7 | `PhaseIdealLoop::build_and_optimize`          | `<unknown>` |
|  -38.5% |    -5 |  0.3% → 0.2% |  13 → 8 | `PhaseIdealLoop::optimize`                    | `<unknown>` |
|  -44.4% |    -4 |  0.2% → 0.1% |   9 → 5 | `Compile::optimize_loops`                     | `<unknown>` |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `PhaseChaitin::gather_lrg_masks`              | `<unknown>` |
| removed |    -4 |  0.1% → 0.0% |   4 → 0 | `PhaseIdealLoop::Dominators`                  | `<unknown>` |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `PhaseIdealLoop::build_loop_late`             | `<unknown>` |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `PhaseIdealLoop::build_loop_late_post_work`   | `<unknown>` |
| removed |    -3 |  0.1% → 0.0% |   3 → 0 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `Compile::call_generator`                     | `<unknown>` |
|  -15.4% |    -2 |  0.3% → 0.2% | 13 → 11 | `CompileQueue::get`                           | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `GraphBuilder::append_with_bci`               | `<unknown>` |
|  -40.0% |    -2 |         0.1% |   5 → 3 | `Matcher::match`                              | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `MemNode::adr_type`                           | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `PhaseAggressiveCoalesce::insert_copies`      | `<unknown>` |
|  -50.0% |    -2 | 0.1% → <0.1% |   4 → 2 | `PhaseOutput::Output`                         | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `BlockBegin::iterate_preorder`                | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `BlockList::iterate_backward`                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `BufferNode::Allocator::allocate`             | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Canonicalizer::do_Constant`                  | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |       Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | ------------: | ----------------- | --------------------------------------------------------- |
|  +4.1% |   +62 | 100.0% | 1,499 → 1,561 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
|  +4.1% |   +62 |  99.9% | 1,498 → 1,560 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |       Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | ------------: | ----------------- | --------------------------------------------------------- |
|  +4.1% |   +62 | 100.0% | 1,498 → 1,560 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |     Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | ----------: | ----------- | --------------------------------------------------------- |
|  +6.3% |   +61 | 100.0% | 966 → 1,027 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | --------: | ------------------------ | ------------------------------------------------------ |
|  +7.5% |   +48 | 100.0% | 641 → 689 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                               |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------ |
|  +7.1% |   +46 | 100.0% | 647 → 693 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                               |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------ |
|  +7.1% |   +46 | 100.0% | 647 → 693 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
|  +7.1% |   +46 | 100.0% | 647 → 693 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |   Samples | Caller      | Location                            |
| -----: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| +15.2% |   +39 | 100.0% | 257 → 296 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| +27.1% |   +16 | 100.0% | 59 → 75 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |   Samples | Caller         | Location                                               |
| -----: | ----: | ------------: | --------: | -------------- | ------------------------------------------------------ |
|  +7.3% |   +47 | 68.4% → 72.2% | 640 → 687 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  -5.1% |   -23 | 47.8% → 44.6% | 447 → 424 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `JavaThread::thread_main_inner` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +20.5% |   +15 | 100.0% | 73 → 88 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| +17.8% |   +13 | 100.0% | 73 → 86 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

| Change | Delta |      % | Samples | Caller               | Location                        |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------- |
| +28.6% |   +10 | 100.0% | 35 → 45 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +19.1% |    +9 | 100.0% | 47 → 56 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| +19.1% |    +9 | 100.0% | 47 → 56 | `C2Compiler::compile_method` | `<unknown>` |

##### `hash` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller            | Location            |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------- |
|  +47.1% |    +8 | 94.4% → 92.6% | 17 → 25 | `computeIfAbsent` | `java.util.HashMap` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `merge`           | `java.util.HashMap` |
|     new |    +1 |   0.0% → 3.7% |   0 → 1 | `put`             | `java.util.HashMap` |
|     new |    +1 |   0.0% → 3.7% |   0 → 1 | `putMapEntries`   | `java.util.HashMap` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x000000a801009800`)

| Change | Delta |      % | Samples | Caller           | Location                           |
| -----: | ----: | -----: | ------: | ---------------- | ---------------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invoke` (`java.lang.reflect.Method`)

| Change | Delta |      % | Samples | Caller                      | Location                        |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher` |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % | Samples | Caller   | Location                   |
| -----: | ----: | -----: | ------: | -------- | -------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `invoke` | `java.lang.reflect.Method` |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % | Samples | Caller   | Location                                          |
| -----: | ----: | -----: | ------: | -------- | ------------------------------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x000000a801004800`)

| Change | Delta |      % | Samples | Caller   | Location                                            |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `invoke` | `java.lang.invoke.LambdaForm$MH.0x000000a801009800` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

| Change | Delta |      % | Samples | Caller | Location                        |
| -----: | ----: | -----: | ------: | ------ | ------------------------------- |
| +24.3% |    +9 | 100.0% | 37 → 46 | `main` | `org.renaissance.core.Launcher` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

| Change | Delta |      % | Samples | Caller         | Location                                             |
| -----: | ----: | -----: | ------: | -------------- | ---------------------------------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000a801004800` |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

| Change | Delta |      % | Samples | Caller | Location                                   |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------ |
| +31.0% |    +9 | 100.0% | 29 → 38 | `main` | `org.renaissance.harness.RenaissanceSuite` |

##### `setUpBeforeAll` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |      % | Samples | Caller             | Location                                  |
| ------: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| +133.3% |    +8 | 100.0% |  6 → 14 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |

##### `runBenchmarks` (`org.renaissance.harness.RenaissanceSuite$`)

| Change | Delta |      % | Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------- |
| +43.8% |    +7 | 100.0% | 16 → 23 | `main` | `org.renaissance.harness.RenaissanceSuite$` |

##### `apply` (`org.renaissance.jdk.concurrent.FjKmeans$$Lambda`)

| Change | Delta |            % | Samples | Caller               | Location                                                           |
| -----: | ----: | -----------: | ------: | -------------------- | ------------------------------------------------------------------ |
|    new |    +5 | 0.0% → 83.3% |   0 → 5 | `lambda$toCsvRows$2` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `map`                | `scala.collection.immutable.Range`                                 |

##### `applyVoid` (`org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000a80111f1b8`)

| Change | Delta |      % | Samples | Caller  | Location                             |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------ |
| +40.0% |    +6 | 100.0% | 15 → 21 | `apply` | `scala.runtime.function.JProcedure1` |

##### `executeBenchmark` (`org.renaissance.harness.ExecutionDriver`)

| Change | Delta |      % | Samples | Caller                     | Location                                    |
| -----: | ----: | -----: | ------: | -------------------------- | ------------------------------------------- |
| +54.5% |    +6 | 100.0% | 11 → 17 | `runBenchmarks$$anonfun$1` | `org.renaissance.harness.RenaissanceSuite$` |

##### `runBenchmarks$$anonfun$1` (`org.renaissance.harness.RenaissanceSuite$`)

| Change | Delta |      % | Samples | Caller      | Location                                                               |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------------------------------------- |
| +40.0% |    +6 | 100.0% | 15 → 21 | `applyVoid` | `org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000a80111f1b8` |

##### `apply` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000a801123bf8`)

| Change | Delta |             % | Samples | Caller   | Location                                 |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `accept` | `java.util.stream.ReferencePipeline$3$1` |

##### `lambda$toCsvRows$2` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |             % | Samples | Caller  | Location                                                                                      |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------------------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `apply` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000a801123bf8` |

##### `rowToArray$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |             % | Samples | Caller                      | Location                                  |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `setUpBeforeAll$$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |      % | Samples | Caller   | Location              |
| -----: | ----: | -----: | ------: | -------- | --------------------- |
| +13.7% |    +7 | 100.0% | 51 → 58 | `addAll` | `java.util.ArrayList` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +50.0% |    +6 | 100.0% | 12 → 18 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `WatcherThread::sleep` (`<unknown>`)

| Change | Delta |             % | Samples | Caller               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `WatcherThread::run` | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

| Change | Delta |             % | Samples | Caller     | Location           |
| -----: | ----: | ------------: | ------: | ---------- | ------------------ |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `hashCode` | `java.lang.Object` |

##### `WatcherThread::run` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `Thread::call_run` | `<unknown>` |

##### `ClassVerifier::verify_class` (`<unknown>`)

| Change | Delta |             % | Samples | Caller             | Location    |
| -----: | ----: | ------------: | ------: | ------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `Verifier::verify` | `<unknown>` |

##### `ClassVerifier::verify_method` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ClassVerifier::verify_class` | `<unknown>` |

##### `CompiledICLocker::~CompiledICLocker` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                       | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `SharedRuntime::find_callee_info_helper`     | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `SharedRuntime::reresolve_call_site`         | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `SharedRuntime::resolve_sub_helper_internal` | `<unknown>` |

##### `ConcurrentGCThread::run` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `Thread::call_run` | `<unknown>` |

##### `InstanceKlass::initialize_impl` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------- |
| +200.0% |    +2 | 100.0% → 75.0% |   1 → 3 | `LinkResolver::resolve_field` | `<unknown>` |
|     new |    +1 |   0.0% → 25.0% |   0 → 1 | `InterpreterRuntime::_new`    | `<unknown>` |

##### `InstanceKlass::link_class_impl` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                               | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
| +300.0% |    +3 | 50.0% → 80.0% |   1 → 4 | `InstanceKlass::initialize_impl`                     | `<unknown>` |
| +100.0% |    +1 | 50.0% → 40.0% |   1 → 2 | `InstanceKlass::link_class_impl`                     | `<unknown>` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `SystemDictionary::resolve_hidden_class_from_stream` | `<unknown>` |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `get_class_declared_methods_helper`                  | `<unknown>` |

##### `MemAllocator::mem_allocate_inside_tlab_slow` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `MemAllocator::allocate` | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ----------- |
|     new |    +5 |  0.0% → 41.7% |   0 → 5 | `WatcherThread::sleep`                                        | `<unknown>` |
|  -57.1% |    -4 | 77.8% → 25.0% |   7 → 3 | `TaskTerminator::offer_termination`                           | `<unknown>` |
|     new |    +2 |  0.0% → 16.7% |   0 → 2 | `G1ServiceThread::wait_for_task`                              | `<unknown>` |
|     new |    +2 |  0.0% → 16.7% |   0 → 2 | `MonitorDeflationThread::monitor_deflation_thread_entry`      | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `ParseGenerator::generate` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

| Change | Delta |      % | Samples | Caller         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `Parse::Parse` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location    |
| -----: | ----: | -----: | ------: | ---------------------- | ----------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `Parse::do_all_blocks` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +75.0% |    +3 |        100.0% |   4 → 7 | `Compile::Compile`                 | `<unknown>` |
|    new |    +2 |  0.0% → 28.6% |   0 → 2 | `Parse::do_call`                   | `<unknown>` |
| +33.3% |    +1 | 75.0% → 57.1% |   3 → 4 | `PredictedCallGenerator::generate` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| +33.3% |    +3 | 42.9% → 50.0% |  9 → 12 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `Verifier::verify` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `InstanceKlass::link_class_impl` | `<unknown>` |

##### `elementData` (`java.util.ArrayList`)

| Change | Delta |      % |   Samples | Caller | Location              |
| -----: | ----: | -----: | --------: | ------ | --------------------- |
|  +5.6% |    +8 | 100.0% | 143 → 151 | `get`  | `java.util.ArrayList` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |              % | Samples | Caller       | Location                                          |
| ------: | ----: | -------------: | ------: | ------------ | ------------------------------------------------- |
|  +29.0% |    +9 | 96.9% → 100.0% | 31 → 40 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
| removed |    -1 |    3.1% → 0.0% |   1 → 0 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`         |

##### `collect` (`java.util.stream.ReferencePipeline`)

| Change | Delta |              % | Samples | Caller         | Location                                                           |
| -----: | ----: | -------------: | ------: | -------------- | ------------------------------------------------------------------ |
|    new |    +5 |   0.0% → 38.5% |   0 → 5 | `toCsvRows`    | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |
| +33.3% |    +2 | 100.0% → 61.5% |   6 → 8 | `generateData` | `org.renaissance.jdk.concurrent.JavaKMeans`                        |

##### `evaluateSequential` (`java.util.stream.ReduceOps$ReduceOp`)

|  Change | Delta |      % | Samples | Caller     | Location                            |
| ------: | ----: | -----: | ------: | ---------- | ----------------------------------- |
| +116.7% |    +7 | 100.0% |  6 → 13 | `evaluate` | `java.util.stream.AbstractPipeline` |

##### `apply` (`scala.runtime.function.JProcedure1`)

| Change | Delta |           % | Samples | Caller    | Location                             |
| -----: | ----: | ----------: | ------: | --------- | ------------------------------------ |
| +40.0% |    +6 |      100.0% | 15 → 21 | `apply`   | `scala.runtime.function.JProcedure1` |
| +40.0% |    +6 |      100.0% | 15 → 21 | `foreach` | `scala.collection.immutable.List`    |
|    new |    +2 | 0.0% → 9.5% |   0 → 2 | `foreach` | `scala.collection.IterableOnceOps`   |

##### `computeIfAbsent` (`java.util.HashMap`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
|  +3.9% |    +6 | 100.0% | 153 → 159 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `foreach` (`scala.collection.immutable.List`)

| Change | Delta |      % | Samples | Caller          | Location                                    |
| -----: | ----: | -----: | ------: | --------------- | ------------------------------------------- |
| +40.0% |    +6 | 100.0% | 15 → 21 | `runBenchmarks` | `org.renaissance.harness.RenaissanceSuite$` |

##### `<init>` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller  | Location                                    |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------------- |
| +83.3% |    +5 | 100.0% |  6 → 11 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`java.util.stream.ReferencePipeline$3$1`)

| Change | Delta |             % | Samples | Caller             | Location                                  |
| -----: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `forEachRemaining` | `java.util.Spliterators$ArraySpliterator` |

##### `evaluate` (`java.util.stream.AbstractPipeline`)

|  Change | Delta |             % | Samples | Caller                | Location                             |
| ------: | ----: | ------------: | ------: | --------------------- | ------------------------------------ |
| +116.7% |    +7 | 54.5% → 81.3% |  6 → 13 | `collect`             | `java.util.stream.ReferencePipeline` |
|  +11.1% |    +1 | 81.8% → 62.5% |  9 → 10 | `evaluateToArrayNode` | `java.util.stream.AbstractPipeline`  |

##### `forEachRemaining` (`java.util.Spliterators$ArraySpliterator`)

| Change | Delta |             % | Samples | Caller     | Location                            |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `copyInto` | `java.util.stream.AbstractPipeline` |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| +62.5% |    +5 | 100.0% |  8 → 13 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `G1FullGCCompactTask::compact_region` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1FullGCCompactTask::work` | `<unknown>` |

##### `G1FullGCCompactTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `WorkerThread::run` | `<unknown>` |

##### `G1FullGCPrepareTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `WorkerThread::run` | `<unknown>` |

##### `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1FullGCPrepareTask::work` | `<unknown>` |

##### `G1FullGCCompactTask::copy_object_to_new_location` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                               | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `G1FullGCCompactTask::G1CompactRegionClosure::apply` | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `G1FullGCCompactTask::compact_region`                | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                                    | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `G1MergeHeapRootsTask::work`                                              | `<unknown>` |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `G1PostEvacuateCollectionSetCleanupTask2::FreeCollectionSetTask::do_work` | `<unknown>` |

##### `G1FullGCCompactTask::G1CompactRegionClosure::apply` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `G1FullGCCompactTask::compact_region` | `<unknown>` |

##### `G1ServiceThread::run_service` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `ConcurrentGCThread::run` | `<unknown>` |

##### `void HeapRegion::apply_to_marked_objects<G1AdjustLiveClosure>` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                  | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------- | ----------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `G1AdjustRegionClosure::do_heap_region` | `<unknown>` |

##### `G1AdjustRegionClosure::do_heap_region` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1BatchedTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `WorkerThread::run` | `<unknown>` |

##### `G1FullGCAdjustTask::work` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller              | Location    |
| ------: | ----: | -----: | ------: | ------------------- | ----------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `WorkerThread::run` | `<unknown>` |

##### `G1MergeHeapRootsTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `WorkerThread::run` | `<unknown>` |

##### `void OopOopIterateDispatch<G1AdjustClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                          | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------- | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `void HeapRegion::apply_to_marked_objects<G1AdjustLiveClosure>` | `<unknown>` |

##### `G1BarrierSet::write_ref_array_work` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `addAll` | `java.util.ArrayList` |

##### `G1BarrierSetRuntime::write_ref_array_post_entry` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `addAll` | `java.util.ArrayList` |

##### `G1CollectedHeap::attempt_allocation` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                        | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `G1CollectedHeap::attempt_allocation_slow` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| +200.0% |    +2 | 50.0% → 75.0% |   1 → 3 | `G1CollectedHeap::attempt_allocation` | `<unknown>` |

##### `G1CollectedHeap::new_mutator_alloc_region` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                         | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1AllocRegion::new_alloc_region_and_allocate` | `<unknown>` |

##### `G1FullGCCompactionPoint::forward` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +88.9% |    +8 | 100.0% |  9 → 17 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +800.0% |    +8 | 100.0% |   1 → 9 | `Compilation::compile_java_method` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +26.9% |    +7 | 100.0% | 26 → 33 | `Compile::Compile` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                  | Location    |
| -----: | ----: | ------------: | ------: | ----------------------- | ----------- |
|    new |    +7 | 0.0% → 100.0% |   0 → 7 | `Compilation::emit_lir` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +50.0% |    +6 | 100.0% | 12 → 18 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +50.0% |    +6 | 100.0% | 12 → 18 | `Compilation::Compilation` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `LinearScan::allocate_registers` | `<unknown>` |

##### `LinearScan::allocate_registers` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `LinearScanWalker::activate_current` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `IntervalWalker::walk_to` | `<unknown>` |

##### `LinearScanWalker::alloc_free_reg` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller              | Location    |
| ------: | ----: | -----: | ------: | ------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseCFG::global_code_motion` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `PhaseCFG::do_global_code_motion` | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_fixed` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `PhaseCCP::PhaseCCP` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `Compile::Optimize` | `<unknown>` |

##### `PhaseCCP::analyze` (`<unknown>`)

| Change | Delta |             % | Samples | Caller               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseCCP::PhaseCCP` | `<unknown>` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |       Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
|  -6.7% |  -279 | 100.0% | 4,165 → 3,886 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |      % |       Samples | Caller | Location                             |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------ |
|  -6.7% |  -277 | 100.0% | 4,130 → 3,853 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |      % |       Samples | Caller   | Location                            |
| -----: | ----: | -----: | ------------: | -------- | ----------------------------------- |
|  -6.7% |  -276 | 100.0% | 4,130 → 3,854 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |       Samples | Caller             | Location                                      |
| -----: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------- |
|  -6.6% |  -274 |        100.0% | 4,154 → 3,880 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  -5.4% |  -200 | 89.8% → 91.0% | 3,729 → 3,529 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| -16.2% |  -166 | 24.7% → 22.1% |   1,024 → 858 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|  +1.7% |   +16 | 22.5% → 24.5% |     935 → 951 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
|  -6.6% |  -274 | 100.0% | 4,155 → 3,881 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
|  -6.4% |  -250 | 100.0% | 3,935 → 3,685 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller    | Location                                               |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------ |
|  -6.4% |  -250 | 100.0% | 3,935 → 3,685 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |       Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------------- |
|  -5.4% |  -237 | 100.0% | 4,424 → 4,187 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |       Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------------: | ----------------- | ---------------------------------------------------------- |
| -11.3% |  -201 | 100.0% | 1,773 → 1,572 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| -11.3% |  -201 | 100.0% | 1,773 → 1,572 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
|  -5.4% |  -201 | 100.0% | 3,731 → 3,530 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |     Samples | Caller      | Location                            |
| -----: | ----: | -----: | ----------: | ----------- | ----------------------------------- |
| -16.6% |  -175 | 100.0% | 1,052 → 877 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |       Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------------: | ----------------- | ---------------------------------------------------------- |
| -12.9% |  -171 | 100.0% | 1,321 → 1,150 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -----: | --------: | --------------------- | ---------------------------------------------------------- |
| -13.9% |  -125 | 100.0% | 902 → 777 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000`)

| Change | Delta |      % |   Samples | Caller    | Location            |
| -----: | ----: | -----: | --------: | --------- | ------------------- |
| -13.0% |   -46 | 100.0% | 355 → 309 | `forEach` | `java.util.HashMap` |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |      % |   Samples | Caller  | Location                                    |
| -----: | ----: | -----: | --------: | ------- | ------------------------------------------- |
| -12.5% |   -45 | 100.0% | 359 → 314 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller   | Location                                                               |
| -----: | ----: | -----: | --------: | -------- | ---------------------------------------------------------------------- |
| -12.2% |   -43 | 100.0% | 352 → 309 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000` |

##### `merge` (`java.util.HashMap`)

| Change | Delta |      % |   Samples | Caller           | Location                                    |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------- |
| -12.2% |   -43 | 100.0% | 352 → 309 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % |   Samples | Caller           | Location                                                   |
| -----: | ----: | ------------: | --------: | ---------------- | ---------------------------------------------------------- |
| -10.5% |   -38 | 98.4% → 98.8% | 363 → 325 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -33.3% |    -2 |   1.6% → 1.2% |     6 → 4 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `park` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |             % |   Samples | Caller      | Location                            |
| -----: | ----: | ------------: | --------: | ----------- | ----------------------------------- |
| -18.1% |   -70 | 60.8% → 53.1% | 387 → 317 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |
| +12.4% |   +31 | 39.2% → 46.9% | 249 → 280 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |   Samples | Caller           | Location                                                   |
| -----: | ----: | ------------: | --------: | ---------------- | ---------------------------------------------------------- |
| -10.5% |   -38 | 99.5% → 99.4% | 363 → 325 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -10.4% |   -38 |        100.0% | 365 → 327 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
|  -6.6% |   -30 | 100.0% | 452 → 422 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0`)

| Change | Delta |      % |   Samples | Caller | Location                                            |
| -----: | ----: | -----: | --------: | ------ | --------------------------------------------------- |
|  -5.1% |   -23 | 100.0% | 450 → 427 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller | Location                                                               |
| -----: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
|  -5.1% |   -23 | 100.0% | 450 → 427 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller  | Location                                            |
| -----: | ----: | -----: | --------: | ------- | --------------------------------------------------- |
|  -5.9% |   -14 | 100.0% | 238 → 224 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

|  Change | Delta |             % |   Samples | Caller   | Location                           |
| ------: | ----: | ------------: | --------: | -------- | ---------------------------------- |
|   -5.5% |   -13 | 98.3% → 96.6% | 238 → 225 | `merge`  | `java.util.HashMap`                |
| +100.0% |    +4 |   1.7% → 3.4% |     4 → 8 | `accept` | `java.util.stream.IntPipeline$1$1` |
|     new |    +1 |   0.0% → 0.4% |     0 → 1 | `<init>` | `java.util.stream.Nodes$ArrayNode` |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |      % | Samples | Caller             | Location                                  |
| -----: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `executeOperation` | `org.renaissance.harness.ExecutionDriver` |

##### `boxed` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % | Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | ------: | ------------------------ | ------------------------------------------------------ |
| -50.0% |    -3 | 100.0% |   6 → 3 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller           | Location                                                  |
| -----: | ----: | -----: | ------: | ---------------- | --------------------------------------------------------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % | Samples | Caller           | Location                                               |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------------------------------ |
| -33.3% |    -2 | 100.0% |   6 → 4 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| -33.3% |    -2 | 100.0% |   6 → 4 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

| Change | Delta |      % | Samples | Caller             | Location                                  |
| -----: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |              % | Samples | Caller           | Location                                                  |
| -----: | ----: | -------------: | ------: | ---------------- | --------------------------------------------------------- |
| -40.0% |    -2 | 100.0% → 75.0% |   5 → 3 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| -20.0% |    -1 |         100.0% |   5 → 4 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller    | Location                                               |
| -----: | ----: | -----: | ------: | --------- | ------------------------------------------------------ |
| -33.3% |    -1 | 100.0% |   3 → 2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `WorkerThread::run` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller             | Location    |
| -----: | ----: | -----: | -------: | ------------------ | ----------- |
| -28.4% |   -38 | 100.0% | 134 → 96 | `Thread::call_run` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller        | Location    |
| -----: | ----: | -----: | --------: | ------------- | ----------- |
|  -5.7% |   -36 | 100.0% | 635 → 599 | `Unsafe_Park` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

| Change | Delta |              % |   Samples | Caller                | Location                   |
| -----: | ----: | -------------: | --------: | --------------------- | -------------------------- |
|  -5.4% |   -35 | 100.0% → 99.8% | 643 → 608 | `park`                | `jdk.internal.misc.Unsafe` |
|    new |    +1 |    0.0% → 0.2% |     0 → 1 | `[break_stack_range]` | `<unknown>`                |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                            | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------- | ----------- |
| -20.6% |   -40 | 82.2% → 75.9% | 194 → 154 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| +16.7% |    +7 | 17.8% → 24.1% |   42 → 49 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller   | Location              |
| -----: | ----: | ------------: | --------: | -------- | --------------------- |
| -17.2% |   -23 | 64.1% → 62.4% | 134 → 111 | `copyOf` | `java.util.Arrays`    |
| -18.2% |   -12 | 31.6% → 30.3% |   66 → 54 | `merge`  | `java.util.HashMap`   |
| +44.4% |    +4 |   4.3% → 7.3% |    9 → 13 | `grow`   | `java.util.ArrayList` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                  | Location    |
| -----: | ----: | ------------: | --------: | ----------------------- | ----------- |
|  -5.6% |   -35 | 97.2% → 96.1% | 630 → 595 | `Parker::park`          | `<unknown>` |
| +33.3% |    +6 |   2.8% → 3.9% |   18 → 24 | `PlatformMonitor::wait` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller         | Location    |
| -----: | ----: | -----: | --------: | -------------- | ----------- |
|  -7.5% |   -16 | 100.0% | 212 → 196 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
|  -7.1% |   -15 | 100.0% | 211 → 196 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
|  -7.1% |   -15 | 100.0% | 211 → 196 | `_pthread_start` | `<unknown>` |

##### `KlassCleaningTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `WorkerThread::run` | `<unknown>` |

##### `__psynch_cvsignal` (`<unknown>`)

| Change | Delta |      % | Samples | Caller          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| -16.7% |    -8 | 100.0% | 48 → 40 | `Unsafe_Unpark` | `<unknown>` |

##### `TaskTerminator::offer_termination` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                             | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------------------- | ----------- |
|  -60.0% |    -6 | 90.9% → 100.0% |  10 → 4 | `G1ParEvacuateFollowersClosure::offer_termination` | `<unknown>` |
| removed |    -1 |    9.1% → 0.0% |   1 → 0 | `G1FullGCMarker::complete_marking`                 | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

| Change | Delta |      % | Samples | Caller   | Location                   |
| -----: | ----: | -----: | ------: | -------- | -------------------------- |
| -13.7% |    -7 | 100.0% | 51 → 44 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `__psynch_mutexwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -58.3% |    -7 | 100.0% |  12 → 5 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|  -57.1% |    -4 | 58.3% → 60.0% |   7 → 3 | `Mutex::lock_without_safepoint_check` | `<unknown>` |
| removed |    -3 |  25.0% → 0.0% |   3 → 0 | `_pthread_cond_wait`                  | `<unknown>` |

##### `ClassLoaderDataGraphKlassIteratorAtomic::next_klass` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `KlassCleaningTask::work` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                    | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------- | ----------- |
| -40.0% |    -4 | 100.0% |  10 → 6 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

| Change | Delta |      % | Samples | Caller         | Location                |
| -----: | ----: | -----: | ------: | -------------- | ----------------------- |
| -40.0% |    -4 | 100.0% |  10 → 6 | `defineClass1` | `java.lang.ClassLoader` |

##### `park` (`jdk.internal.misc.Unsafe`)

| Change | Delta |             % |   Samples | Caller      | Location                                 |
| -----: | ----: | ------------: | --------: | ----------- | ---------------------------------------- |
|  -6.1% |   -39 | 98.8% → 97.9% | 636 → 597 | `park`      | `java.util.concurrent.locks.LockSupport` |
| +62.5% |    +5 |   1.2% → 2.1% |    8 → 13 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

| Change | Delta |      % |   Samples | Caller   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
|  -5.1% |   -23 | 100.0% | 450 → 427 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `copyOf` (`java.util.Arrays`)

|  Change | Delta |             % |   Samples | Caller     | Location                       |
| ------: | ----: | ------------: | --------: | ---------- | ------------------------------ |
|  -13.8% |   -22 | 85.6% → 83.6% | 160 → 138 | `toArray`  | `java.util.ArrayList`          |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `getBytes` | `jdk.internal.loader.Resource` |
|   +3.8% |    +1 | 13.9% → 16.4% |   26 → 27 | `grow`     | `java.util.ArrayList`          |

##### `toArray` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
| -16.5% |   -13 | 49.4% → 47.8% | 79 → 66 | `addAll` | `java.util.ArrayList` |
| -11.1% |    -9 | 50.6% → 52.2% | 81 → 72 | `<init>` | `java.util.ArrayList` |

##### `doubleValue` (`java.lang.Double`)

| Change | Delta |             % |   Samples | Caller       | Location                                                   |
| -----: | ----: | ------------: | --------: | ------------ | ---------------------------------------------------------- |
| -73.7% |   -14 |  14.4% → 4.5% |    19 → 5 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -5.3% |    -6 | 85.6% → 95.5% | 113 → 107 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

##### `checkIndex` (`java.util.Objects`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| -33.3% |   -14 | 100.0% | 42 → 28 | `get`  | `java.util.ArrayList` |

##### `add` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Caller            | Location                                                   |
| -----: | ----: | ------------: | --------: | ----------------- | ---------------------------------------------------------- |
|  -9.9% |   -12 | 99.2% → 99.1% | 121 → 109 | `add`             | `java.util.ArrayList`                                      |
|  -9.8% |   -12 |        100.0% | 122 → 110 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -77.8% |   -35 | 100.0% | 45 → 10 | `WorkerThread::run` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                              | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------- | ----------- |
|  -76.2% |   -16 | 65.6% → 100.0% |  21 → 5 | `G1ParScanThreadState::steal_and_trim_queue`                        | `<unknown>` |
| removed |    -6 |   18.8% → 0.0% |   6 → 0 | `G1ScanHRForRegionClosure::scan_memregion`                          | `<unknown>` |
| removed |    -4 |   12.5% → 0.0% |   4 → 0 | `G1ParEvacuateFollowersClosure::do_void`                            | `<unknown>` |
| removed |    -1 |    3.1% → 0.0% |   1 → 0 | `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -72.2% |   -26 | 100.0% | 36 → 10 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| -72.2% |   -26 | 100.0% | 36 → 10 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| -72.7% |   -16 | 100.0% |  22 → 6 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParScanThreadState::do_partial_array` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| removed |   -15 | 100.0% → 0.0% |  15 → 0 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1FullGCMarker::mark_object` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                               | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------- | ----------- |
|  -25.0% |    -7 | 80.0% → 95.5% | 28 → 21 | `void objArrayOopDesc::oop_iterate_range<G1MarkAndPushClosure>`                                      | `<unknown>` |
|  -80.0% |    -4 |  14.3% → 4.5% |   5 → 1 | `G1FullGCMarker::follow_marking_stacks`                                                              | `<unknown>` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `G1FullGCMarker::complete_marking`                                                                   | `<unknown>` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1MarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1FullGCMarker::complete_marking` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -15.0% |    -9 | 100.0% | 60 → 51 | `G1FullGCMarkTask::work` | `<unknown>` |

##### `G1FullGCMarkTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -13.3% |    -8 | 100.0% | 60 → 52 | `WorkerThread::run` | `<unknown>` |

##### `G1FullGCResetMetadataTask::G1ResetMetadataClosure::do_heap_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1FullGCResetMetadataTask::G1ResetMetadataClosure::scrub_skip_compacting_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                              | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ----------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `G1FullGCResetMetadataTask::G1ResetMetadataClosure::do_heap_region` | `<unknown>` |

##### `G1FullGCResetMetadataTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `WorkerThread::run` | `<unknown>` |

##### `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| removed |    -8 |  88.9% → 0.0% |   8 → 0 | `G1ParScanThreadState::do_partial_array`        | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1ParScanThreadState::start_partial_objarray`  | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1FullGCMarker::follow_marking_stacks` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -16.7% |    -7 | 100.0% | 42 → 35 | `G1FullGCMarker::complete_marking` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| -60.0% |    -6 | 100.0% |  10 → 4 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                          | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
|  -50.0% |    -5 | 90.9% → 100.0% |  10 → 5 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |
| removed |    -1 |    9.1% → 0.0% |   1 → 0 | `G1ParScanThreadState::steal_and_trim_queue`    | `<unknown>` |

##### `G1RegionMarkStatsCache::add_live_words` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                          | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ----------- |
|  -87.5% |    -7 | 88.9% → 33.3% |   8 → 1 | `G1FullGCMarker::mark_object`                                   | `<unknown>` |
| +100.0% |    +1 | 11.1% → 66.7% |   1 → 2 | `void objArrayOopDesc::oop_iterate_range<G1MarkAndPushClosure>` | `<unknown>` |

##### `G1RemSet::scan_heap_roots` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `G1EvacuateRegionsTask::scan_roots` | `<unknown>` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `G1RemSet::scan_heap_roots` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location              |
| ------: | ----: | ------------: | ------: | -------- | --------------------- |
|  -36.1% |   -13 | 60.0% → 52.3% | 36 → 23 | `merge`  | `java.util.HashMap`   |
|  -11.1% |    -2 | 30.0% → 36.4% | 18 → 16 | `grow`   | `java.util.ArrayList` |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `copyOf` | `java.util.Arrays`    |

##### `vtable stub` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller   | Location                            |
| ------: | ----: | -----------: | ------: | -------- | ----------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `doExec` | `java.util.concurrent.ForkJoinTask` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `join`   | `java.util.concurrent.ForkJoinTask` |

##### `itable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location                |
| ------: | ----: | ------------: | ------: | --------------------- | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getExactSizeIfKnown` | `java.util.Spliterator` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -41.7% |    -5 | 100.0% |  12 → 7 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -41.7% |    -5 | 100.0% |  12 → 7 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
| -44.4% |    -4 | 69.2% → 62.5% |   9 → 5 | `Compile::optimize_loops` | `<unknown>` |
| -25.0% |    -1 | 30.8% → 37.5% |   4 → 3 | `Compile::Optimize`       | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -44.4% |    -4 | 100.0% |   9 → 5 | `Compile::Optimize` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |

##### `PhaseIdealLoop::get_late_ctrl_with_anti_dep` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `Compile::call_generator` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Parse::do_call` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| -15.4% |    -2 | 100.0% | 13 → 11 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `GraphBuilder::append_with_bci` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                      | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `GraphBuilder::if_node`                     | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `Compile::Code_Gen` | `<unknown>` |

##### `MemNode::adr_type` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseOutput::Output` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `Compile::Code_Gen` | `<unknown>` |

##### `BlockBegin::iterate_preorder` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `BlockBegin::iterate_preorder` | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::GraphBuilder`   | `<unknown>` |

##### `BlockList::iterate_backward` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `IR::compute_use_counts` | `<unknown>` |

##### `BufferNode::Allocator::allocate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1DirtyCardQueueSet::enqueue` | `<unknown>` |

##### `Canonicalizer::do_Constant` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::append_with_bci` | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |     % |       Samples | Callee            | Location                                                  |
| -----: | ----: | ----: | ------------: | ----------------- | --------------------------------------------------------- |
|  +4.1% |   +62 | 99.9% | 1,498 → 1,560 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +4.1% |   +62 | 99.9% | 1,498 → 1,560 | `vectorSum`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % |     Samples | Callee       | Location                                                  |
| -----: | ----: | ------------: | ----------: | ------------ | --------------------------------------------------------- |
|  +6.3% |   +61 | 64.5% → 65.8% | 966 → 1,027 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +8.3% |    +6 |   4.8% → 5.0% |     72 → 78 | `get`        | `java.util.ArrayList`                                     |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % |   Samples | Callee        | Location           |
| -----: | ----: | ------------: | --------: | ------------- | ------------------ |
|  -5.3% |    -6 | 11.7% → 10.4% | 113 → 107 | `doubleValue` | `java.lang.Double` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % |   Samples | Callee   | Location                            |
| -----: | ----: | ------------: | --------: | -------- | ----------------------------------- |
|  +7.3% |   +47 | 99.8% → 99.7% | 640 → 687 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % |   Samples | Callee    | Location                                               |
| -----: | ----: | ------------: | --------: | --------- | ------------------------------------------------------ |
|  +7.5% |   +48 | 99.1% → 99.4% | 641 → 689 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| -50.0% |    -3 |   0.9% → 0.4% |     6 → 3 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|    new |    +1 |   0.0% → 0.1% |     0 → 1 | `put`     | `java.util.HashMap`                                    |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Callee                   | Location                                               |
| -----: | ----: | -----: | --------: | ------------------------ | ------------------------------------------------------ |
|  +7.1% |   +46 | 100.0% | 647 → 693 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  +7.1% |   +46 | 100.0% | 647 → 693 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % |   Samples | Callee               | Location                                 |
| -----: | ----: | ------------: | --------: | -------------------- | ---------------------------------------- |
| +12.4% |   +31 | 96.9% → 94.6% | 249 → 280 | `park`               | `java.util.concurrent.locks.LockSupport` |
| +62.5% |    +5 |   3.1% → 4.4% |    8 → 13 | `parkUntil`          | `java.util.concurrent.locks.LockSupport` |
|    new |    +1 |   0.0% → 0.3% |     0 → 1 | `hasTasks`           | `java.util.concurrent.ForkJoinPool`      |
|    new |    +1 |   0.0% → 0.3% |     0 → 1 | `os::javaTimeMillis` | `<unknown>`                              |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| +19.1% |    +9 | 79.7% → 74.7% | 47 → 56 | `C2Compiler::compile_method`  | `<unknown>` |
| +50.0% |    +6 | 20.3% → 24.0% | 12 → 18 | `Compiler::compile_method`    | `<unknown>` |
|    new |    +1 |   0.0% → 1.3% |   0 → 1 | `CompilationLog::log_compile` | `<unknown>` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |   Samples | Callee   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
|  +1.7% |   +16 | 100.0% | 935 → 951 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                                                   | Location    |
| -----: | ----: | -------------: | ------: | -------------------------------------------------------- | ----------- |
| +17.8% |   +13 | 100.0% → 97.7% | 73 → 86 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|    new |    +2 |    0.0% → 2.3% |   0 → 2 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|  +27.1% |   +16 | 80.8% → 87.2% | 59 → 75 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
|  -15.4% |    -2 | 17.8% → 12.8% | 13 → 11 | `CompileQueue::get`                        | `<unknown>` |
| removed |    -1 |   1.4% → 0.0% |   1 → 0 | `ciEnv::get_method_from_handle`            | `<unknown>` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

| Change | Delta |             % | Samples | Callee                       | Location                            |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------- |
| +29.0% |    +9 | 88.6% → 88.9% | 31 → 40 | `invoke`                     | `java.lang.reflect.Method`          |
| +25.0% |    +1 | 11.4% → 11.1% |   4 → 5 | `createClassLoaderForModule` | `org.renaissance.core.ModuleLoader` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +19.1% |    +9 | 100.0% | 47 → 56 | `Compile::Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
| +26.9% |    +7 | 55.3% → 58.9% | 26 → 33 | `Compile::Code_Gen`        | `<unknown>` |
| +75.0% |    +3 |  8.5% → 12.5% |   4 → 7 | `ParseGenerator::generate` | `<unknown>` |
|  -5.9% |    -1 | 36.2% → 28.6% | 17 → 16 | `Compile::Optimize`        | `<unknown>` |

##### `hash` (`java.util.HashMap`)

| Change | Delta |            % | Samples | Callee     | Location           |
| -----: | ----: | -----------: | ------: | ---------- | ------------------ |
|    new |    +4 | 0.0% → 14.8% |   0 → 4 | `hashCode` | `java.lang.Object` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x000000a801009800`)

| Change | Delta |      % | Samples | Callee         | Location                                             |
| -----: | ----: | -----: | ------: | -------------- | ---------------------------------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000a801004800` |

##### `invoke` (`java.lang.reflect.Method`)

| Change | Delta |      % | Samples | Callee   | Location                                          |
| -----: | ----: | -----: | ------: | -------- | ------------------------------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % | Samples | Callee       | Location                                          |
| -----: | ----: | -----: | ------: | ------------ | ------------------------------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % | Samples | Callee           | Location                           |
| -----: | ----: | -----: | ------: | ---------------- | ---------------------------------- |
| +29.0% |    +9 | 100.0% | 31 → 40 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x000000a801004800`)

| Change | Delta |      % | Samples | Callee | Location                                   |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------ |
| +29.0% |    +9 | 100.0% | 31 → 40 | `main` | `org.renaissance.harness.RenaissanceSuite` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |             % | Samples | Callee                      | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------------------------------- |
|  +28.6% |   +10 | 94.6% → 97.8% | 35 → 45 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`     |
| removed |    -1 |   2.7% → 0.0% |   1 → 0 | `create`                    | `org.renaissance.core.ModuleLoader` |

##### `main` (`org.renaissance.core.Launcher`)

| Change | Delta |      % | Samples | Callee               | Location                        |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------- |
| +24.3% |    +9 | 100.0% | 37 → 46 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

| Change | Delta |             % | Samples | Callee | Location                                    |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------- |
| +31.0% |    +9 | 93.5% → 95.0% | 29 → 38 | `main` | `org.renaissance.harness.RenaissanceSuite$` |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee                | Location                                    |
| ------: | ----: | ------------: | ------: | --------------------- | ------------------------------------------- |
|  +43.8% |    +7 | 55.2% → 60.5% | 16 → 23 | `runBenchmarks`       | `org.renaissance.harness.RenaissanceSuite$` |
| +100.0% |    +2 |  6.9% → 10.5% |   2 → 4 | `<init>`              | `org.renaissance.harness.ConfigParser`      |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `excludeIncompatible` | `org.renaissance.harness.RenaissanceSuite$` |
|  -50.0% |    -1 |   6.9% → 2.6% |   2 → 1 | `loadClass`           | `java.lang.ClassLoader`                     |
|  +50.0% |    +1 |   6.9% → 7.9% |   2 → 3 | `parse`               | `org.renaissance.harness.ConfigParser`      |

##### `setUpBeforeAll` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |              % | Samples | Callee         | Location                                                           |
| -----: | ----: | -------------: | ------: | -------------- | ------------------------------------------------------------------ |
|    new |    +5 |   0.0% → 35.7% |   0 → 5 | `toCsvRows`    | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |
| +33.3% |    +2 | 100.0% → 57.1% |   6 → 8 | `generateData` | `org.renaissance.jdk.concurrent.JavaKMeans`                        |
|    new |    +1 |    0.0% → 7.1% |   0 → 1 | `asScala`      | `scala.collection.convert.AsScalaExtensions$ListHasAsScala`        |

##### `runBenchmarks` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee            | Location                                    |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------------------------------- |
|  +40.0% |    +6 | 93.8% → 91.3% | 15 → 21 | `foreach`         | `scala.collection.immutable.List`           |
| +100.0% |    +1 |   6.3% → 8.7% |   1 → 2 | `getVmStartNanos` | `org.renaissance.harness.RenaissanceSuite$` |

##### `apply` (`org.renaissance.jdk.concurrent.FjKmeans$$Lambda`)

| Change | Delta |            % | Samples | Callee                      | Location                                  |
| -----: | ----: | -----------: | ------: | --------------------------- | ----------------------------------------- |
|    new |    +5 | 0.0% → 83.3% |   0 → 5 | `setUpBeforeAll$$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `$anonfun$adapted$1`        | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `applyVoid` (`org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000a80111f1b8`)

| Change | Delta |      % | Samples | Callee                     | Location                                    |
| -----: | ----: | -----: | ------: | -------------------------- | ------------------------------------------- |
| +40.0% |    +6 | 100.0% | 15 → 21 | `runBenchmarks$$anonfun$1` | `org.renaissance.harness.RenaissanceSuite$` |

##### `executeBenchmark` (`org.renaissance.harness.ExecutionDriver`)

|  Change | Delta |             % | Samples | Callee             | Location                                  |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
| +133.3% |    +8 | 54.5% → 82.4% |  6 → 14 | `setUpBeforeAll`   | `org.renaissance.jdk.concurrent.FjKmeans` |
|  -40.0% |    -2 | 45.5% → 17.6% |   5 → 3 | `executeOperation` | `org.renaissance.harness.ExecutionDriver` |

##### `runBenchmarks$$anonfun$1` (`org.renaissance.harness.RenaissanceSuite$`)

| Change | Delta |             % | Samples | Callee             | Location                                  |
| -----: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
| +54.5% |    +6 | 73.3% → 81.0% | 11 → 17 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |

##### `apply` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000a801123bf8`)

| Change | Delta |             % | Samples | Callee               | Location                                                           |
| -----: | ----: | ------------: | ------: | -------------------- | ------------------------------------------------------------------ |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `lambda$toCsvRows$2` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |

##### `lambda$toCsvRows$2` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |             % | Samples | Callee  | Location                                          |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `apply` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda` |

##### `rowToArray$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |            % | Samples | Callee      | Location                           |
| -----: | ----: | -----------: | ------: | ----------- | ---------------------------------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `<clinit>`  | `scala.Predef$`                    |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `loadClass` | `java.lang.ClassLoader`            |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `map`       | `scala.collection.immutable.Range` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
| +16.7% |    +7 | 82.4% → 84.5% | 42 → 49 | `forward_copy_longs`       | `<unknown>` |
| -66.7% |    -2 |   5.9% → 1.7% |   3 → 1 | `G1BarrierSet::invalidate` | `<unknown>` |
| -33.3% |    -1 |   5.9% → 3.4% |   3 → 2 | `tlv_get_addr`             | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +50.0% |    +6 | 100.0% | 12 → 18 | `Compilation::Compilation` | `<unknown>` |

##### `WatcherThread::sleep` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                  | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `WatcherThread::run` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|     new |    +5 | 0.0% → 100.0% |   0 → 5 | `WatcherThread::sleep`         | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PeriodicTask::real_time_tick` | `<unknown>` |

##### `ClassVerifier::verify_class` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ClassVerifier::verify_method` | `<unknown>` |

##### `ClassVerifier::verify_method` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                      | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `ClassVerifier::verify_invoke_instructions` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `methodHandle::~methodHandle`               | `<unknown>` |

##### `CompiledICLocker::~CompiledICLocker` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `ConcurrentGCThread::run` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
|     new |    +4 | 0.0% → 100.0% |   0 → 4 | `G1ServiceThread::run_service`          | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ConcurrentRefineThread::run_service` | `<unknown>` |

##### `InstanceKlass::initialize_impl` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `InstanceKlass::link_class_impl` | `<unknown>` |

##### `InstanceKlass::link_class_impl` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|     new |    +3 |  0.0% → 60.0% |   0 → 3 | `Verifier::verify`               | `<unknown>` |
| +100.0% |    +1 | 50.0% → 40.0% |   1 → 2 | `InstanceKlass::link_class_impl` | `<unknown>` |

##### `MemAllocator::mem_allocate_inside_tlab_slow` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| +200.0% |    +2 | 50.0% → 60.0% |   1 → 3 | `G1CollectedHeap::attempt_allocation` | `<unknown>` |
| +100.0% |    +1 | 50.0% → 40.0% |   1 → 2 | `ThreadLocalAllocBuffer::print_stats` | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                  | Location    |
| -----: | ----: | -----: | ------: | ----------------------- | ----------- |
| +33.3% |    +3 | 100.0% |  9 → 12 | `PlatformMonitor::wait` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                    | Location    |
| ------: | ----: | -----------: | ------: | ------------------------- | ----------- |
|  +75.0% |    +3 |       100.0% |   4 → 7 | `Parse::do_all_blocks`    | `<unknown>` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `Parse::create_entry_map` | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `Parse::do_exits`         | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `Parse::do_one_block` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
|  +66.7% |    +2 | 75.0% → 71.4% |   3 → 5 | `Parse::do_call`         | `<unknown>` |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `Parse::do_field_access` | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `Parse::array_load`      | `<unknown>` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `Parse::do_checkcast`    | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `Parse::do_exceptions`   | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

| Change | Delta |      % | Samples | Callee         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `Parse::Parse` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee               | Location    |
| ------: | ----: | -------------: | ------: | -------------------- | ----------- |
|  +33.3% |    +6 | 85.7% → 100.0% | 18 → 24 | `__psynch_cvwait`    | `<unknown>` |
| removed |    -3 |   14.3% → 0.0% |   3 → 0 | `_pthread_cond_wait` | `<unknown>` |

##### `Verifier::verify` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ClassVerifier::verify_class` | `<unknown>` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |              % | Samples | Callee         | Location                                            |
| ------: | ----: | -------------: | ------: | -------------- | --------------------------------------------------- |
|  +29.0% |    +9 | 96.9% → 100.0% | 31 → 40 | `invoke`       | `java.lang.invoke.LambdaForm$MH.0x000000a801009800` |
| removed |    -1 |    3.1% → 0.0% |   1 → 0 | `invokeStatic` | `java.lang.invoke.DirectMethodHandle$Holder`        |

##### `collect` (`java.util.stream.ReferencePipeline`)

|  Change | Delta |      % | Samples | Callee     | Location                            |
| ------: | ----: | -----: | ------: | ---------- | ----------------------------------- |
| +116.7% |    +7 | 100.0% |  6 → 13 | `evaluate` | `java.util.stream.AbstractPipeline` |

##### `evaluateSequential` (`java.util.stream.ReduceOps$ReduceOp`)

|  Change | Delta |      % | Samples | Callee            | Location                            |
| ------: | ----: | -----: | ------: | ----------------- | ----------------------------------- |
| +116.7% |    +7 | 100.0% |  6 → 13 | `wrapAndCopyInto` | `java.util.stream.AbstractPipeline` |

##### `apply` (`scala.runtime.function.JProcedure1`)

| Change | Delta |           % | Samples | Callee      | Location                                                               |
| -----: | ----: | ----------: | ------: | ----------- | ---------------------------------------------------------------------- |
| +40.0% |    +6 |      100.0% | 15 → 21 | `apply`     | `scala.runtime.function.JProcedure1`                                   |
| +40.0% |    +6 |      100.0% | 15 → 21 | `applyVoid` | `org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000a80111f1b8` |
|    new |    +2 | 0.0% → 9.5% |   0 → 2 | `applyVoid` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda`                      |

##### `computeIfAbsent` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Callee                 | Location                                                                              |
| ------: | ----: | ------------: | ------: | ---------------------- | ------------------------------------------------------------------------------------- |
|  +47.1% |    +8 | 11.1% → 15.7% | 17 → 25 | `hash`                 | `java.util.HashMap`                                                                   |
|     new |    +2 |   0.0% → 1.3% |   0 → 2 | `apply`                | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000a8011a3940` |
| removed |    -1 |   0.7% → 0.0% |   1 → 0 | `newNode`              | `java.util.HashMap`                                                                   |
| removed |    -1 |   0.7% → 0.0% |   1 → 0 | `resize`               | `java.util.HashMap`                                                                   |
|     new |    +1 |   0.0% → 0.6% |   0 → 1 | `resolve_virtual_call` | `<unknown>`                                                                           |

##### `foreach` (`scala.collection.immutable.List`)

| Change | Delta |      % | Samples | Callee  | Location                             |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------ |
| +40.0% |    +6 | 100.0% | 15 → 21 | `apply` | `scala.runtime.function.JProcedure1` |

##### `<init>` (`java.util.HashMap`)

| Change | Delta |              % | Samples | Callee          | Location            |
| -----: | ----: | -------------: | ------: | --------------- | ------------------- |
| +66.7% |    +4 | 100.0% → 90.9% |  6 → 10 | `putMapEntries` | `java.util.HashMap` |

##### `accept` (`java.util.stream.ReferencePipeline$3$1`)

| Change | Delta |             % | Samples | Callee  | Location                                                                                      |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------------------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `apply` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000a801123bf8` |

##### `evaluate` (`java.util.stream.AbstractPipeline`)

|  Change | Delta |             % | Samples | Callee                   | Location                              |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------- |
| +116.7% |    +7 | 54.5% → 81.3% |  6 → 13 | `evaluateSequential`     | `java.util.stream.ReduceOps$ReduceOp` |
|     new |    +1 |   0.0% → 6.3% |   0 → 1 | `exactOutputSizeIfKnown` | `java.util.stream.AbstractPipeline`   |
|     new |    +1 |   0.0% → 6.3% |   0 → 1 | `makeNodeBuilder`        | `java.util.stream.ReferencePipeline`  |
|  -11.1% |    -1 | 81.8% → 50.0% |   9 → 8 | `wrapAndCopyInto`        | `java.util.stream.AbstractPipeline`   |

##### `forEachRemaining` (`java.util.Spliterators$ArraySpliterator`)

| Change | Delta |             % | Samples | Callee   | Location                                 |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `accept` | `java.util.stream.ReferencePipeline$3$1` |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % | Samples | Callee | Location                   |
| -----: | ----: | -----: | ------: | ------ | -------------------------- |
| +62.5% |    +5 | 100.0% |  8 → 13 | `park` | `jdk.internal.misc.Unsafe` |

##### `G1FullGCCompactTask::compact_region` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                               | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 66.7% |   0 → 4 | `G1FullGCCompactTask::G1CompactRegionClosure::apply` | `<unknown>` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `G1FullGCCompactTask::copy_object_to_new_location`   | `<unknown>` |

##### `G1FullGCCompactTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1FullGCCompactTask::compact_region` | `<unknown>` |

##### `G1FullGCPrepareTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>` | `<unknown>` |

##### `void HeapRegion::apply_to_marked_objects<G1FullGCPrepareTask::G1PrepareCompactLiveClosure>` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `G1FullGCCompactionPoint::forward` | `<unknown>` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `HeapRegion::update_bot_for_block` | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                                    | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `G1MergeHeapRootsTask::G1CombinedClosure::do_heap_region` | `<unknown>` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `FreeCSetClosure::do_heap_region`                         | `<unknown>` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `HeapRegionClaimer::claim_region`                         | `<unknown>` |

##### `G1FullGCCompactTask::G1CompactRegionClosure::apply` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                             | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `G1FullGCCompactTask::copy_object_to_new_location` | `<unknown>` |

##### `G1ServiceThread::run_service` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                           | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------- | ----------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `G1ServiceThread::run_task`      | `<unknown>` |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `G1ServiceThread::wait_for_task` | `<unknown>` |

##### `void HeapRegion::apply_to_marked_objects<G1AdjustLiveClosure>` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------- | ----------- |
| +300.0% |    +3 | 50.0% → 66.7% |   1 → 4 | `void OopOopIterateDispatch<G1AdjustClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1AdjustRegionClosure::do_heap_region` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                                                         | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------------------------------------------- | ----------- |
| +200.0% |    +4 | 66.7% → 100.0% |   2 → 6 | `void HeapRegion::apply_to_marked_objects<G1AdjustLiveClosure>`                                                | `<unknown>` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `void OopOopIterateBoundedDispatch<G1AdjustClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1BatchedTask::work` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                                                    | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `G1PostEvacuateCollectionSetCleanupTask2::FreeCollectionSetTask::do_work` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `G1GCParPhaseTimesTracker::~G1GCParPhaseTimesTracker`                     | `<unknown>` |

##### `G1FullGCAdjustTask::work` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1MergeHeapRootsTask::work` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                               | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `G1CollectedHeap::par_iterate_regions_array`         | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `G1GCParPhaseTimesTracker::G1GCParPhaseTimesTracker` | `<unknown>` |

##### `G1CollectedHeap::attempt_allocation` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                     | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1CollectedHeap::attempt_allocation_slow` | `<unknown>` |

##### `G1CollectedHeap::attempt_allocation_slow` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                         | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------- | ----------- |
| +100.0% |    +1 |        50.0% |   1 → 2 | `G1AllocRegion::new_alloc_region_and_allocate` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `MutatorAllocRegion::retire`                   | `<unknown>` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `Mutex::lock`                                  | `<unknown>` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `VMThread::execute`                            | `<unknown>` |

##### `G1CollectedHeap::new_mutator_alloc_region` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                         | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `G1RemSetTrackingPolicy::update_at_allocate`   | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `MasterFreeRegionListChecker::check_mt_safety` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| +800.0% |    +8 | 11.1% → 52.9% |   1 → 9 | `Compilation::emit_lir`        | `<unknown>` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `TraceTime::~TraceTime`        | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                       | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------- | ----------- |
|     new |    +7 |   0.0% → 77.8% |   0 → 7 | `LinearScan::do_linear_scan` | `<unknown>` |
| +100.0% |    +1 | 100.0% → 22.2% |   1 → 2 | `BlockList::iterate_forward` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| +166.7% |    +5 | 11.5% → 24.2% |   3 → 8 | `PhaseCFG::do_global_code_motion`    | `<unknown>` |
|  +21.4% |    +3 | 53.8% → 51.5% | 14 → 17 | `PhaseChaitin::Register_Allocate`    | `<unknown>` |
|  -40.0% |    -2 |  19.2% → 9.1% |   5 → 3 | `Matcher::match`                     | `<unknown>` |
|     new |    +2 |   0.0% → 6.1% |   0 → 2 | `PhaseBlockLayout::PhaseBlockLayout` | `<unknown>` |
|  -50.0% |    -2 |  15.4% → 6.1% |   4 → 2 | `PhaseOutput::Output`                | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                           | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------- | ----------- |
|    new |    +5 | 0.0% → 71.4% |   0 → 5 | `LinearScan::allocate_registers` | `<unknown>` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `Instruction::as_Constant`       | `<unknown>` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `SimpleExceptionStub::visit`     | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +50.0% |    +6 | 100.0% | 12 → 18 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|  +88.9% |    +8 | 75.0% → 94.4% |  9 → 17 | `Compilation::compile_java_method` | `<unknown>` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `Dependencies::assert_common_1`    | `<unknown>` |
|  -50.0% |    -1 |  16.7% → 5.6% |   2 → 1 | `ciEnv::register_method`           | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `LinearScan::allocate_registers` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `IntervalWalker::walk_to` | `<unknown>` |

##### `LinearScanWalker::activate_current` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `LinearScanWalker::alloc_free_reg` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                          | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `LinearScanWalker::free_collect_inactive_fixed` | `<unknown>` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                         | Location    |
| ------: | ----: | -----: | ------: | ------------------------------ | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseCFG::global_code_motion` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|     new |    +2 |  0.0% → 25.0% |   0 → 2 | `Node_Backward_Iterator::next`      | `<unknown>` |
|     new |    +2 |  0.0% → 25.0% |   0 → 2 | `PhaseCFG::schedule_late`           | `<unknown>` |
| +100.0% |    +1 | 33.3% → 25.0% |   1 → 2 | `PhaseCFG::partial_latency_of_defs` | `<unknown>` |
| +100.0% |    +1 | 33.3% → 25.0% |   1 → 2 | `PhaseCFG::schedule_local`          | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `PhaseCFG::schedule_pinned_nodes`   | `<unknown>` |

##### `PhaseCCP::PhaseCCP` (`<unknown>`)

| Change | Delta |             % | Samples | Callee              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseCCP::analyze` | `<unknown>` |

##### `PhaseCCP::analyze` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                   | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `IfNode::Value`                          | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseCCP::fetch_next_node`              | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseCCP::push_child_nodes_to_worklist` | `<unknown>` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % |       Samples | Callee         | Location                                      |
| -----: | ----: | ------------: | ------------: | -------------- | --------------------------------------------- |
|  -6.6% |  -274 | 99.8% → 99.9% | 4,155 → 3,881 | `topLevelExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |             % |       Samples | Callee            | Location                                                   |
| -----: | ----: | ------------: | ------------: | ----------------- | ---------------------------------------------------------- |
|  -6.4% |  -250 | 95.3% → 95.6% | 3,935 → 3,685 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| -11.3% |  -201 | 42.9% → 40.8% | 1,773 → 1,572 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +4.1% |   +62 | 36.3% → 40.5% | 1,499 → 1,561 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +7.1% |   +46 | 15.7% → 18.0% |     647 → 693 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| -10.4% |   -38 |   8.8% → 8.5% |     365 → 327 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |      % |       Samples | Callee    | Location                                               |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------ |
|  -6.7% |  -277 | 100.0% | 4,130 → 3,853 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % |       Samples | Callee                                           | Location                                            |
| ------: | ----: | ------------: | ------------: | ------------------------------------------------ | --------------------------------------------------- |
|   -6.7% |  -276 | 99.4% → 99.3% | 4,130 → 3,854 | `exec`                                           | `java.util.concurrent.RecursiveTask`                |
|   -5.1% |   -23 | 10.8% → 11.0% |     450 → 427 | `exec`                                           | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  -15.0% |    -6 |   1.0% → 0.9% |       40 → 34 | `setDone`                                        | `java.util.concurrent.ForkJoinTask`                 |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`                                         |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `vtable stub`                                    | `<unknown>`                                         |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |            % |       Samples | Callee    | Location                                      |
| -----: | ----: | -----------: | ------------: | --------- | --------------------------------------------- |
|  -6.6% |  -274 |       100.0% | 4,154 → 3,880 | `doExec`  | `java.util.concurrent.ForkJoinTask`           |
|    new |    +1 | 0.0% → <0.1% |         0 → 1 | `tryPoll` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % |       Samples | Callee                     | Location                                      |
| ------: | ----: | ------------: | ------------: | -------------------------- | --------------------------------------------- |
|   -5.4% |  -201 | 94.8% → 95.8% | 3,731 → 3,530 | `tryRemoveAndExec`         | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  -16.6% |  -175 | 26.7% → 23.8% |   1,052 → 877 | `helpJoin`                 | `java.util.concurrent.ForkJoinPool`           |
|  -18.1% |   -70 |   9.8% → 8.6% |     387 → 317 | `park`                     | `java.util.concurrent.locks.LockSupport`      |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `casAux`                   | `java.util.concurrent.ForkJoinTask`           |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `resolve_opt_virtual_call` | `<unknown>`                                   |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |            % |       Samples | Callee         | Location                             |
| ------: | ----: | -----------: | ------------: | -------------- | ------------------------------------ |
|   -6.4% |  -250 |       100.0% | 3,935 → 3,685 | `awaitDone`    | `java.util.concurrent.ForkJoinTask`  |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `getRawResult` | `java.util.concurrent.RecursiveTask` |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `vtable stub`  | `<unknown>`                          |

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

| Change | Delta |      % |       Samples | Callee      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
|  -5.4% |  -237 | 100.0% | 4,424 → 4,187 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % |       Samples | Callee      | Location                            |
| -----: | ----: | ------------: | ------------: | ----------- | ----------------------------------- |
|  -6.7% |  -279 | 94.1% → 92.8% | 4,165 → 3,886 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| +15.2% |   +39 |   5.8% → 7.1% |     257 → 296 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |       Samples | Callee                | Location                                                   |
| -----: | ----: | ------------: | ------------: | --------------------- | ---------------------------------------------------------- |
| -11.3% |  -201 |        100.0% | 1,773 → 1,572 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -12.9% |  -171 | 74.5% → 73.2% | 1,321 → 1,150 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -6.6% |   -30 | 25.5% → 26.8% |     452 → 422 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |              % |       Samples | Callee              | Location                                      |
| -----: | ----: | -------------: | ------------: | ------------------- | --------------------------------------------- |
|  -5.4% |  -200 | 99.9% → 100.0% | 3,729 → 3,529 | `doExec`            | `java.util.concurrent.ForkJoinTask`           |
| -50.0% |    -1 |   0.1% → <0.1% |         2 → 1 | `getAndClearSlot`   | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|    new |    +1 |   0.0% → <0.1% |         0 → 1 | `releaseAccess`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|    new |    +1 |   0.0% → <0.1% |         0 → 1 | `wrong_method_stub` | `<unknown>`                                   |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % |     Samples | Callee          | Location                            |
| -----: | ----: | ------------: | ----------: | --------------- | ----------------------------------- |
| -16.2% |  -166 | 97.3% → 97.8% | 1,024 → 858 | `doExec`        | `java.util.concurrent.ForkJoinTask` |
| -46.2% |    -6 |   1.2% → 0.8% |      13 → 7 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % |   Samples | Callee            | Location                                                   |
| ------: | ----: | ------------: | --------: | ----------------- | ---------------------------------------------------------- |
|  -13.9% |  -125 | 68.3% → 67.6% | 902 → 777 | `distance`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -24.5% |   -13 |   4.0% → 3.5% |   53 → 40 | `get`             | `java.util.ArrayList`                                      |
| removed |    -2 |   0.2% → 0.0% |     2 → 0 | `size`            | `java.util.ArrayList`                                      |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `SafepointBlob`   | `<unknown>`                                                |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `_new_array_Java` | `<unknown>`                                                |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |           % | Samples | Callee        | Location           |
| -----: | ----: | ----------: | ------: | ------------- | ------------------ |
| -73.7% |   -14 | 2.1% → 0.6% |  19 → 5 | `doubleValue` | `java.lang.Double` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000`)

| Change | Delta |              % |   Samples | Callee           | Location                                    |
| -----: | ----: | -------------: | --------: | ---------------- | ------------------------------------------- |
| -12.2% |   -43 | 99.2% → 100.0% | 352 → 309 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |             % |   Samples | Callee                 | Location                                                               |
| -----: | ----: | ------------: | --------: | ---------------------- | ---------------------------------------------------------------------- |
| -13.0% |   -46 | 98.9% → 98.4% | 355 → 309 | `accept`               | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000` |
|    new |    +1 |   0.0% → 0.3% |     0 → 1 | `resolve_virtual_call` | `<unknown>`                                                            |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Callee  | Location            |
| -----: | ----: | -----: | --------: | ------- | ------------------- |
| -12.2% |   -43 | 100.0% | 352 → 309 | `merge` | `java.util.HashMap` |

##### `merge` (`java.util.HashMap`)

|  Change | Delta |             % |   Samples | Callee                            | Location                                            |
| ------: | ----: | ------------: | --------: | --------------------------------- | --------------------------------------------------- |
|   -5.5% |   -13 | 67.6% → 72.8% | 238 → 225 | `apply`                           | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |
|  -36.1% |   -13 |  10.2% → 7.4% |   36 → 23 | `zero_blocks`                     | `<unknown>`                                         |
|  -18.2% |   -12 | 18.8% → 17.5% |   66 → 54 | `arrayof_jint_disjoint_arraycopy` | `<unknown>`                                         |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `hash`                            | `java.util.HashMap`                                 |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `resize`                          | `java.util.HashMap`                                 |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % |   Samples | Callee               | Location                           |
| -----: | ----: | ------------: | --------: | -------------------- | ---------------------------------- |
| -12.5% |   -45 | 97.3% → 95.4% | 359 → 314 | `forEach`            | `java.util.HashMap`                |
| +83.3% |    +5 |   1.6% → 3.3% |    6 → 11 | `<init>`             | `java.util.HashMap`                |
| -66.7% |    -2 |   0.8% → 0.3% |     3 → 1 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % |   Samples | Callee | Location                   |
| -----: | ----: | -----: | --------: | ------ | -------------------------- |
|  -6.1% |   -39 | 100.0% | 636 → 597 | `park` | `jdk.internal.misc.Unsafe` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |   Samples | Callee           | Location                                                   |
| -----: | ----: | ------------: | --------: | ---------------- | ---------------------------------------------------------- |
| -10.5% |   -38 | 99.5% → 99.4% | 363 → 325 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -10.5% |   -38 | 99.5% → 99.4% | 363 → 325 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % |   Samples | Callee                    | Location              |
| ------: | ----: | ------------: | --------: | ------------------------- | --------------------- |
|   -9.8% |   -12 | 27.0% → 26.1% | 122 → 110 | `add`                     | `java.util.ArrayList` |
|   +3.9% |    +6 | 33.8% → 37.7% | 153 → 159 | `computeIfAbsent`         | `java.util.HashMap`   |
|   +3.3% |    +2 | 13.5% → 14.9% |   61 → 63 | `get`                     | `java.util.ArrayList` |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `I2C/C2I adapters(0xbbb)` | `<unknown>`           |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `SafepointBlob`           | `<unknown>`           |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0`)

| Change | Delta |      % |   Samples | Callee         | Location                                    |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------- |
|  -5.1% |   -23 | 100.0% | 450 → 427 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |           % |   Samples | Callee      | Location                                               |
| ------: | ----: | ----------: | --------: | ----------- | ------------------------------------------------------ |
|   -5.1% |   -23 |       99.3% | 447 → 424 | `invoke`    | `java.util.concurrent.ForkJoinTask`                    |
|     new |    +1 | 0.0% → 0.2% |     0 → 1 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| removed |    -1 | 0.2% → 0.0% |     1 → 0 | `loadClass` | `java.lang.ClassLoader`                                |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % |   Samples | Callee   | Location              |
| -----: | ----: | ------------: | --------: | -------- | --------------------- |
| -11.1% |    -9 | 34.0% → 32.1% |   81 → 72 | `<init>` | `java.util.ArrayList` |
|  -3.2% |    -5 | 66.0% → 67.9% | 157 → 152 | `addAll` | `java.util.ArrayList` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

|  Change | Delta |             % |   Samples | Callee                  | Location                                    |
| ------: | ----: | ------------: | --------: | ----------------------- | ------------------------------------------- |
|   -5.9% |   -14 | 98.3% → 96.1% | 238 → 224 | `lambda$merge$6`        | `org.renaissance.jdk.concurrent.JavaKMeans` |
| +100.0% |    +4 |   1.7% → 3.4% |     4 → 8 | `lambda$generateData$5` | `org.renaissance.jdk.concurrent.JavaKMeans` |
|  +66.7% |    +2 |   1.2% → 2.1% |     3 → 5 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans` |
|     new |    +1 |   0.0% → 0.4% |     0 → 1 | `lambda$generateData$4` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |             % | Samples | Callee      | Location                           |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------- |
| removed |    -4 |  80.0% → 0.0% |   4 → 0 | `<clinit>`  | `scala.Predef$`                    |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `loadClass` | `java.lang.ClassLoader`            |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `map`       | `scala.collection.immutable.Range` |

##### `boxed` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |              % | Samples | Callee    | Location                             |
| ------: | ----: | -------------: | ------: | --------- | ------------------------------------ |
|  -40.0% |    -2 | 83.3% → 100.0% |   5 → 3 | `toArray` | `java.util.stream.ReferencePipeline` |
| removed |    -1 |   16.7% → 0.0% |   1 → 0 | `stream`  | `java.util.Arrays`                   |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % | Samples | Callee           | Location                                               |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------------------------------ |
| -33.3% |    -2 | 100.0% |   6 → 4 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| -33.3% |    -2 | 100.0% |   6 → 4 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

| Change | Delta |              % | Samples | Callee     | Location                                                             |
| -----: | ----: | -------------: | ------: | ---------- | -------------------------------------------------------------------- |
| -80.0% |    -4 | 100.0% → 33.3% |   5 → 1 | `run`      | `org.renaissance.jdk.concurrent.FjKmeans`                            |
|    new |    +2 |   0.0% → 66.7% |   0 → 2 | `validate` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000a8011a8000` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |              % | Samples | Callee           | Location                                                  |
| -----: | ----: | -------------: | ------: | ---------------- | --------------------------------------------------------- |
| -40.0% |    -2 | 100.0% → 75.0% |   5 → 3 | `add`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| -40.0% |    -2 | 100.0% → 75.0% |   5 → 3 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |            % | Samples | Callee   | Location                                                  |
| -----: | ----: | -----------: | ------: | -------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `WorkerThread::run` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|  -77.8% |   -35 | 33.6% → 10.4% | 45 → 10 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |
|  -13.3% |    -8 | 44.8% → 54.2% | 60 → 52 | `G1FullGCMarkTask::work`          | `<unknown>` |
| removed |    -8 |   6.0% → 0.0% |   8 → 0 | `G1FullGCResetMetadataTask::work` | `<unknown>` |
| removed |    -8 |   6.0% → 0.0% |   8 → 0 | `KlassCleaningTask::work`         | `<unknown>` |
|     new |    +6 |   0.0% → 6.3% |   0 → 6 | `G1FullGCCompactTask::work`       | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                                                                                                                                     | Location    |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|   -5.6% |   -35 | 99.2% → 99.3% | 630 → 595 | `__psynch_cvwait`                                                                                                                                          | `<unknown>` |
| removed |    -2 |   0.3% → 0.0% |     2 → 0 | `AccessInternal::PostRuntimeDispatch<G1BarrierSet::AccessBarrier<544868ull, G1BarrierSet>, (AccessInternal::BarrierType)2, 544868ull>::oop_access_barrier` | `<unknown>` |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `AccessInternal::PostRuntimeDispatch<G1BarrierSet::AccessBarrier<548964ull, G1BarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `SafepointMechanism::process`                                                                                                                              | `<unknown>` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `pthread_mutex_unlock`                                                                                                                                     | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                         | Location    |
| ------: | ----: | ------------: | --------: | ---------------------------------------------- | ----------- |
|   -5.7% |   -36 | 98.8% → 98.4% | 635 → 599 | `Parker::park`                                 | `<unknown>` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `JavaThreadParkedState::JavaThreadParkedState` | `<unknown>` |
|  +16.7% |    +1 |   0.9% → 1.1% |     6 → 7 | `pthread_jit_write_protect_np`                 | `<unknown>` |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `pthread_mutex_unlock`                         | `<unknown>` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee               | Location    |
| -----: | ----: | ------------: | --------: | -------------------- | ----------- |
| -20.6% |   -40 | 92.8% → 86.5% | 194 → 154 | `forward_copy_longs` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|  Change | Delta |              % |   Samples | Callee                | Location    |
| ------: | ----: | -------------: | --------: | --------------------- | ----------- |
|   -7.1% |   -15 | 99.5% → 100.0% | 211 → 196 | `thread_native_entry` | `<unknown>` |
| removed |    -1 |    0.5% → 0.0% |     1 → 0 | `ThreadJavaMain`      | `<unknown>` |

##### `thread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
|  -7.5% |   -16 | 100.0% | 212 → 196 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                          | Location    |
| ------: | ----: | ------------: | -------: | ------------------------------- | ----------- |
|  -28.4% |   -38 | 63.5% → 49.0% | 134 → 96 | `WorkerThread::run`             | `<unknown>` |
|  +20.5% |   +15 | 34.6% → 44.9% |  73 → 88 | `JavaThread::thread_main_inner` | `<unknown>` |
| +400.0% |    +4 |   0.5% → 2.6% |    1 → 5 | `WatcherThread::run`            | `<unknown>` |
| +300.0% |    +3 |   0.5% → 2.0% |    1 → 4 | `ConcurrentGCThread::run`       | `<unknown>` |
|  +50.0% |    +1 |   0.9% → 1.5% |    2 → 3 | `VMThread::run`                 | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
|  -7.1% |   -15 | 100.0% | 211 → 196 | `Thread::call_run` | `<unknown>` |

##### `KlassCleaningTask::work` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------- | ----------- |
| removed |    -5 | 62.5% → 0.0% |   5 → 0 | `ClassLoaderDataGraphKlassIteratorAtomic::next_klass` | `<unknown>` |
| removed |    -2 | 25.0% → 0.0% |   2 → 0 | `InstanceKlass::clean_weak_instanceklass_links`       | `<unknown>` |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `Klass::clean_weak_klass_links`                       | `<unknown>` |

##### `TaskTerminator::offer_termination` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
|  -57.1% |    -4 | 63.6% → 75.0% |   7 → 3 | `Monitor::wait_without_safepoint_check` | `<unknown>` |
| removed |    -3 |  27.3% → 0.0% |   3 → 0 | `Mutex::lock_without_safepoint_check`   | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
|  -16.7% |    -8 | 94.1% → 90.9% | 48 → 40 | `__psynch_cvsignal`                     | `<unknown>` |
| removed |    -1 |   2.0% → 0.0% |   1 → 0 | `Parker::unpark`                        | `<unknown>` |
|     new |    +1 |   0.0% → 2.3% |   0 → 1 | `ThreadsListHandle::~ThreadsListHandle` | `<unknown>` |
|  -50.0% |    -1 |   3.9% → 2.3% |   2 → 1 | `pthread_jit_write_protect_np`          | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

| Change | Delta |      % | Samples | Callee               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -58.3% |    -7 | 100.0% |  12 → 5 | `__psynch_mutexwait` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
| -40.0% |    -4 | 100.0% |  10 → 6 | `jvm_define_class_common` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                      | Location    |
| -----: | ----: | -----: | ------: | --------------------------- | ----------- |
| -40.0% |    -4 | 100.0% |  10 → 6 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % |   Samples | Callee                                         | Location    |
| ------: | ----: | ------------: | --------: | ---------------------------------------------- | ----------- |
|   -5.4% |   -35 | 99.8% → 99.7% | 643 → 608 | `Unsafe_Park`                                  | `<unknown>` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `JavaThreadParkedState::JavaThreadParkedState` | `<unknown>` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

| Change | Delta |      % |   Samples | Callee | Location                                                               |
| -----: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
|  -5.1% |   -23 | 100.0% | 450 → 427 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0` |

##### `copyOf` (`java.util.Arrays`)

|  Change | Delta |             % |   Samples | Callee                            | Location    |
| ------: | ----: | ------------: | --------: | --------------------------------- | ----------- |
|  -17.2% |   -23 | 71.7% → 67.3% | 134 → 111 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
|   -4.5% |    -2 | 23.5% → 25.5% |   44 → 42 | `_new_array_Java`                 | `<unknown>` |
| removed |    -1 |   0.5% → 0.0% |     1 → 0 | `zero_blocks`                     | `<unknown>` |

##### `toArray` (`java.util.ArrayList`)

| Change | Delta |      % |   Samples | Callee   | Location           |
| -----: | ----: | -----: | --------: | -------- | ------------------ |
| -13.8% |   -22 | 100.0% | 160 → 138 | `copyOf` | `java.util.Arrays` |

##### `add` (`java.util.ArrayList`)

|  Change | Delta |             % |   Samples | Callee                     | Location              |
| ------: | ----: | ------------: | --------: | -------------------------- | --------------------- |
|   -9.9% |   -12 | 99.2% → 99.1% | 121 → 109 | `add`                      | `java.util.ArrayList` |
|   +3.3% |    +2 | 50.0% → 57.3% |   61 → 63 | `grow`                     | `java.util.ArrayList` |
| removed |    -1 |   0.8% → 0.0% |     1 → 0 | `resolve_opt_virtual_call` | `<unknown>`           |
| removed |    -1 |   0.8% → 0.0% |     1 → 0 | `wrong_method_stub`        | `<unknown>`           |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                         | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------------- | ----------- |
|  -72.2% |   -26 | 80.0% → 100.0% | 36 → 10 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |
| removed |    -9 |   20.0% → 0.0% |   9 → 0 | `G1EvacuateRegionsTask::scan_roots`            | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                                                                       | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |   -15 |   46.9% → 0.0% |  15 → 0 | `G1ParScanThreadState::do_partial_array`                                                                                     | `<unknown>` |
|  -50.0% |    -5 | 31.3% → 100.0% |  10 → 5 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
| removed |    -1 |    3.1% → 0.0% |   1 → 0 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`                                                                     | `<unknown>` |
| removed |    -1 |    3.1% → 0.0% |   1 → 0 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| -72.2% |   -26 | 100.0% | 36 → 10 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|  -72.7% |   -16 | 61.1% → 60.0% |  22 → 6 | `G1ParScanThreadState::steal_and_trim_queue`       | `<unknown>` |
|  -60.0% |    -6 | 27.8% → 40.0% |  10 → 4 | `G1ParEvacuateFollowersClosure::offer_termination` | `<unknown>` |
| removed |    -4 |  11.1% → 0.0% |   4 → 0 | `G1ParScanThreadState::trim_queue_to_threshold`    | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
|  -76.2% |   -16 | 95.5% → 83.3% |  21 → 5 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |
| removed |    -1 |   4.5% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |

##### `G1ParScanThreadState::do_partial_array` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                          | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------- | ----------- |
| removed |    -8 | 53.3% → 0.0% |   8 → 0 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`        | `<unknown>` |
| removed |    -1 |  6.7% → 0.0% |   1 → 0 | `void G1ScanClosureBase::handle_non_cset_obj_common<narrowOop>` | `<unknown>` |

##### `G1FullGCMarker::mark_object` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                   | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
| -87.5% |    -7 | 22.9% → 4.5% |   8 → 1 | `G1RegionMarkStatsCache::add_live_words` | `<unknown>` |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                            | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------- | ----------- |
| removed |    -6 | 66.7% → 0.0% |   6 → 0 | `G1RemSet::scan_heap_roots`       | `<unknown>` |
| removed |    -3 | 33.3% → 0.0% |   3 → 0 | `G1RootProcessor::evacuate_roots` | `<unknown>` |

##### `G1FullGCMarker::complete_marking` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                          | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ----------- |
|  -16.7% |    -7 | 70.0% → 68.6% | 42 → 35 | `G1FullGCMarker::follow_marking_stacks`                         | `<unknown>` |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `G1FullGCMarker::mark_object`                                   | `<unknown>` |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `TaskTerminator::offer_termination`                             | `<unknown>` |
|   +7.1% |    +1 | 23.3% → 29.4% | 14 → 15 | `void objArrayOopDesc::oop_iterate_range<G1MarkAndPushClosure>` | `<unknown>` |

##### `G1FullGCMarkTask::work` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                              | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
| -15.0% |    -9 | 100.0% → 98.1% | 60 → 51 | `G1FullGCMarker::complete_marking`  | `<unknown>` |
|    new |    +1 |    0.0% → 1.9% |   0 → 1 | `G1RegionMarkStatsCache::evict_all` | `<unknown>` |

##### `G1FullGCResetMetadataTask::G1ResetMetadataClosure::do_heap_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------- | ----------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `G1FullGCResetMetadataTask::G1ResetMetadataClosure::scrub_skip_compacting_region` | `<unknown>` |

##### `G1FullGCResetMetadataTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                          | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------- | ----------- |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `void G1ScanClosureBase::handle_non_cset_obj_common<narrowOop>` | `<unknown>` |

##### `G1FullGCMarker::follow_marking_stacks` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                               | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------- | ----------- |
| -26.3% |    -5 | 45.2% → 40.0% | 19 → 14 | `void objArrayOopDesc::oop_iterate_range<G1MarkAndPushClosure>`                                      | `<unknown>` |
| -80.0% |    -4 |  11.9% → 2.9% |   5 → 1 | `G1FullGCMarker::mark_object`                                                                        | `<unknown>` |
| +50.0% |    +1 |   4.8% → 8.6% |   2 → 3 | `G1FullGCMarker::follow_object`                                                                      | `<unknown>` |
|  -9.1% |    -1 | 26.2% → 28.6% | 11 → 10 | `G1FullGCMarker::publish_and_drain_oop_tasks`                                                        | `<unknown>` |
| +50.0% |    +1 |   4.8% → 8.6% |   2 → 3 | `void OopOopIterateDispatch<G1MarkAndPushClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -60.0% |    -6 | 100.0% |  10 → 4 | `TaskTerminator::offer_termination` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                                                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `G1ParScanThreadState::start_partial_objarray`                                                                               | `<unknown>` |
| removed |    -1 |  9.1% → 0.0% |   1 → 0 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1RemSet::scan_heap_roots` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `G1ScanHRForRegionClosure::do_heap_region` | `<unknown>` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `G1ScanHRForRegionClosure::scan_heap_roots` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -41.7% |    -5 | 100.0% |  12 → 7 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -4 |  33.3% → 0.0% |   4 → 0 | `PhaseIdealLoop::Dominators`      | `<unknown>` |
|  -80.0% |    -4 | 41.7% → 14.3% |   5 → 1 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `IdealLoopTree::counted_loop`     | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `IdealLoopTree::iteration_split`  | `<unknown>` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `IdealLoopTree::loop_predication` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| -41.7% |    -5 | 92.3% → 87.5% |  12 → 7 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -44.4% |    -4 | 100.0% |   9 → 5 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

| Change | Delta |             % | Samples | Callee           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Type::hashcons` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee             | Location    |
| ------: | ----: | -----------: | ------: | ------------------ | ----------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `Arena::grow`      | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `Chunk::next_chop` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                        | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------- | ----------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |

##### `PhaseIdealLoop::get_late_ctrl_with_anti_dep` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee               | Location    |
| ------: | ----: | -----------: | ------: | -------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `MemNode::adr_type`  | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `Compile::can_alias` | `<unknown>` |

##### `Compile::call_generator` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `InlineTree::ok_to_inline` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee          | Location    |
| ------: | ----: | -------------: | ------: | --------------- | ----------- |
|   -8.3% |    -1 | 92.3% → 100.0% | 12 → 11 | `Monitor::wait` | `<unknown>` |
| removed |    -1 |    7.7% → 0.0% |   1 → 0 | `Mutex::lock`   | `<unknown>` |

##### `GraphBuilder::append_with_bci` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Canonicalizer::do_Constant` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Instruction::hash`          | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                 | Location    |
| ------: | ----: | -------------: | ------: | ---------------------- | ----------- |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `Matcher::find_shared` | `<unknown>` |
|  -25.0% |    -1 | 80.0% → 100.0% |   4 → 3 | `Matcher::xform`       | `<unknown>` |

##### `MemNode::adr_type` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                    | Location    |
| ------: | ----: | -----------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `TypeAryPtr::add_offset`  | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `TypeInstPtr::add_offset` | `<unknown>` |

##### `PhaseOutput::Output` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------- | ----------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `PhaseOutput::init_scratch_buffer_blob` | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `PhaseOutput::shorten_branches`         | `<unknown>` |

##### `BlockBegin::iterate_preorder` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `BlockBegin::iterate_preorder`   | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SubstitutionResolver::block_do` | `<unknown>` |

##### `BlockList::iterate_backward` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `UseCountComputer::block_do` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `runWorker` (`java.util.concurrent.ForkJoinPool`) ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|  Change | Delta |            % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | ----: | -----------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +12.4% |   +30 |  5.2% → 6.1% | 242 → 272 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  +26.6% |   +21 |  1.7% → 2.3% |  79 → 100 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  +60.0% |   +21 |  0.7% → 1.3% |   35 → 56 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +64.5% |   +20 |  0.7% → 1.1% |   31 → 51 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +18.9% |   +17 |  1.9% → 2.4% |  90 → 107 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  +36.8% |   +14 |  0.8% → 1.2% |   38 → 52 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +22.8% |   +13 |  1.2% → 1.6% |   57 → 70 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                 |
| +125.0% |   +10 |  0.2% → 0.4% |    8 → 18 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) |
|   +6.5% |    +9 |  2.9% → 3.3% | 138 → 147 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +90.0% |    +9 |  0.2% → 0.4% |   10 → 19 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +700.0% |    +7 | <0.1% → 0.2% |     1 → 8 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +175.0% |    +7 |  0.1% → 0.2% |    4 → 11 | `forward_copy_longs` ← `arrayof_jint_disjoint_arraycopy` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  +38.9% |    +7 |  0.4% → 0.6% |   18 → 25 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |    +6 |  0.0% → 0.1% |     0 → 6 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  +27.3% |    +6 |  0.5% → 0.6% |   22 → 28 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                         |
| +100.0% |    +6 |  0.1% → 0.3% |    6 → 12 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +75.0% |    +6 |  0.2% → 0.3% |    8 → 14 | `doubleValue` (`java.lang.Double`) ← `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +6 |  0.0% → 0.1% |     0 → 6 | `elementData` (`java.util.ArrayList`) ← `get` ← `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +10.3% |    +6 |  1.2% → 1.4% |   58 → 64 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +150.0% |    +6 |  0.1% → 0.2% |    4 → 10 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |            % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------: | ----: | -----------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -18.9% |   -23 |  2.6% → 2.2% |  122 → 99 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -17.8% |   -18 |  2.2% → 1.9% |  101 → 83 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -21.3% |   -17 |  1.7% → 1.4% |   80 → 63 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -22.7% |   -15 |  1.4% → 1.1% |   66 → 51 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -25.0% |   -14 |  1.2% → 0.9% |   56 → 42 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -27.7% |   -13 |  1.0% → 0.8% |   47 → 34 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -59.1% |   -13 |  0.5% → 0.2% |    22 → 9 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -54.2% |   -13 |  0.5% → 0.2% |   24 → 11 | `forward_copy_longs` ← `arrayof_jint_disjoint_arraycopy` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -80.0% |   -12 |  0.3% → 0.1% |    15 → 3 | `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  -21.2% |   -11 |  1.1% → 0.9% |   52 → 41 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -42.3% |   -11 |  0.6% → 0.3% |   26 → 15 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -57.9% |   -11 |  0.4% → 0.2% |    19 → 8 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -41.7% |   -10 |  0.5% → 0.3% |   24 → 14 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -64.3% |    -9 |  0.3% → 0.1% |    14 → 5 | `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -23.1% |    -9 |  0.8% → 0.7% |   39 → 30 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -40.9% |    -9 |  0.5% → 0.3% |   22 → 13 | `forward_copy_longs` ← `arrayof_jint_disjoint_arraycopy` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -8 |  0.2% → 0.0% |     8 → 0 | `G1FullGCResetMetadataTask::G1ResetMetadataClosure::scrub_skip_compacting_region` ← `G1FullGCResetMetadataTask::G1ResetMetadataClosure::do_heap_region` ← `HeapRegionManager::par_iterate` ← `G1FullGCResetMetadataTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -50.0% |    -8 |  0.3% → 0.2% |    16 → 8 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|   -7.0% |    -8 |  2.5% → 2.4% | 115 → 107 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -88.9% |    -8 | 0.2% → <0.1% |     9 → 1 | `forward_copy_longs` ← `arrayof_jint_disjoint_arraycopy` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a7000`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000a8011a2bd0`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
