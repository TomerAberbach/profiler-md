# Sampling profile diff

Collected 3,026 → 3,087 samples (+61 samples, +2.0%).

| Category          | Change | Delta |             % |       Samples |
| ----------------- | -----: | ----: | ------------: | ------------: |
| Ours              | +18.8% |  +208 | 36.5% → 42.6% | 1,106 → 1,314 |
| Native            |  -1.0% |   -12 | 39.4% → 38.2% | 1,192 → 1,180 |
| Standard library  |  -9.0% |   -42 | 15.4% → 13.7% |     466 → 424 |
| JIT               | -79.9% |  -115 |   4.8% → 0.9% |      144 → 29 |
| Compiler          | +80.4% |   +41 |   1.7% → 3.0% |       51 → 92 |
| Garbage collector | -28.4% |   -19 |   2.2% → 1.6% |       67 → 48 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 2,709 → 2,706 samples (89.5% → 87.7%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 2,709 → 2,705 samples (89.5% → 87.6%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── 2,219 → 2,098 samples (73.3% → 68.0%, self 0.1% → 0.5%) scan
│       │   └── 2,205 → 2,078 samples (72.9% → 67.3%) topLevelExec at java.util.concurrent.ForkJoinPool$WorkQueue
│       │       └── 2,203 → 2,078 samples (72.8% → 67.3%) doExec at java.util.concurrent.ForkJoinTask
│       │           ├── … 2,181 → 2,068 samples (72.1% → 67.0%) exec at java.util.concurrent.RecursiveTask
│       │           │   └── 2,179 → 2,068 samples (72.0% → 67.0%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │           │       ├── 989 → 1,057 samples (32.7% → 34.2%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │           │       │   ├── … 654 → 782 samples (21.6% → 25.3%, self 8.5% → 9.3%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │           │       │   │   ├── 324 → 426 samples (10.7% → 13.8%, self 10.1% → 13.3%) distance
│       │           │       │   │   │   └── 16 → 11 samples (0.5% → 0.4%) doubleValue at java.lang.Double
│       │           │       │   │   └── 74 → 69 samples (2.4% → 2.2%) 3 more callees, led by (2.2% → 2.1%) get at java.util.ArrayList
│       │           │       │   └── … 334 → 275 samples (11.0% → 8.9%, self 2.6% → 2.7%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │           │       │       ├── 132 → 92 samples (4.4% → 3.0%, self 2.3% → 0.7%) add at java.util.ArrayList
│       │           │       │       │   └── … 62 → 71 samples (2.0% → 2.3%, self 0.9% → 1.8%) grow at java.util.ArrayList
│       │           │       │       │       └── … 29 → 6 samples (1.0% → 0.2%) zero_blocks
│       │           │       │       └── 124 → 100 samples (4.1% → 3.2%) 4 more callees, led by (3.4% → 2.6%) computeIfAbsent at java.util.HashMap
│       │           │       ├── 548 → 609 samples (18.1% → 19.7%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │           │       │   └── … 547 → 609 samples (18.1% → 19.7%, self 5.5% → 7.2%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │           │       │       ├── 314 → 331 samples (10.4% → 10.7%, self 9.5% → 9.8%) accumulate
│       │           │       │       │   ├── 27 → 22 samples (0.9% → 0.7%, self 1.4% → 1.1% globally) doubleValue at java.lang.Double
│       │           │       │       │   └── … 1 → 6 samples (<0.1% → 0.2%, self 0.2% → 0.8% globally) semaphore_wait_trap
│       │           │       │       └── 67 → 57 samples (2.2% → 1.8%) 2 more callees, led by (2.2% → 1.8%) get at java.util.ArrayList
│       │           │       ├── … 312 → 101 samples (10.3% → 3.3%) merge at java.util.HashMap
│       │           │       │   ├── 178 → 66 samples (5.9% → 2.1%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda
│       │           │       │   │   └── 178 → 66 samples (5.9% → 2.1%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │           │       │   │       ├── 89 → 33 samples (2.9% → 1.1%) addAll at java.util.ArrayList …
│       │           │       │   │       └── … 77 → 27 samples (2.5% → 0.9%, self 5.5% → 2.1% globally) forward_copy_longs
│       │           │       │   ├── 107 → 13 samples (3.5% → 0.4%, self 4.7% → 0.8% globally) zero_blocks
│       │           │       │   └── 20 → 12 samples (0.7% → 0.4%) 2 more callees, led by (0.6% → 0.4%) arrayof_oop_disjoint_arraycopy_uninit
│       │           │       ├── … 13 → 1 sample (0.4% → <0.1%, self 1.4% → 0.3% globally) __psynch_cvsignal
│       │           │       └── 304 → 287 samples (10.0% → 9.3%) 8 more callees, led by (9.4% → 8.7%) join at java.util.concurrent.ForkJoinTask
│       │           └── 22 → 9 samples (0.7% → 0.3%) 2 more callees, led by (0.7% → 0.2%) setDone
│       └── 487 → 603 samples (16.1% → 19.5%) awaitWork
│           ├── … 429 → 504 samples (14.2% → 16.3%, self 25.7% → 28.6% globally) __psynch_cvwait
│           └── 48 → 89 samples (1.6% → 2.9%) 3 more callees, led by (1.5% → 2.8%) parkUntil at java.util.concurrent.locks.LockSupport
├── … 264 → 260 samples (8.7% → 8.4%) Thread::call_run
│   ├── … 69 → 28 samples (2.3% → 0.9%) __semwait_signal
│   └── 194 → 230 samples (6.4% → 7.5%) 5 more callees, led by (3.0% → 5.5%) JavaThread::thread_main_inner
└── 52 → 120 samples (1.7% → 3.9%) 8 more root frames, led by (1.4% → 3.5%) main at org.renaissance.core.Launcher
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                                                                                    | Location                                                   |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
|  +13.4% |  +104 | 25.7% → 28.6% | 778 → 882 | `__psynch_cvwait`                                                                                           | `<unknown>`                                                |
|  +33.6% |  +103 | 10.1% → 13.3% | 307 → 410 | `distance`                                                                                                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +33.1% |   +55 |   5.5% → 7.2% | 166 → 221 | `vectorSum`                                                                                                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +123.1% |   +32 |   0.9% → 1.9% |   26 → 58 | `grow`                                                                                                      | `java.util.ArrayList`                                      |
|  +12.1% |   +31 |   8.5% → 9.3% | 256 → 287 | `findNearestCentroid`                                                                                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +230.0% |   +23 |   0.3% → 1.1% |   10 → 33 | `__psynch_mutexwait`                                                                                        | `<unknown>`                                                |
| +257.1% |   +18 |   0.2% → 0.8% |    7 → 25 | `semaphore_wait_trap`                                                                                       | `<unknown>`                                                |
|   +5.9% |   +17 |   9.5% → 9.8% | 286 → 303 | `accumulate`                                                                                                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +700.0% |   +14 |   0.1% → 0.5% |    2 → 16 | `scan`                                                                                                      | `java.util.concurrent.ForkJoinPool`                        |
|   +6.4% |    +5 |   2.6% → 2.7% |   78 → 83 | `collectClusters`                                                                                           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +71.4% |    +5 |   0.2% → 0.4% |    7 → 12 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>`                  | `<unknown>`                                                |
|     new |    +4 |   0.0% → 0.1% |     0 → 4 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>`                                                |
|     new |    +4 |   0.0% → 0.1% |     0 → 4 | `PhaseChaitin::elide_copy`                                                                                  | `<unknown>`                                                |
|  +42.9% |    +3 |   0.2% → 0.3% |    7 → 10 | `merge`                                                                                                     | `java.util.HashMap`                                        |
|  +60.0% |    +3 |   0.2% → 0.3% |     5 → 8 | `inflate_fast`                                                                                              | `<unknown>`                                                |
| +300.0% |    +3 |  <0.1% → 0.1% |     1 → 4 | `PhaseChaitin::build_ifg_physical`                                                                          | `<unknown>`                                                |
| +150.0% |    +3 |   0.1% → 0.2% |     2 → 5 | `swtch_pri`                                                                                                 | `<unknown>`                                                |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `putVal`                                                                                                    | `java.util.HashMap`                                        |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `mach_absolute_time`                                                                                        | `<unknown>`                                                |
| +200.0% |    +2 |  <0.1% → 0.1% |     1 → 3 | `forEach`                                                                                                   | `java.util.HashMap`                                        |

##### Ours

| Change | Delta |             % |   Samples | Function                 | Location                                                   |
| -----: | ----: | ------------: | --------: | ------------------------ | ---------------------------------------------------------- |
| +33.6% |  +103 | 10.1% → 13.3% | 307 → 410 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +33.1% |   +55 |   5.5% → 7.2% | 166 → 221 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +12.1% |   +31 |   8.5% → 9.3% | 256 → 287 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +5.9% |   +17 |   9.5% → 9.8% | 286 → 303 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +6.4% |    +5 |   2.6% → 2.7% |   78 → 83 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    new |    +2 |   0.0% → 0.1% |     0 → 2 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| +50.0% |    +1 |          0.1% |     2 → 3 | `lambda$generateData$3`  | `org.renaissance.jdk.concurrent.JavaKMeans`                |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `<init>`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|    new |    +1 |  0.0% → <0.1% |     0 → 1 | `<init>`                 | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### Native

|  Change | Delta |             % |   Samples | Function                                                                                                                                                                   | Location    |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +13.4% |  +104 | 25.7% → 28.6% | 778 → 882 | `__psynch_cvwait`                                                                                                                                                          | `<unknown>` |
| +230.0% |   +23 |   0.3% → 1.1% |   10 → 33 | `__psynch_mutexwait`                                                                                                                                                       | `<unknown>` |
| +257.1% |   +18 |   0.2% → 0.8% |    7 → 25 | `semaphore_wait_trap`                                                                                                                                                      | `<unknown>` |
|  +60.0% |    +3 |   0.2% → 0.3% |     5 → 8 | `inflate_fast`                                                                                                                                                             | `<unknown>` |
| +150.0% |    +3 |   0.1% → 0.2% |     2 → 5 | `swtch_pri`                                                                                                                                                                | `<unknown>` |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `mach_absolute_time`                                                                                                                                                       | `<unknown>` |
| +200.0% |    +2 |  <0.1% → 0.1% |     1 → 3 | `write`                                                                                                                                                                    | `<unknown>` |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `SymbolTable::lookup_shared`                                                                                                                                               | `<unknown>` |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `close`                                                                                                                                                                    | `<unknown>` |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `JavaThread::threadObj`                                                                                                                                                    | `<unknown>` |
| +100.0% |    +1 |  <0.1% → 0.1% |     1 → 2 | `SymbolTable::lookup_only`                                                                                                                                                 | `<unknown>` |
|  +14.3% |    +1 |   0.2% → 0.3% |     7 → 8 | `pthread_jit_write_protect_np`                                                                                                                                             | `<unknown>` |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `resolve_static_call`                                                                                                                                                      | `<unknown>` |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `AccessInternal::PostRuntimeDispatch<ShenandoahBarrierSet::AccessBarrier<548964ull, ShenandoahBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
| +100.0% |    +1 |  <0.1% → 0.1% |     1 → 2 | `resource_allocate_bytes`                                                                                                                                                  | `<unknown>` |
| +100.0% |    +1 |  <0.1% → 0.1% |     1 → 2 | `ClassLoaderData::oops_do`                                                                                                                                                 | `<unknown>` |
|  +50.0% |    +1 |          0.1% |     2 → 3 | `__mmap`                                                                                                                                                                   | `<unknown>` |
| +100.0% |    +1 |  <0.1% → 0.1% |     1 → 2 | `read`                                                                                                                                                                     | `<unknown>` |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `bsearch`                                                                                                                                                                  | `<unknown>` |
|  +50.0% |    +1 |          0.1% |     2 → 3 | `_platform_memset`                                                                                                                                                         | `<unknown>` |

##### Standard library

|  Change | Delta |            % | Samples | Function                     | Location                                      |
| ------: | ----: | -----------: | ------: | ---------------------------- | --------------------------------------------- |
| +123.1% |   +32 |  0.9% → 1.9% | 26 → 58 | `grow`                       | `java.util.ArrayList`                         |
| +700.0% |   +14 |  0.1% → 0.5% |  2 → 16 | `scan`                       | `java.util.concurrent.ForkJoinPool`           |
|  +42.9% |    +3 |  0.2% → 0.3% |  7 → 10 | `merge`                      | `java.util.HashMap`                           |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `putVal`                     | `java.util.HashMap`                           |
| +200.0% |    +2 | <0.1% → 0.1% |   1 → 3 | `forEach`                    | `java.util.HashMap`                           |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `accept`                     | `java.util.stream.IntPipeline$1$1`            |
| +200.0% |    +2 | <0.1% → 0.1% |   1 → 3 | `accept`                     | `java.util.stream.Nodes$FixedNodeBuilder`     |
| +200.0% |    +2 | <0.1% → 0.1% |   1 → 3 | `push`                       | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `doExec`                     | `java.util.concurrent.ForkJoinTask`           |
|  +33.3% |    +1 |         0.1% |   3 → 4 | `runWorker`                  | `java.util.concurrent.ForkJoinPool`           |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `toArray`                    | `java.util.ArrayList`                         |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `park`                       | `jdk.internal.misc.Unsafe`                    |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `next`                       | `java.util.Random`                            |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `evaluate`                   | `java.util.stream.AbstractPipeline`           |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `evaluateToArrayNode`        | `java.util.stream.AbstractPipeline`           |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `putBuffer`                  | `java.nio.ByteBuffer`                         |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `signalWaiters`              | `java.util.concurrent.ForkJoinTask`           |
|  +50.0% |    +1 |         0.1% |   2 → 3 | `<init>`                     | `java.util.stream.AbstractPipeline`           |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `addConstantMemberReference` | `jdk.internal.org.objectweb.asm.SymbolTable`  |
| +100.0% |    +1 | <0.1% → 0.1% |   1 → 2 | `allocateInstance`           | `java.lang.invoke.DirectMethodHandle`         |

##### JIT

|  Change | Delta |            % | Samples | Function      | Location    |
| ------: | ----: | -----------: | ------: | ------------- | ----------- |
| +100.0% |    +1 | <0.1% → 0.1% |   1 → 2 | `vtable stub` | `<unknown>` |

##### Compiler

|  Change | Delta |            % | Samples | Function                                      | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------- | ----------- |
|     new |    +4 |  0.0% → 0.1% |   0 → 4 | `PhaseChaitin::elide_copy`                    | `<unknown>` |
| +300.0% |    +3 | <0.1% → 0.1% |   1 → 4 | `PhaseChaitin::build_ifg_physical`            | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `PhaseLive::compute`                          | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `PhaseIdealLoop::build_loop_late`             | `<unknown>` |
| +200.0% |    +2 | <0.1% → 0.1% |   1 → 3 | `PhaseChaitin::Split`                         | `<unknown>` |
| +200.0% |    +2 | <0.1% → 0.1% |   1 → 3 | `PhaseIdealLoop::build_loop_early`            | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `PhaseChaitin::post_allocate_copy_removal`    | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `IntervalWalker::walk_to`                     | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PhaseChaitin::Register_Allocate`             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `Node::replace_edge`                          | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PhaseIterGVN::subsume_node`                  | `<unknown>` |
| +100.0% |    +1 | <0.1% → 0.1% |   1 → 2 | `IndexSetIterator::advance_and_next`          | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphBuilder::handle_exception`              | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `Scheduling::DoScheduling`                    | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PhaseChaitin::gather_lrg_masks`              | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ValueMap::kill_all`                          | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `TypeOopPtr::TypeOopPtr`                      | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `LinearScanWalker::combine_spilled_intervals` | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `Node::add_prec`                              | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `MachSpillCopyNode::oper_input_base`          | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                                                                    | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
|  +71.4% |    +5 |  0.2% → 0.4% |  7 → 12 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>`                  | `<unknown>` |
|     new |    +4 |  0.0% → 0.1% |   0 → 4 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |
|  +33.3% |    +1 |         0.1% |   3 → 4 | `ShenandoahMark::count_liveness`                                                                            | `<unknown>` |
| +100.0% |    +1 | <0.1% → 0.1% |   1 → 2 | `ShenandoahHeap::evacuate_object`                                                                           | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % |   Samples | Function                                                                                                        | Location                                                   |
| ------: | ----: | -----------: | --------: | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
|  -81.6% |  -115 |  4.7% → 0.8% |  141 → 26 | `zero_blocks`                                                                                                   | `<unknown>`                                                |
|  -60.0% |   -99 |  5.5% → 2.1% |  165 → 66 | `forward_copy_longs`                                                                                            | `<unknown>`                                                |
|  -70.0% |   -49 |  2.3% → 0.7% |   70 → 21 | `add`                                                                                                           | `java.util.ArrayList`                                      |
|  -59.7% |   -43 |  2.4% → 0.9% |   72 → 29 | `__semwait_signal`                                                                                              | `<unknown>`                                                |
|  -78.0% |   -32 |  1.4% → 0.3% |    41 → 9 | `__psynch_cvsignal`                                                                                             | `<unknown>`                                                |
|  -12.6% |   -11 |  2.9% → 2.5% |   87 → 76 | `computeIfAbsent`                                                                                               | `java.util.HashMap`                                        |
|   -6.9% |   -10 |  4.8% → 4.3% | 144 → 134 | `elementData`                                                                                                   | `java.util.ArrayList`                                      |
|  -76.9% |   -10 |  0.4% → 0.1% |    13 → 3 | `__bzero`                                                                                                       | `<unknown>`                                                |
|  -23.3% |   -10 |  1.4% → 1.1% |   43 → 33 | `doubleValue`                                                                                                   | `java.lang.Double`                                         |
|  -61.5% |    -8 |  0.4% → 0.2% |    13 → 5 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>`                                                |
|  -36.8% |    -7 |  0.6% → 0.4% |   19 → 12 | `void ShenandoahMark::mark_through_ref<narrowOop>`                                                              | `<unknown>`                                                |
|  -60.0% |    -6 |  0.3% → 0.1% |    10 → 4 | `arrayof_oop_disjoint_arraycopy_uninit`                                                                         | `<unknown>`                                                |
|  -50.0% |    -4 |  0.3% → 0.1% |     8 → 4 | `helpJoin`                                                                                                      | `java.util.concurrent.ForkJoinPool`                        |
|  -80.0% |    -4 | 0.2% → <0.1% |     5 → 1 | `Unsafe_Park`                                                                                                   | `<unknown>`                                                |
| removed |    -4 |  0.1% → 0.0% |     4 → 0 | `createSubtask`                                                                                                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -57.1% |    -4 |  0.2% → 0.1% |     7 → 3 | `hash`                                                                                                          | `java.util.HashMap`                                        |
| removed |    -4 |  0.1% → 0.0% |     4 → 0 | `newNode`                                                                                                       | `java.util.HashMap`                                        |
| removed |    -3 |  0.1% → 0.0% |     3 → 0 | `getAndBitwiseOrInt`                                                                                            | `jdk.internal.misc.Unsafe`                                 |
|  -75.0% |    -3 | 0.1% → <0.1% |     4 → 1 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                                        | `<unknown>`                                                |
|  -75.0% |    -3 | 0.1% → <0.1% |     4 → 1 | `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`       | `<unknown>`                                                |

##### Ours

|  Change | Delta |            % | Samples | Function         | Location                                                   |
| ------: | ----: | -----------: | ------: | ---------------- | ---------------------------------------------------------- |
| removed |    -4 |  0.1% → 0.0% |   4 → 0 | `createSubtask`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `createSubtask`  | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |
|  -50.0% |    -1 | 0.1% → <0.1% |   2 → 1 | `add`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

##### Native

|  Change | Delta |            % |  Samples | Function                                                                                                                                                                     | Location    |
| ------: | ----: | -----------: | -------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -60.0% |   -99 |  5.5% → 2.1% | 165 → 66 | `forward_copy_longs`                                                                                                                                                         | `<unknown>` |
|  -59.7% |   -43 |  2.4% → 0.9% |  72 → 29 | `__semwait_signal`                                                                                                                                                           | `<unknown>` |
|  -78.0% |   -32 |  1.4% → 0.3% |   41 → 9 | `__psynch_cvsignal`                                                                                                                                                          | `<unknown>` |
|  -76.9% |   -10 |  0.4% → 0.1% |   13 → 3 | `__bzero`                                                                                                                                                                    | `<unknown>` |
|  -60.0% |    -6 |  0.3% → 0.1% |   10 → 4 | `arrayof_oop_disjoint_arraycopy_uninit`                                                                                                                                      | `<unknown>` |
|  -80.0% |    -4 | 0.2% → <0.1% |    5 → 1 | `Unsafe_Park`                                                                                                                                                                | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |    2 → 0 | `ObjAllocator::initialize`                                                                                                                                                   | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |    2 → 0 | `Klass::check_array_allocation_length`                                                                                                                                       | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |    2 → 0 | `arrayof_oop_disjoint_arraycopy`                                                                                                                                             | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |    2 → 0 | `_pthread_cond_wait`                                                                                                                                                         | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |    2 → 0 | `pthread_testcancel`                                                                                                                                                         | `<unknown>` |
|  -66.7% |    -2 | 0.1% → <0.1% |    3 → 1 | `ObjArrayAllocator::initialize`                                                                                                                                              | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |    2 → 0 | `clock_gettime`                                                                                                                                                              | `<unknown>` |
|  -25.0% |    -1 |         0.1% |    4 → 3 | `InstanceKlass::find_method_index`                                                                                                                                           | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `VectorSet::VectorSet`                                                                                                                                                       | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `_xzm_xzone_free_freelist`                                                                                                                                                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `LinkResolver::check_method_loader_constraints`                                                                                                                              | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `Goto::Goto`                                                                                                                                                                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `ClassFileParser::parse_constant_pool_entries`                                                                                                                               | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `AccessInternal::PostRuntimeDispatch<ShenandoahBarrierSet::AccessBarrier<2383974ull, ShenandoahBarrierSet>, (AccessInternal::BarrierType)3, 2383974ull>::oop_access_barrier` | `<unknown>` |

##### Standard library

|  Change | Delta |            % |   Samples | Function             | Location                                                  |
| ------: | ----: | -----------: | --------: | -------------------- | --------------------------------------------------------- |
|  -70.0% |   -49 |  2.3% → 0.7% |   70 → 21 | `add`                | `java.util.ArrayList`                                     |
|  -12.6% |   -11 |  2.9% → 2.5% |   87 → 76 | `computeIfAbsent`    | `java.util.HashMap`                                       |
|   -6.9% |   -10 |  4.8% → 4.3% | 144 → 134 | `elementData`        | `java.util.ArrayList`                                     |
|  -23.3% |   -10 |  1.4% → 1.1% |   43 → 33 | `doubleValue`        | `java.lang.Double`                                        |
|  -50.0% |    -4 |  0.3% → 0.1% |     8 → 4 | `helpJoin`           | `java.util.concurrent.ForkJoinPool`                       |
|  -57.1% |    -4 |  0.2% → 0.1% |     7 → 3 | `hash`               | `java.util.HashMap`                                       |
| removed |    -4 |  0.1% → 0.0% |     4 → 0 | `newNode`            | `java.util.HashMap`                                       |
| removed |    -3 |  0.1% → 0.0% |     3 → 0 | `getAndBitwiseOrInt` | `jdk.internal.misc.Unsafe`                                |
| removed |    -2 |  0.1% → 0.0% |     2 → 0 | `exec`               | `java.util.concurrent.RecursiveTask`                      |
| removed |    -2 |  0.1% → 0.0% |     2 → 0 | `putMapEntries`      | `java.util.HashMap`                                       |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `join`               | `java.util.concurrent.ForkJoinTask`                       |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `topLevelExec`       | `java.util.concurrent.ForkJoinPool$WorkQueue`             |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `<init>`             | `java.util.ArrayList`                                     |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `get`                | `java.lang.ref.Reference`                                 |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `invoke`             | `java.lang.invoke.LambdaForm$MH`                          |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `index`              | `java.lang.invoke.VarHandleByteArrayAsShorts$ArrayHandle` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `hashCode`           | `java.lang.Object`                                        |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `awaitWork`          | `java.util.concurrent.ForkJoinPool`                       |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `indexFor`           | `java.util.WeakHashMap`                                   |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `decode`             | `sun.net.www.ParseUtil`                                   |

##### JIT

|  Change | Delta |            % |  Samples | Function      | Location    |
| ------: | ----: | -----------: | -------: | ------------- | ----------- |
|  -81.6% |  -115 |  4.7% → 0.8% | 141 → 26 | `zero_blocks` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `itable stub` | `<unknown>` |

##### Compiler

|  Change | Delta |            % | Samples | Function                                      | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------- | ----------- |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `PhaseLive::add_liveout`                      | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `GraphBuilder::invoke`                        | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Compile::disconnect_useless_nodes`           | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseChaitin::bias_color`                    | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseChaitin::Select`                        | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `MacroAssembler::decode_klass_not_null`       | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `MachProjNode::bottom_type`                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ShenandoahLoadReferenceBarrierNode::Opcode`  | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseIterGVN::add_users_to_worklist`         | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseIdealLoop::compute_lca_of_uses`         | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseIdealLoop::get_loop`                    | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Node_Array::insert`                          | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `TypeInterfaces::intersection_with`           | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ValueStack::ValueStack`                      | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseIdealLoop::split_if_with_blocks_post`   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Scheduling::ComputeRegisterAntidependencies` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Node::add_req`                               | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Node_Array::remove`                          | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `branchNode::is_block_proj`                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `LinearScan::build_intervals`                 | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                                                                        | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
|  -61.5% |    -8 |  0.4% → 0.2% |  13 → 5 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
|  -36.8% |    -7 |  0.6% → 0.4% | 19 → 12 | `void ShenandoahMark::mark_through_ref<narrowOop>`                                                              | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                                        | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`       | `<unknown>` |
|  -40.0% |    -2 |  0.2% → 0.1% |   5 → 3 | `ShenandoahMarkBitMap::get_next_marked_addr`                                                                    | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ShenandoahReentrantLock::lock`                                                                                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ShenandoahIsUnloadingBehaviour::has_dead_oop`                                                                  | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|  -50.0% |    -1 | 0.1% → <0.1% |   2 → 1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ShenandoahNMethod::detect_reloc_oops`                                                                          | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ShenandoahIsNMethodAliveClosure::do_nmethod`                                                                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ShenandoahMonitoringSupport::update_counters`                                                                  | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                      | Location    |
| -----: | ----: | ------------: | --------: | --------------------------- | ----------- |
| +13.8% |  +101 | 94.1% → 94.4% | 732 → 833 | `Parker::park`              | `<unknown>` |
|    new |    +2 |   0.0% → 0.2% |     0 → 2 | `PlatformEvent::park`       | `<unknown>` |
|    new |    +1 |   0.0% → 0.1% |     0 → 1 | `PlatformEvent::park_nanos` | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -----: | --------: | --------------------- | ---------------------------------------------------------- |
| +33.6% |  +103 | 100.0% | 307 → 410 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
| +33.1% |   +55 | 100.0% | 166 → 221 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `grow` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller   | Location              |
| ------: | ----: | ------------: | ------: | -------- | --------------------- |
| +147.8% |   +34 | 88.5% → 98.3% | 23 → 57 | `grow`   | `java.util.ArrayList` |
| removed |    -3 |  11.5% → 0.0% |   3 → 0 | `add`    | `java.util.ArrayList` |
|     new |    +1 |   0.0% → 1.7% |   0 → 1 | `addAll` | `java.util.ArrayList` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| +12.1% |   +31 | 100.0% | 256 → 287 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__psynch_mutexwait` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                              | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +230.0% |   +23 | 100.0% | 10 → 33 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| +250.0% |   +15 | 85.7% → 84.0% |  6 → 21 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
| +200.0% |    +2 | 14.3% → 12.0% |   1 → 3 | `WorkerThread::run`              | `<unknown>` |
|     new |    +1 |   0.0% → 4.0% |   0 → 1 | `WorkerThreads::run_task`        | `<unknown>` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
|  +5.9% |   +17 | 100.0% | 286 → 303 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |      % | Samples | Caller      | Location                            |
| ------: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| +700.0% |   +14 | 100.0% |  2 → 16 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % | Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
|  +6.4% |    +5 | 100.0% | 78 → 83 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                             | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------ | ----------- |
| +71.4% |    +5 | 100.0% |  7 → 12 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                     | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------ | ----------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `PhaseChaitin::Register_Allocate`          | `<unknown>` |

##### `merge` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller           | Location                                    |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------------------- |
| +42.9% |    +3 | 100.0% |  7 → 10 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `inflate_fast` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `swtch_pri` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                       | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------- | ----------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `CompileBroker::make_thread` | `<unknown>` |

##### `putVal` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller          | Location            |
| -----: | ----: | ------------: | ------: | --------------- | ------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `putMapEntries` | `java.util.HashMap` |

##### `mach_absolute_time` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                | Location    |
| -----: | ----: | -----------: | ------: | --------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `os::elapsed_counter` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `gettimeofday`        | `<unknown>` |

##### `forEach` (`java.util.HashMap`)

|  Change | Delta |      % | Samples | Caller  | Location                                    |
| ------: | ----: | -----: | ------: | ------- | ------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller            | Location                                               |
| -----: | ----: | ------------: | ------: | ----------------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller   | Location                                                  |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller         | Location                                    |
| -----: | ----: | ------------: | ------: | -------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `write` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller   | Location                            |
| ------: | ----: | -----: | ------: | -------- | ----------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `write0` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `SymbolTable::lookup_shared` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `SymbolTable::lookup_only` | `<unknown>` |

##### `close` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location                 |
| -----: | ----: | ------------: | ------: | -------- | ------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `close0` | `java.io.FileDescriptor` |

##### `JavaThread::threadObj` (`<unknown>`)

| Change | Delta |             % | Samples | Caller        | Location    |
| -----: | ----: | ------------: | ------: | ------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Unsafe_Park` | `<unknown>` |

##### `SymbolTable::lookup_only` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                         | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                           | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ | ----------- |
| removed |    -4 |  57.1% → 0.0% |   4 → 0 | `JVM_IHashCode`                                  | `<unknown>` |
|  +33.3% |    +1 | 42.9% → 50.0% |   3 → 4 | `Unsafe_Park`                                    | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `JVM_FindLoadedClass`                            | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `Unsafe_AllocateInstance`                        | `<unknown>` |

##### `resolve_static_call` (`<unknown>`)

| Change | Delta |             % | Samples | Caller     | Location           |
| -----: | ----: | ------------: | ------: | ---------- | ------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `hashCode` | `java.lang.String` |

##### `AccessInternal::PostRuntimeDispatch<ShenandoahBarrierSet::AccessBarrier<548964ull, ShenandoahBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `JavaThread::is_interrupted` | `<unknown>` |

##### `resource_allocate_bytes` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `StackMapFrame::frame_in_exception_handler` | `<unknown>` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `BlockListBuilder::BlockListBuilder`        | `<unknown>` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `ciMethodData::data_from`                   | `<unknown>` |

##### `ClassLoaderData::oops_do` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                     | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `__mmap` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                   | Location    |
| -----: | ----: | -----------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `os::pd_uncommit_memory` | `<unknown>` |

##### `read` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller      | Location    |
| ------: | ----: | -----: | ------: | ----------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `readBytes` | `<unknown>` |

##### `bsearch` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `encoding_for_logical_immediate` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                          | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `MemAllocator::allocate`        | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `MethodData::allocate`          | `<unknown>` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `LinearScan::resolve_data_flow` | `<unknown>` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseCCP::transform`           | `<unknown>` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `Method::allocate`              | `<unknown>` |

##### `accept` (`java.util.stream.IntPipeline$1$1`)

| Change | Delta |             % | Samples | Caller             | Location                                       |
| -----: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `forEachRemaining` | `java.util.stream.Streams$RangeIntSpliterator` |

##### `accept` (`java.util.stream.Nodes$FixedNodeBuilder`)

|  Change | Delta |              % | Samples | Caller   | Location                              |
| ------: | ----: | -------------: | ------: | -------- | ------------------------------------- |
| +100.0% |    +1 | 100.0% → 66.7% |   1 → 2 | `accept` | `java.util.stream.IntPipeline$1$1`    |
|     new |    +1 |   0.0% → 33.3% |   0 → 1 | `accept` | `java.util.stream.DoublePipeline$1$1` |

##### `push` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |      % | Samples | Caller | Location                            |
| ------: | ----: | -----: | ------: | ------ | ----------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `fork` | `java.util.concurrent.ForkJoinTask` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % | Samples | Caller     | Location                            |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `helpJoin` | `java.util.concurrent.ForkJoinPool` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `toArray` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `java.util.ArrayList` |

##### `park` (`jdk.internal.misc.Unsafe`)

| Change | Delta |             % | Samples | Caller | Location                                 |
| -----: | ----: | ------------: | ------: | ------ | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `park` | `java.util.concurrent.locks.LockSupport` |

##### `next` (`java.util.Random`)

| Change | Delta |             % | Samples | Caller       | Location           |
| -----: | ----: | ------------: | ------: | ------------ | ------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `nextDouble` | `java.util.Random` |

##### `evaluate` (`java.util.stream.AbstractPipeline`)

| Change | Delta |             % | Samples | Caller                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `evaluateToArrayNode` | `java.util.stream.AbstractPipeline` |

##### `evaluateToArrayNode` (`java.util.stream.AbstractPipeline`)

| Change | Delta |             % | Samples | Caller    | Location                             |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `toArray` | `java.util.stream.ReferencePipeline` |

##### `putBuffer` (`java.nio.ByteBuffer`)

| Change | Delta |             % | Samples | Caller | Location              |
| -----: | ----: | ------------: | ------: | ------ | --------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `put`  | `java.nio.ByteBuffer` |

##### `signalWaiters` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % | Samples | Caller    | Location                            |
| -----: | ----: | ------------: | ------: | --------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `setDone` | `java.util.concurrent.ForkJoinTask` |

##### `<init>` (`java.util.stream.AbstractPipeline`)

| Change | Delta |      % | Samples | Caller   | Location                             |
| -----: | ----: | -----: | ------: | -------- | ------------------------------------ |
| +50.0% |    +1 | 100.0% |   2 → 3 | `<init>` | `java.util.stream.ReferencePipeline` |

##### `addConstantMemberReference` (`jdk.internal.org.objectweb.asm.SymbolTable`)

| Change | Delta |             % | Samples | Caller                 | Location                                     |
| -----: | ----: | ------------: | ------: | ---------------------- | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `addConstantMethodref` | `jdk.internal.org.objectweb.asm.SymbolTable` |

##### `allocateInstance` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |      % | Samples | Caller             | Location                                     |
| ------: | ----: | -----: | ------: | ------------------ | -------------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `vtable stub` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller    | Location                                               |
| ------: | ----: | -----: | ------: | --------- | ------------------------------------------------------ |
| +100.0% |    +1 | 100.0% |   1 → 2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `PhaseLive::compute` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                           | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LinearScan::allocate_registers` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `IntervalWalker::walk_to`        | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Compile::Code_Gen` | `<unknown>` |

##### `Node::replace_edge` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `PhaseIterGVN::subsume_node` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `RegionNode::Ideal` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                       | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseIFG::effective_degree` | `<unknown>` |

##### `GraphBuilder::handle_exception` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::append_with_bci` | `<unknown>` |

##### `Scheduling::DoScheduling` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseOutput::Output` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `ValueMap::kill_all` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `TypeOopPtr::TypeOopPtr` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `TypeAryPtr::TypeAryPtr` | `<unknown>` |

##### `LinearScanWalker::combine_spilled_intervals` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `Node::add_prec` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Scheduling::anti_do_def` | `<unknown>` |

##### `MachSpillCopyNode::oper_input_base` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `ShenandoahMark::count_liveness` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                                     | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| +100.0% |    +2 | 66.7% → 100.0% |   2 → 4 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>`                         | `<unknown>` |

##### `ShenandoahHeap::evacuate_object` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                        | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

| Change | Delta |             % |  Samples | Caller                | Location                                                   |
| -----: | ----: | ------------: | -------: | --------------------- | ---------------------------------------------------------- |
| -87.9% |   -94 | 75.9% → 50.0% | 107 → 13 | `merge`               | `java.util.HashMap`                                        |
| -75.9% |   -22 | 20.6% → 26.9% |   29 → 7 | `grow`                | `java.util.ArrayList`                                      |
| -40.0% |    -2 |  3.5% → 11.5% |    5 → 3 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    new |    +2 |   0.0% → 7.7% |    0 → 2 | `copyOf`              | `java.util.Arrays`                                         |
|    new |    +1 |   0.0% → 3.8% |    0 → 1 | `<init>`              | `java.util.ArrayList`                                      |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % |  Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | -------: | --------------------------------------- | ----------- |
| -63.2% |   -96 | 92.1% → 84.8% | 152 → 56 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| -23.1% |    -3 |  7.9% → 15.2% |  13 → 10 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `add` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller | Location              |
| -----: | ----: | ------------: | ------: | ------ | --------------------- |
| -73.1% |   -49 | 95.7% → 85.7% | 67 → 18 | `add`  | `java.util.ArrayList` |

##### `__semwait_signal` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                      | Location    |
| ------: | ----: | -------------: | ------: | --------------------------- | ----------- |
|  -58.6% |   -41 | 97.2% → 100.0% | 70 → 29 | `os::naked_short_sleep`     | `<unknown>` |
| removed |    -2 |    2.8% → 0.0% |   2 → 0 | `os::naked_short_nanosleep` | `<unknown>` |

##### `__psynch_cvsignal` (`<unknown>`)

| Change | Delta |      % | Samples | Caller          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| -78.0% |   -32 | 100.0% |  41 → 9 | `Unsafe_Unpark` | `<unknown>` |

##### `computeIfAbsent` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
| -12.6% |   -11 | 100.0% | 87 → 76 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `elementData` (`java.util.ArrayList`)

| Change | Delta |      % |   Samples | Caller | Location              |
| -----: | ----: | -----: | --------: | ------ | --------------------- |
|  -6.9% |   -10 | 100.0% | 144 → 134 | `get`  | `java.util.ArrayList` |

##### `__bzero` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -76.9% |   -10 | 100.0% |  13 → 3 | `MemAllocator::allocate` | `<unknown>` |

##### `doubleValue` (`java.lang.Double`)

| Change | Delta |             % | Samples | Caller       | Location                                                   |
| -----: | ----: | ------------: | ------: | ------------ | ---------------------------------------------------------- |
| -31.3% |    -5 | 37.2% → 33.3% | 16 → 11 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -18.5% |    -5 | 62.8% → 66.7% | 27 → 22 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

##### `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                      | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| -61.5% |    -8 | 100.0% |  13 → 5 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |

##### `void ShenandoahMark::mark_through_ref<narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
|  -55.6% |    -5 | 47.4% → 33.3% |   9 → 4 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                   | `<unknown>` |
|  -44.4% |    -4 | 47.4% → 41.7% |   9 → 5 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |
| +200.0% |    +2 |  5.3% → 25.0% |   1 → 3 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>`                         | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
| -75.0% |    -3 | 40.0% → 25.0% |   4 → 1 | `grow`   | `java.util.ArrayList` |
| -66.7% |    -2 | 30.0% → 25.0% |   3 → 1 | `merge`  | `java.util.HashMap`   |
| -33.3% |    -1 | 30.0% → 50.0% |   3 → 2 | `copyOf` | `java.util.Arrays`    |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| -50.0% |    -4 | 100.0% |   8 → 4 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `Unsafe_Park` (`<unknown>`)

| Change | Delta |      % | Samples | Caller | Location                   |
| -----: | ----: | -----: | ------: | ------ | -------------------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `park` | `jdk.internal.misc.Unsafe` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `hash` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller            | Location            |
| -----: | ----: | -----: | ------: | ----------------- | ------------------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `computeIfAbsent` | `java.util.HashMap` |

##### `newNode` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller            | Location            |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `computeIfAbsent` | `java.util.HashMap` |

##### `getAndBitwiseOrInt` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % | Samples | Caller                  | Location                            |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `getAndBitwiseOrStatus` | `java.util.concurrent.ForkJoinTask` |

##### `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>`                         | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |             % | Samples | Caller  | Location                                            |
| ------: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |             % | Samples | Caller           | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller           | Location                                                  |
| -----: | ----: | -----: | ------: | ---------------- | --------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `ObjAllocator::initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `MemAllocator::allocate` | `<unknown>` |

##### `Klass::check_array_allocation_length` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location              |
| ------: | ----: | ------------: | ------: | -------- | --------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `addAll` | `java.util.ArrayList` |

##### `_pthread_cond_wait` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller         | Location    |
| ------: | ----: | ------------: | ------: | -------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Parker::park` | `<unknown>` |

##### `pthread_testcancel` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller         | Location    |
| ------: | ----: | ------------: | ------: | -------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Parker::park` | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -2 |  66.7% → 0.0% |   2 → 0 | `MemAllocator::allocate`          | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `CollectedHeap::array_allocate`   | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `CollectedHeap::fill_with_object` | `<unknown>` |

##### `clock_gettime` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller      | Location                            |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| -66.7% |    -2 | 75.0% → 33.3% |   3 → 1 | `InstanceKlass::find_method`       | `<unknown>` |
|    new |    +1 |  0.0% → 33.3% |   0 → 1 | `InstanceKlass::find_local_method` | `<unknown>` |

##### `VectorSet::VectorSet` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCCP::PhaseCCP` | `<unknown>` |

##### `_xzm_xzone_free_freelist` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ChunkPool::clean` | `<unknown>` |

##### `LinkResolver::check_method_loader_constraints` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinkResolver::resolve_method` | `<unknown>` |

##### `Goto::Goto` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `ClassFileParser::parse_constant_pool_entries` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_constant_pool` | `<unknown>` |

##### `AccessInternal::PostRuntimeDispatch<ShenandoahBarrierSet::AccessBarrier<2383974ull, ShenandoahBarrierSet>, (AccessInternal::BarrierType)3, 2383974ull>::oop_access_barrier` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ConstantPool::resolve_string_constants_impl` | `<unknown>` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|  Change | Delta |             % | Samples | Caller   | Location                            |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `putMapEntries` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller   | Location            |
| ------: | ----: | ------------: | ------: | -------- | ------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `<init>` | `java.util.HashMap` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |             % | Samples | Caller | Location                            |
| ------: | ----: | ------------: | ------: | ------ | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `<init>` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller           | Location                                    |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `get` (`java.lang.ref.Reference`)

|  Change | Delta |             % | Samples | Caller   | Location                               |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `equals` | `jdk.internal.util.StrongReferenceKey` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH`)

|  Change | Delta |             % | Samples | Caller               | Location                           |
| ------: | ----: | ------------: | ------: | -------------------- | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `index` (`java.lang.invoke.VarHandleByteArrayAsShorts$ArrayHandle`)

|  Change | Delta |             % | Samples | Caller | Location                                                  |
| ------: | ----: | ------------: | ------: | ------ | --------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get`  | `java.lang.invoke.VarHandleByteArrayAsShorts$ArrayHandle` |

##### `hashCode` (`java.lang.Object`)

|  Change | Delta |             % | Samples | Caller | Location            |
| ------: | ----: | ------------: | ------: | ------ | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `hash` | `java.util.HashMap` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % | Samples | Caller      | Location                            |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `indexFor` (`java.util.WeakHashMap`)

|  Change | Delta |             % | Samples | Caller      | Location    |
| ------: | ----: | ------------: | ------: | ----------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `[unknown]` | `<unknown>` |

##### `decode` (`sun.net.www.ParseUtil`)

|  Change | Delta |             % | Samples | Caller       | Location                    |
| ------: | ----: | ------------: | ------: | ------------ | --------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `parseSpecs` | `java.net.JarURLConnection` |

##### `itable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                           |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `PhaseLive::add_liveout` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `PhaseLive::compute` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `PhaseChaitin::bias_color` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Select` | `<unknown>` |

##### `PhaseChaitin::Select` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `MacroAssembler::decode_klass_not_null` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MacroAssembler::load_klass` | `<unknown>` |

##### `MachProjNode::bottom_type` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Node::needs_anti_dependence_check` | `<unknown>` |

##### `ShenandoahLoadReferenceBarrierNode::Opcode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |

##### `PhaseIterGVN::add_users_to_worklist` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller            | Location    |
| ------: | ----: | ------------: | ------: | ----------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Node::set_req_X` | `<unknown>` |

##### `PhaseIdealLoop::compute_lca_of_uses` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `PhaseIdealLoop::get_loop` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `IdealLoopTree::is_loop_exit` | `<unknown>` |

##### `Node_Array::insert` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::insert_proj` | `<unknown>` |

##### `TypeInterfaces::intersection_with` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `TypeInstKlassPtr::is_java_subtype_of_helper` | `<unknown>` |

##### `ValueStack::ValueStack` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::handle_exception` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks_post` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `Scheduling::ComputeRegisterAntidependencies` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Scheduling::DoScheduling` | `<unknown>` |

##### `Node::add_req` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MergeMemNode::iteration_setup` | `<unknown>` |

##### `Node_Array::remove` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Scheduling::AddNodeToBundle` | `<unknown>` |

##### `branchNode::is_block_proj` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::split_USE` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `ShenandoahMarkBitMap::get_next_marked_addr` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                      | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| -33.3% |    -1 | 60.0% → 66.7% |   3 → 2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |
| -50.0% |    -1 | 40.0% → 33.3% |   2 → 1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`               | `<unknown>` |

##### `ShenandoahReentrantLock::lock` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ShenandoahIsUnloadingBehaviour::has_dead_oop` | `<unknown>` |

##### `ShenandoahIsUnloadingBehaviour::has_dead_oop` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `IsUnloadingBehaviour::is_unloading` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `ShenandoahEvacuationTask::do_work` | `<unknown>` |

##### `ShenandoahNMethod::detect_reloc_oops` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ShenandoahNMethod::for_nmethod` | `<unknown>` |

##### `ShenandoahIsNMethodAliveClosure::do_nmethod` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ShenandoahConcurrentNMethodIterator::nmethods_do` | `<unknown>` |

##### `ShenandoahMonitoringSupport::update_counters` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `WatcherThread::run` | `<unknown>` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |     Samples | Function                              | Location                                                   |
| ------: | ----: | ------------: | ----------: | ------------------------------------- | ---------------------------------------------------------- |
|  +19.6% |  +128 | 21.6% → 25.3% |   654 → 782 | `findNearestCentroid`                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +23.8% |  +116 | 16.1% → 19.5% |   487 → 603 | `awaitWork`                           | `java.util.concurrent.ForkJoinPool`                        |
|  +13.4% |  +104 | 25.7% → 28.6% |   778 → 882 | `__psynch_cvwait`                     | `<unknown>`                                                |
|  +13.7% |  +103 | 24.8% → 27.6% |   750 → 853 | `park`                                | `jdk.internal.misc.Unsafe`                                 |
|  +31.5% |  +102 | 10.7% → 13.8% |   324 → 426 | `distance`                            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +13.8% |  +102 | 24.4% → 27.2% |   739 → 841 | `Parker::park`                        | `<unknown>`                                                |
|  +13.3% |  +100 | 24.8% → 27.5% |   750 → 850 | `Unsafe_Park`                         | `<unknown>`                                                |
|  +86.8% |   +79 |   3.0% → 5.5% |    91 → 170 | `JavaThread::thread_main_inner`       | `<unknown>`                                                |
|  +86.7% |   +78 |   3.0% → 5.4% |    90 → 168 | `CompileBroker::compiler_thread_loop` | `<unknown>`                                                |
|   +6.9% |   +68 | 32.7% → 34.2% | 989 → 1,057 | `computeDirectly`                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +159.5% |   +67 |   1.4% → 3.5% |    42 → 109 | `launchHarnessClass`                  | `org.renaissance.core.Launcher`                            |
| +159.5% |   +67 |   1.4% → 3.5% |    42 → 109 | `main`                                | `org.renaissance.core.Launcher`                            |
| +158.5% |   +65 |   1.4% → 3.4% |    41 → 106 | `loadAndInvokeHarnessClass`           | `org.renaissance.core.Launcher`                            |
|  +11.3% |   +62 | 18.1% → 19.7% |   547 → 609 | `vectorSum`                           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|   +8.8% |   +62 | 23.3% → 24.8% |   704 → 766 | `park`                                | `java.util.concurrent.locks.LockSupport`                   |
|  +11.1% |   +61 | 18.1% → 19.7% |   548 → 609 | `computeDirectly`                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +17.1% |   +58 | 11.2% → 12.9% |   339 → 397 | `computeDirectly`                     | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| +142.5% |   +57 |   1.3% → 3.1% |     40 → 97 | `invokeExact_MT`                      | `java.lang.invoke.Invokers$Holder`                         |
| +158.3% |   +57 |   1.2% → 3.0% |     36 → 93 | `main`                                | `org.renaissance.harness.RenaissanceSuite`                 |
| +158.3% |   +57 |   1.2% → 3.0% |     36 → 93 | `invokeStatic`                        | `java.lang.invoke.LambdaForm$DMH.0x000000d801004800`       |

##### Ours

|  Change | Delta |             % |     Samples | Function                    | Location                                                               |
| ------: | ----: | ------------: | ----------: | --------------------------- | ---------------------------------------------------------------------- |
|  +19.6% |  +128 | 21.6% → 25.3% |   654 → 782 | `findNearestCentroid`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  +31.5% |  +102 | 10.7% → 13.8% |   324 → 426 | `distance`                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|   +6.9% |   +68 | 32.7% → 34.2% | 989 → 1,057 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| +159.5% |   +67 |   1.4% → 3.5% |    42 → 109 | `launchHarnessClass`        | `org.renaissance.core.Launcher`                                        |
| +159.5% |   +67 |   1.4% → 3.5% |    42 → 109 | `main`                      | `org.renaissance.core.Launcher`                                        |
| +158.5% |   +65 |   1.4% → 3.4% |    41 → 106 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`                                        |
|  +11.3% |   +62 | 18.1% → 19.7% |   547 → 609 | `vectorSum`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  +11.1% |   +61 | 18.1% → 19.7% |   548 → 609 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  +17.1% |   +58 | 11.2% → 12.9% |   339 → 397 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| +158.3% |   +57 |   1.2% → 3.0% |     36 → 93 | `main`                      | `org.renaissance.harness.RenaissanceSuite`                             |
|  +16.5% |   +56 | 11.2% → 12.8% |   339 → 395 | `computeClusterAverages`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  +16.2% |   +54 | 11.0% → 12.6% |   334 → 388 | `average`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| +152.9% |   +52 |   1.1% → 2.8% |     34 → 86 | `main`                      | `org.renaissance.harness.RenaissanceSuite$`                            |
| +138.1% |   +29 |   0.7% → 1.6% |     21 → 50 | `runBenchmarks`             | `org.renaissance.harness.RenaissanceSuite$`                            |
| +135.0% |   +27 |   0.7% → 1.5% |     20 → 47 | `runBenchmarks$$anonfun$1`  | `org.renaissance.harness.RenaissanceSuite$`                            |
| +135.0% |   +27 |   0.7% → 1.5% |     20 → 47 | `applyVoid`                 | `org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000d80111ebb8` |
| +218.2% |   +24 |   0.4% → 1.1% |     11 → 35 | `setUpBeforeAll`            | `org.renaissance.jdk.concurrent.FjKmeans`                              |
| +143.8% |   +23 |   0.5% → 1.3% |     16 → 39 | `executeBenchmark`          | `org.renaissance.harness.ExecutionDriver`                              |
|   +6.4% |   +22 | 11.4% → 11.9% |   346 → 368 | `lambda$run$0`              | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|   +6.4% |   +22 | 11.4% → 11.9% |   346 → 368 | `call`                      | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8` |

##### Native

|  Change | Delta |             % |   Samples | Function                                      | Location    |
| ------: | ----: | ------------: | --------: | --------------------------------------------- | ----------- |
|  +13.4% |  +104 | 25.7% → 28.6% | 778 → 882 | `__psynch_cvwait`                             | `<unknown>` |
|  +13.8% |  +102 | 24.4% → 27.2% | 739 → 841 | `Parker::park`                                | `<unknown>` |
|  +13.3% |  +100 | 24.8% → 27.5% | 750 → 850 | `Unsafe_Park`                                 | `<unknown>` |
|  +86.8% |   +79 |   3.0% → 5.5% |  91 → 170 | `JavaThread::thread_main_inner`               | `<unknown>` |
| +230.0% |   +23 |   0.3% → 1.1% |   10 → 33 | `__psynch_mutexwait`                          | `<unknown>` |
| +230.0% |   +23 |   0.3% → 1.1% |   10 → 33 | `_pthread_mutex_firstfit_lock_slow`           | `<unknown>` |
| +250.0% |   +20 |   0.3% → 0.9% |    8 → 28 | `KlassFactory::create_from_stream`            | `<unknown>` |
| +333.3% |   +20 |   0.2% → 0.8% |    6 → 26 | `SystemDictionary::resolve_class_from_stream` | `<unknown>` |
| +333.3% |   +20 |   0.2% → 0.8% |    6 → 26 | `jvm_define_class_common`                     | `<unknown>` |
| +333.3% |   +20 |   0.2% → 0.8% |    6 → 26 | `JVM_DefineClassWithSource`                   | `<unknown>` |
| +333.3% |   +20 |   0.2% → 0.8% |    6 → 26 | `Java_java_lang_ClassLoader_defineClass1`     | `<unknown>` |
| +500.0% |   +20 |   0.1% → 0.8% |    4 → 24 | `ClassFileParser::ClassFileParser`            | `<unknown>` |
| +105.3% |   +20 |   0.6% → 1.3% |   19 → 39 | `Monitor::wait`                               | `<unknown>` |
| +257.1% |   +18 |   0.2% → 0.8% |    7 → 25 | `semaphore_wait_trap`                         | `<unknown>` |
| +800.0% |   +16 |   0.1% → 0.6% |    2 → 18 | `ClassFileParser::parse_stream`               | `<unknown>` |
| +250.0% |   +15 |   0.2% → 0.7% |    6 → 21 | `GenericWaitBarrier::Cell::wait`              | `<unknown>` |
| +250.0% |   +15 |   0.2% → 0.7% |    6 → 21 | `GenericWaitBarrier::wait`                    | `<unknown>` |
| +250.0% |   +15 |   0.2% → 0.7% |    6 → 21 | `SafepointSynchronize::block`                 | `<unknown>` |
| +200.0% |   +14 |   0.2% → 0.7% |    7 → 21 | `SafepointMechanism::process`                 | `<unknown>` |
|  +75.0% |   +12 |   0.5% → 0.9% |   16 → 28 | `Compiler::compile_method`                    | `<unknown>` |

##### Standard library

|  Change | Delta |             % |   Samples | Function            | Location                                             |
| ------: | ----: | ------------: | --------: | ------------------- | ---------------------------------------------------- |
|  +23.8% |  +116 | 16.1% → 19.5% | 487 → 603 | `awaitWork`         | `java.util.concurrent.ForkJoinPool`                  |
|  +13.7% |  +103 | 24.8% → 27.6% | 750 → 853 | `park`              | `jdk.internal.misc.Unsafe`                           |
|   +8.8% |   +62 | 23.3% → 24.8% | 704 → 766 | `park`              | `java.util.concurrent.locks.LockSupport`             |
| +142.5% |   +57 |   1.3% → 3.1% |   40 → 97 | `invokeExact_MT`    | `java.lang.invoke.Invokers$Holder`                   |
| +158.3% |   +57 |   1.2% → 3.0% |   36 → 93 | `invokeStatic`      | `java.lang.invoke.LambdaForm$DMH.0x000000d801004800` |
| +158.3% |   +57 |   1.2% → 3.0% |   36 → 93 | `invokeImpl`        | `jdk.internal.reflect.DirectMethodHandleAccessor`    |
| +158.3% |   +57 |   1.2% → 3.0% |   36 → 93 | `invoke`            | `jdk.internal.reflect.DirectMethodHandleAccessor`    |
| +158.3% |   +57 |   1.2% → 3.0% |   36 → 93 | `invoke`            | `java.lang.reflect.Method`                           |
| +151.4% |   +56 |   1.2% → 3.0% |   37 → 93 | `invoke`            | `java.lang.invoke.LambdaForm$MH`                     |
|   +8.5% |   +49 | 19.1% → 20.3% | 578 → 627 | `invoke`            | `java.util.concurrent.ForkJoinTask`                  |
|  +89.1% |   +41 |   1.5% → 2.8% |   46 → 87 | `parkUntil`         | `java.util.concurrent.locks.LockSupport`             |
| +269.2% |   +35 |   0.4% → 1.6% |   13 → 48 | `doPrivileged`      | `java.security.AccessController`                     |
| +261.5% |   +34 |   0.4% → 1.5% |   13 → 47 | `executePrivileged` | `java.security.AccessController`                     |
| +220.0% |   +33 |   0.5% → 1.6% |   15 → 48 | `loadClass`         | `java.lang.ClassLoader`                              |
| +250.0% |   +30 |   0.4% → 1.4% |   12 → 42 | `findClass`         | `java.net.URLClassLoader`                            |
| +145.0% |   +29 |   0.7% → 1.6% |   20 → 49 | `foreach`           | `scala.collection.immutable.List`                    |
| +290.0% |   +29 |   0.3% → 1.3% |   10 → 39 | `defineClass`       | `java.net.URLClassLoader`                            |
| +241.7% |   +29 |   0.4% → 1.3% |   12 → 41 | `run`               | `java.net.URLClassLoader$1`                          |
| +135.0% |   +27 |   0.7% → 1.5% |   20 → 47 | `apply`             | `scala.runtime.function.JProcedure1`                 |
| +227.3% |   +25 |   0.4% → 1.2% |   11 → 36 | `copyInto`          | `java.util.stream.AbstractPipeline`                  |

##### JIT

|  Change | Delta |            % | Samples | Function      | Location    |
| ------: | ----: | -----------: | ------: | ------------- | ----------- |
| +100.0% |    +1 | <0.1% → 0.1% |   1 → 2 | `vtable stub` | `<unknown>` |

##### Compiler

|  Change | Delta |            % |  Samples | Function                                       | Location    |
| ------: | ----: | -----------: | -------: | ---------------------------------------------- | ----------- |
|  +86.7% |   +78 |  3.0% → 5.4% | 90 → 168 | `CompileBroker::compiler_thread_loop`          | `<unknown>` |
|  +74.6% |   +53 |  2.3% → 4.0% | 71 → 124 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
|  +70.4% |   +38 |  1.8% → 3.0% |  54 → 92 | `Compile::Compile`                             | `<unknown>` |
|  +67.3% |   +37 |  1.8% → 3.0% |  55 → 92 | `C2Compiler::compile_method`                   | `<unknown>` |
|  +80.0% |   +24 |  1.0% → 1.7% |  30 → 54 | `Compile::Code_Gen`                            | `<unknown>` |
|  +94.7% |   +18 |  0.6% → 1.2% |  19 → 37 | `CompileQueue::get`                            | `<unknown>` |
|  +93.8% |   +15 |  0.5% → 1.0% |  16 → 31 | `PhaseChaitin::Register_Allocate`              | `<unknown>` |
|  +80.0% |   +12 |  0.5% → 0.9% |  15 → 27 | `Compilation::compile_java_method`             | `<unknown>` |
|  +75.0% |   +12 |  0.5% → 0.9% |  16 → 28 | `Compilation::compile_method`                  | `<unknown>` |
|  +75.0% |   +12 |  0.5% → 0.9% |  16 → 28 | `Compilation::Compilation`                     | `<unknown>` |
|  +66.7% |   +10 |  0.5% → 0.8% |  15 → 25 | `Compile::Optimize`                            | `<unknown>` |
| +400.0% |    +8 |  0.1% → 0.3% |   2 → 10 | `PhaseOutput::Output`                          | `<unknown>` |
| +266.7% |    +8 |  0.1% → 0.4% |   3 → 11 | `Compilation::emit_lir`                        | `<unknown>` |
| +600.0% |    +6 | <0.1% → 0.2% |    1 → 7 | `PhaseIterGVN::transform_old`                  | `<unknown>` |
| +600.0% |    +6 | <0.1% → 0.2% |    1 → 7 | `PhaseIterGVN::optimize`                       | `<unknown>` |
| +166.7% |    +5 |  0.1% → 0.3% |    3 → 8 | `Matcher::match`                               | `<unknown>` |
| +250.0% |    +5 |  0.1% → 0.2% |    2 → 7 | `LinearScan::do_linear_scan`                   | `<unknown>` |
|     new |    +5 |  0.0% → 0.2% |    0 → 5 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |
| +400.0% |    +4 | <0.1% → 0.2% |    1 → 5 | `LIR_Assembler::emit_lir_list`                 | `<unknown>` |
| +133.3% |    +4 |  0.1% → 0.2% |    3 → 7 | `PhaseChaitin::build_ifg_physical`             | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                           | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------ | ----------- |
| +200.0% |    +2 | <0.1% → 0.1% |   1 → 3 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>` | `<unknown>` |
|  +33.3% |    +1 |         0.1% |   3 → 4 | `ShenandoahMark::count_liveness`                                   | `<unknown>` |
|  +33.3% |    +1 |         0.1% |   3 → 4 | `ShenandoahCompiledICProtectionBehaviour::lock`                    | `<unknown>` |
| +100.0% |    +1 | <0.1% → 0.1% |   1 → 2 | `ShenandoahHeap::evacuate_object`                                  | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ShenandoahCodeRoots::unlink`                                      | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ShenandoahUnload::unload`                                         | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ShenandoahConcurrentGC::entry_class_unloading`                    | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ShenandoahHeapRegion::make_uncommitted`                           | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ShenandoahHeap::op_uncommit`                                      | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ShenandoahHeap::entry_uncommit`                                   | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |       Samples | Function                                | Location                                                               |
| -----: | ----: | ------------: | ------------: | --------------------------------------- | ---------------------------------------------------------------------- |
| -66.1% |  -213 |  10.6% → 3.5% |     322 → 109 | `merge`                                 | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -66.4% |  -213 |  10.6% → 3.5% |     321 → 108 | `combineResults`                        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -67.7% |  -212 |  10.3% → 3.3% |     313 → 101 | `lambda$merge$7`                        | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -67.7% |  -212 |  10.3% → 3.3% |     313 → 101 | `accept`                                | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628` |
| -67.6% |  -211 |  10.3% → 3.3% |     312 → 101 | `merge`                                 | `java.util.HashMap`                                                    |
| -66.9% |  -210 |  10.4% → 3.4% |     314 → 104 | `forEach`                               | `java.util.HashMap`                                                    |
|  -5.8% |  -127 | 72.9% → 67.3% | 2,205 → 2,078 | `topLevelExec`                          | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
|  -5.7% |  -125 | 72.8% → 67.3% | 2,203 → 2,078 | `doExec`                                | `java.util.concurrent.ForkJoinTask`                                    |
|  -5.5% |  -121 | 73.3% → 68.0% | 2,219 → 2,098 | `scan`                                  | `java.util.concurrent.ForkJoinPool`                                    |
|  -5.4% |  -118 | 72.4% → 67.1% | 2,190 → 2,072 | `exec`                                  | `java.util.concurrent.RecursiveTask`                                   |
|  -5.3% |  -116 | 72.3% → 67.1% | 2,188 → 2,072 | `compute`                               | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| -81.6% |  -115 |   4.7% → 0.8% |      141 → 26 | `zero_blocks`                           | `<unknown>`                                                            |
| -62.9% |  -112 |   5.9% → 2.1% |      178 → 66 | `lambda$merge$6`                        | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -66.0% |  -107 |   5.4% → 1.8% |      162 → 55 | `copyOf`                                | `java.util.Arrays`                                                     |
| -56.4% |  -106 |   6.2% → 2.7% |      188 → 82 | `apply`                                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`                    |
| -22.0% |  -106 | 15.9% → 12.2% |     482 → 376 | `helpJoin`                              | `java.util.concurrent.ForkJoinPool`                                    |
| -68.4% |  -104 |   5.0% → 1.6% |      152 → 48 | `toArray`                               | `java.util.ArrayList`                                                  |
| -63.0% |  -102 |   5.4% → 1.9% |      162 → 60 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`                                                            |
| -60.0% |   -99 |   5.5% → 2.1% |      165 → 66 | `forward_copy_longs`                    | `<unknown>`                                                            |
| -17.7% |   -59 |  11.0% → 8.9% |     334 → 275 | `collectClusters`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |

##### Ours

|  Change | Delta |             % |       Samples | Function                          | Location                                                               |
| ------: | ----: | ------------: | ------------: | --------------------------------- | ---------------------------------------------------------------------- |
|  -66.1% |  -213 |  10.6% → 3.5% |     322 → 109 | `merge`                           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  -66.4% |  -213 |  10.6% → 3.5% |     321 → 108 | `combineResults`                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  -67.7% |  -212 |  10.3% → 3.3% |     313 → 101 | `lambda$merge$7`                  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  -67.7% |  -212 |  10.3% → 3.3% |     313 → 101 | `accept`                          | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628` |
|   -5.3% |  -116 | 72.3% → 67.1% | 2,188 → 2,072 | `compute`                         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
|  -62.9% |  -112 |   5.9% → 2.1% |      178 → 66 | `lambda$merge$6`                  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  -56.4% |  -106 |   6.2% → 2.7% |      188 → 82 | `apply`                           | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`                    |
|  -17.7% |   -59 |  11.0% → 8.9% |     334 → 275 | `collectClusters`                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| removed |    -5 |   0.2% → 0.0% |         5 → 0 | `createSubtask`                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| removed |    -5 |   0.2% → 0.0% |         5 → 0 | `run`                             | `org.renaissance.jdk.concurrent.FjKmeans`                              |
| removed |    -4 |   0.1% → 0.0% |         4 → 0 | `createSubtask`                   | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `lambda$createScratchDirectory$1` | `org.renaissance.core.DirUtils`                                        |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `run`                             | `org.renaissance.core.DirUtils$$Lambda.0x000000f001003a68`             |
|  -20.0% |    -1 |   0.2% → 0.1% |         5 → 4 | `executeOperation`                | `org.renaissance.harness.ExecutionDriver`                              |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `$init$`                          | `scopt.platform$PlatformReadInstances`                                 |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `add`                             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `combineResults`                  | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `hasConfiguration`                | `org.renaissance.core.BenchmarkDescriptor`                             |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `getLogLevel`                     | `org.renaissance.core.Logging`                                         |

##### Native

| Change | Delta |           % |   Samples | Function                                | Location    |
| -----: | ----: | ----------: | --------: | --------------------------------------- | ----------- |
| -63.0% |  -102 | 5.4% → 1.9% |  162 → 60 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| -60.0% |   -99 | 5.5% → 2.1% |  165 → 66 | `forward_copy_longs`                    | `<unknown>` |
| -59.7% |   -43 | 2.4% → 0.9% |   72 → 29 | `__semwait_signal`                      | `<unknown>` |
| -58.6% |   -41 | 2.3% → 0.9% |   70 → 29 | `os::naked_short_sleep`                 | `<unknown>` |
| -57.1% |   -40 | 2.3% → 1.0% |   70 → 30 | `ConcurrentGCThread::run`               | `<unknown>` |
| -79.1% |   -34 | 1.4% → 0.3% |    43 → 9 | `Unsafe_Unpark`                         | `<unknown>` |
| -78.0% |   -32 | 1.4% → 0.3% |    41 → 9 | `__psynch_cvsignal`                     | `<unknown>` |
| -81.5% |   -22 | 0.9% → 0.2% |    27 → 5 | `WatcherThread::run`                    | `<unknown>` |
| -79.2% |   -19 | 0.8% → 0.2% |    24 → 5 | `WatcherThread::sleep`                  | `<unknown>` |
| -64.3% |   -18 | 0.9% → 0.3% |   28 → 10 | `Monitor::wait_without_safepoint_check` | `<unknown>` |
| -25.7% |   -18 | 2.3% → 1.7% |   70 → 52 | `WorkerThread::run`                     | `<unknown>` |
| -56.5% |   -13 | 0.8% → 0.3% |   23 → 10 | `MemAllocator::allocate`                | `<unknown>` |
| -59.1% |   -13 | 0.7% → 0.3% |    22 → 9 | `InstanceKlass::allocate_objArray`      | `<unknown>` |
| -57.1% |   -12 | 0.7% → 0.3% |    21 → 9 | `CollectedHeap::array_allocate`         | `<unknown>` |
| -57.1% |   -12 | 0.7% → 0.3% |    21 → 9 | `OptoRuntime::new_array_C`              | `<unknown>` |
| -57.1% |   -12 | 0.7% → 0.3% |    21 → 9 | `_new_array_Java`                       | `<unknown>` |
| -76.9% |   -10 | 0.4% → 0.1% |    13 → 3 | `__bzero`                               | `<unknown>` |
|  -1.9% |    -5 | 8.8% → 8.4% | 265 → 260 | `thread_native_entry`                   | `<unknown>` |
| -33.3% |    -5 | 0.5% → 0.3% |   15 → 10 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|  -1.5% |    -4 | 8.7% → 8.4% | 264 → 260 | `Thread::call_run`                      | `<unknown>` |

##### Standard library

| Change | Delta |             % |       Samples | Function           | Location                                      |
| -----: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------- |
| -67.6% |  -211 |  10.3% → 3.3% |     312 → 101 | `merge`            | `java.util.HashMap`                           |
| -66.9% |  -210 |  10.4% → 3.4% |     314 → 104 | `forEach`          | `java.util.HashMap`                           |
|  -5.8% |  -127 | 72.9% → 67.3% | 2,205 → 2,078 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  -5.7% |  -125 | 72.8% → 67.3% | 2,203 → 2,078 | `doExec`           | `java.util.concurrent.ForkJoinTask`           |
|  -5.5% |  -121 | 73.3% → 68.0% | 2,219 → 2,098 | `scan`             | `java.util.concurrent.ForkJoinPool`           |
|  -5.4% |  -118 | 72.4% → 67.1% | 2,190 → 2,072 | `exec`             | `java.util.concurrent.RecursiveTask`          |
| -66.0% |  -107 |   5.4% → 1.8% |      162 → 55 | `copyOf`           | `java.util.Arrays`                            |
| -22.0% |  -106 | 15.9% → 12.2% |     482 → 376 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| -68.4% |  -104 |   5.0% → 1.6% |      152 → 48 | `toArray`          | `java.util.ArrayList`                         |
| -62.9% |   -56 |   2.9% → 1.1% |       89 → 33 | `<init>`           | `java.util.ArrayList`                         |
| -62.9% |   -56 |   2.9% → 1.1% |       89 → 33 | `addAll`           | `java.util.ArrayList`                         |
| -29.5% |   -39 |   4.4% → 3.0% |      132 → 93 | `add`              | `java.util.ArrayList`                         |
|  -1.8% |   -37 | 68.1% → 65.6% | 2,061 → 2,024 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`           |
|  -1.8% |   -37 | 68.1% → 65.6% | 2,061 → 2,024 | `join`             | `java.util.concurrent.ForkJoinTask`           |
| -77.3% |   -34 |   1.5% → 0.3% |       44 → 10 | `unpark`           | `jdk.internal.misc.Unsafe`                    |
| -77.3% |   -34 |   1.5% → 0.3% |       44 → 10 | `unpark`           | `java.util.concurrent.locks.LockSupport`      |
|  -1.6% |   -32 | 64.4% → 62.1% | 1,950 → 1,918 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| -22.5% |   -23 |   3.4% → 2.6% |      102 → 79 | `computeIfAbsent`  | `java.util.HashMap`                           |
| -83.3% |   -20 |   0.8% → 0.1% |        24 → 4 | `signalWork`       | `java.util.concurrent.ForkJoinPool`           |
| -70.0% |   -14 |   0.7% → 0.2% |        20 → 6 | `setDone`          | `java.util.concurrent.ForkJoinTask`           |

##### JIT

|  Change | Delta |            % |  Samples | Function      | Location    |
| ------: | ----: | -----------: | -------: | ------------- | ----------- |
|  -81.6% |  -115 |  4.7% → 0.8% | 141 → 26 | `zero_blocks` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |    1 → 0 | `itable stub` | `<unknown>` |

##### Compiler

|  Change | Delta |            % | Samples | Function                                    | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `PhaseLive::add_liveout`                    | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `PhaseChaitin::Select`                      | `<unknown>` |
|  -40.0% |    -2 |  0.2% → 0.1% |   5 → 3 | `GraphBuilder::invoke`                      | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `PhaseIdealLoop::compute_lca_of_uses`       | `<unknown>` |
|  -50.0% |    -2 |         0.1% |   4 → 2 | `GraphBuilder::try_inline_full`             | `<unknown>` |
|  -50.0% |    -2 |         0.1% |   4 → 2 | `GraphBuilder::try_inline`                  | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `ciMethod::ensure_method_data`              | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `PhaseIdealLoop::split_if_with_blocks_post` | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `PhaseIdealLoop::split_if_with_blocks`      | `<unknown>` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `ciEnv::register_method`                    | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `PhaseOutput::install_code`                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Compile::disconnect_useless_nodes`         | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseRemoveUseless::PhaseRemoveUseless`    | `<unknown>` |
|  -16.7% |    -1 |         0.2% |   6 → 5 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `PhaseChaitin::bias_color`                  | `<unknown>` |
|  -20.0% |    -1 |  0.2% → 0.1% |   5 → 4 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `MacroAssembler::decode_klass_not_null`     | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `MacroAssembler::load_klass`                | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `LIR_Assembler::emit_typecheck_helper`      | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `MachProjNode::bottom_type`                 | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                                                                        | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
|  -57.1% |   -40 |  2.3% → 1.0% | 70 → 30 | `ShenandoahControlThread::run_service`                                                                          | `<unknown>` |
|  -61.5% |    -8 |  0.4% → 0.2% |  13 → 5 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                                        | `<unknown>` |
|  -61.5% |    -8 |  0.4% → 0.2% |  13 → 5 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
|  -36.8% |    -7 |  0.6% → 0.4% | 19 → 12 | `void ShenandoahMark::mark_through_ref<narrowOop>`                                                              | `<unknown>` |
|  -85.7% |    -6 | 0.2% → <0.1% |   7 → 1 | `ShenandoahConcurrentNMethodIterator::nmethods_do`                                                              | `<unknown>` |
|  -33.3% |    -6 |  0.6% → 0.4% | 18 → 12 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>`                             | `<unknown>` |
|  -33.3% |    -6 |  0.6% → 0.4% | 18 → 12 | `ShenandoahUpdateHeapRefsTask<true>::work`                                                                      | `<unknown>` |
|  -15.8% |    -6 |  1.3% → 1.0% | 38 → 32 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>`                                              | `<unknown>` |
|  -15.8% |    -6 |  1.3% → 1.0% | 38 → 32 | `ShenandoahConcurrentMarkingTask::work`                                                                         | `<unknown>` |
|  -29.4% |    -5 |  0.6% → 0.4% | 17 → 12 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>`     | `<unknown>` |
| removed |    -4 |  0.1% → 0.0% |   4 → 0 | `ShenandoahConcurrentWeakRootsEvacUpdateTask::work`                                                             | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`       | `<unknown>` |
| removed |    -2 |  0.1% → 0.0% |   2 → 0 | `ShenandoahIsUnloadingBehaviour::has_dead_oop`                                                                  | `<unknown>` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `ShenandoahNMethodUnlinkClosure::do_nmethod`                                                                    | `<unknown>` |
|  -33.3% |    -2 |  0.2% → 0.1% |   6 → 4 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`                   | `<unknown>` |
|  -33.3% |    -2 |  0.2% → 0.1% |   6 → 4 | `ShenandoahEvacuationTask::do_work`                                                                             | `<unknown>` |
|  -33.3% |    -2 |  0.2% → 0.1% |   6 → 4 | `ShenandoahEvacuationTask::work`                                                                                | `<unknown>` |
|  -50.0% |    -2 |         0.1% |   4 → 2 | `ShenandoahHeap::allocate_memory`                                                                               | `<unknown>` |
|  -50.0% |    -2 |         0.1% |   4 → 2 | `ShenandoahHeap::allocate_new_tlab`                                                                             | `<unknown>` |
|  -40.0% |    -2 |  0.2% → 0.1% |   5 → 3 | `ShenandoahMarkBitMap::get_next_marked_addr`                                                                    | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| +19.6% |  +128 | 100.0% | 654 → 782 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |   Samples | Caller      | Location                            |
| -----: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| +23.8% |  +116 | 100.0% | 487 → 603 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                      | Location    |
| -----: | ----: | ------------: | --------: | --------------------------- | ----------- |
| +13.8% |  +101 | 94.1% → 94.4% | 732 → 833 | `Parker::park`              | `<unknown>` |
|    new |    +2 |   0.0% → 0.2% |     0 → 2 | `PlatformEvent::park`       | `<unknown>` |
|    new |    +1 |   0.0% → 0.1% |     0 → 1 | `PlatformEvent::park_nanos` | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

| Change | Delta |             % |   Samples | Caller      | Location                                 |
| -----: | ----: | ------------: | --------: | ----------- | ---------------------------------------- |
|  +8.8% |   +62 | 93.9% → 89.8% | 704 → 766 | `park`      | `java.util.concurrent.locks.LockSupport` |
| +89.1% |   +41 |  6.1% → 10.2% |   46 → 87 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -----: | --------: | --------------------- | ---------------------------------------------------------- |
| +31.5% |  +102 | 100.0% | 324 → 426 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `Parker::park` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller        | Location    |
| -----: | ----: | -----: | --------: | ------------- | ----------- |
| +13.8% |  +102 | 100.0% | 739 → 841 | `Unsafe_Park` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller | Location                   |
| -----: | ----: | -----: | --------: | ------ | -------------------------- |
| +13.3% |  +100 | 100.0% | 750 → 850 | `park` | `jdk.internal.misc.Unsafe` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller             | Location    |
| -----: | ----: | -----: | -------: | ------------------ | ----------- |
| +86.8% |   +79 | 100.0% | 91 → 170 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                          | Location    |
| -----: | ----: | -----: | -------: | ------------------------------- | ----------- |
| +86.7% |   +78 | 100.0% | 90 → 168 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |     Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ----------: | ----------------- | ---------------------------------------------------------- |
|  +6.9% |   +68 | 100.0% | 989 → 1,057 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +6.9% |   +68 | 100.0% | 989 → 1,057 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |      % |  Samples | Caller | Location                        |
| ------: | ----: | -----: | -------: | ------ | ------------------------------- |
| +159.5% |   +67 | 100.0% | 42 → 109 | `main` | `org.renaissance.core.Launcher` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |      % |  Samples | Caller               | Location                        |
| ------: | ----: | -----: | -------: | -------------------- | ------------------------------- |
| +158.5% |   +65 | 100.0% | 41 → 106 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
| +11.3% |   +62 | 100.0% | 547 → 609 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |             % |   Samples | Caller      | Location                            |
| -----: | ----: | ------------: | --------: | ----------- | ----------------------------------- |
| +17.4% |   +76 | 62.2% → 67.1% | 438 → 514 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
|  -5.3% |   -14 | 37.8% → 32.9% | 266 → 252 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
| +11.1% |   +61 | 100.0% | 548 → 609 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| +11.1% |   +61 | 100.0% | 548 → 609 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |              % |   Samples | Caller            | Location                                               |
| -----: | ----: | -------------: | --------: | ----------------- | ------------------------------------------------------ |
| +17.1% |   +58 |         100.0% | 339 → 397 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
| +16.5% |   +56 | 100.0% → 99.5% | 339 → 395 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |             % | Samples | Caller       | Location                                               |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------------------ |
| +158.3% |   +57 | 90.0% → 95.9% | 36 → 93 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor`      |
|  -16.7% |    -1 |  15.0% → 5.2% |   6 → 5 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`              |
|     new |    +1 |   0.0% → 1.0% |   0 → 1 | `invokeImpl` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

|  Change | Delta |      % | Samples | Caller         | Location                                             |
| ------: | ----: | -----: | ------: | -------------- | ---------------------------------------------------- |
| +158.3% |   +57 | 100.0% | 36 → 93 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000d801004800` |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x000000d801004800`)

|  Change | Delta |      % | Samples | Caller   | Location                         |
| ------: | ----: | -----: | ------: | -------- | -------------------------------- |
| +158.3% |   +57 | 100.0% | 36 → 93 | `invoke` | `java.lang.invoke.LambdaForm$MH` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                               |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------ |
| +16.5% |   +56 | 100.0% | 339 → 395 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | --------: | ------------------------ | ------------------------------------------------------ |
| +16.2% |   +54 | 100.0% | 334 → 388 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |      % | Samples | Caller | Location                                   |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------ |
| +152.9% |   +52 | 100.0% | 34 → 86 | `main` | `org.renaissance.harness.RenaissanceSuite` |

##### `runBenchmarks` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |      % | Samples | Caller | Location                                    |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------- |
| +138.1% |   +29 | 100.0% | 21 → 50 | `main` | `org.renaissance.harness.RenaissanceSuite$` |

##### `runBenchmarks$$anonfun$1` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |      % | Samples | Caller      | Location                                                               |
| ------: | ----: | -----: | ------: | ----------- | ---------------------------------------------------------------------- |
| +135.0% |   +27 | 100.0% | 20 → 47 | `applyVoid` | `org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000d80111ebb8` |

##### `applyVoid` (`org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000d80111ebb8`)

|  Change | Delta |      % | Samples | Caller  | Location                             |
| ------: | ----: | -----: | ------: | ------- | ------------------------------------ |
| +135.0% |   +27 | 100.0% | 20 → 47 | `apply` | `scala.runtime.function.JProcedure1` |

##### `setUpBeforeAll` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |      % | Samples | Caller             | Location                                  |
| ------: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| +218.2% |   +24 | 100.0% | 11 → 35 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |

##### `executeBenchmark` (`org.renaissance.harness.ExecutionDriver`)

|  Change | Delta |      % | Samples | Caller                     | Location                                    |
| ------: | ----: | -----: | ------: | -------------------------- | ------------------------------------------- |
| +143.8% |   +23 | 100.0% | 16 → 39 | `runBenchmarks$$anonfun$1` | `org.renaissance.harness.RenaissanceSuite$` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller | Location                                                               |
| -----: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
|  +6.4% |   +22 | 100.0% | 346 → 368 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8`)

| Change | Delta |      % |   Samples | Caller | Location                                            |
| -----: | ----: | -----: | --------: | ------ | --------------------------------------------------- |
|  +6.4% |   +22 | 100.0% | 346 → 368 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `__psynch_mutexwait` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                              | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +230.0% |   +23 | 100.0% | 10 → 33 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| +250.0% |   +10 | 40.0% → 42.4% |  4 → 14 | `Mutex::lock`                         | `<unknown>` |
| +250.0% |    +5 | 20.0% → 21.2% |   2 → 7 | `ThreadCritical::ThreadCritical`      | `<unknown>` |
|     new |    +5 |  0.0% → 15.2% |   0 → 5 | `Mutex::lock_without_safepoint_check` | `<unknown>` |
| +200.0% |    +2 |  10.0% → 9.1% |   1 → 3 | `_pthread_cond_wait`                  | `<unknown>` |
|  +33.3% |    +1 | 30.0% → 12.1% |   3 → 4 | `ShenandoahReentrantLock::lock`       | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                               | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
| +300.0% |   +18 | 75.0% → 85.7% |  6 → 24 | `SystemDictionary::resolve_class_from_stream`        | `<unknown>` |
|     new |    +3 |  0.0% → 10.7% |   0 → 3 | `ClassLoader::load_class`                            | `<unknown>` |
|  -50.0% |    -1 |  25.0% → 3.6% |   2 → 1 | `SystemDictionary::resolve_hidden_class_from_stream` | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                    | Location    |
| ------: | ----: | -----: | ------: | ------------------------- | ----------- |
| +333.3% |   +20 | 100.0% |  6 → 26 | `jvm_define_class_common` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location    |
| ------: | ----: | -----: | ------: | --------------------------- | ----------- |
| +333.3% |   +20 | 100.0% |  6 → 26 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                    | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------- | ----------- |
| +333.3% |   +20 | 100.0% |  6 → 26 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller         | Location                |
| ------: | ----: | -----: | ------: | -------------- | ----------------------- |
| +333.3% |   +20 | 100.0% |  6 → 26 | `defineClass1` | `java.lang.ClassLoader` |

##### `ClassFileParser::ClassFileParser` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +500.0% |   +20 | 100.0% |  4 → 24 | `KlassFactory::create_from_stream` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                             | Location    |
| -----: | ----: | -------------: | ------: | -------------------------------------------------- | ----------- |
| +94.7% |   +18 | 100.0% → 94.9% | 19 → 37 | `CompileQueue::get`                                | `<unknown>` |
|    new |    +1 |    0.0% → 2.6% |   0 → 1 | `SystemDictionary::resolve_instance_class_or_null` | `<unknown>` |
|    new |    +1 |    0.0% → 2.6% |   0 → 1 | `VMThread::wait_until_executed`                    | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| +250.0% |   +15 | 85.7% → 84.0% |  6 → 21 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
| +200.0% |    +2 | 14.3% → 12.0% |   1 → 3 | `WorkerThread::run`              | `<unknown>` |
|     new |    +1 |   0.0% → 4.0% |   0 → 1 | `WorkerThreads::run_task`        | `<unknown>` |

##### `ClassFileParser::parse_stream` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +800.0% |   +16 | 100.0% |  2 → 18 | `ClassFileParser::ClassFileParser` | `<unknown>` |

##### `GenericWaitBarrier::Cell::wait` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +250.0% |   +15 | 100.0% |  6 → 21 | `GenericWaitBarrier::wait` | `<unknown>` |

##### `GenericWaitBarrier::wait` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +250.0% |   +15 | 100.0% |  6 → 21 | `SafepointSynchronize::block` | `<unknown>` |

##### `SafepointSynchronize::block` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +250.0% |   +15 | 100.0% |  6 → 21 | `SafepointMechanism::process` | `<unknown>` |

##### `SafepointMechanism::process` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                 | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ | ----------- |
| +150.0% |    +9 | 85.7% → 71.4% |  6 → 15 | `ThreadSafepointState::handle_polling_page_exception`  | `<unknown>` |
| +400.0% |    +4 | 14.3% → 23.8% |   1 → 5 | `Parker::park`                                         | `<unknown>` |
|     new |    +1 |   0.0% → 4.8% |   0 → 1 | `JavaThread::check_special_condition_for_native_trans` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +75.0% |   +12 | 100.0% | 16 → 28 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|  Change | Delta |      % | Samples | Caller   | Location                                          |
| ------: | ----: | -----: | ------: | -------- | ------------------------------------------------- |
| +158.3% |   +57 | 100.0% | 36 → 93 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|  Change | Delta |      % | Samples | Caller   | Location                   |
| ------: | ----: | -----: | ------: | -------- | -------------------------- |
| +158.3% |   +57 | 100.0% | 36 → 93 | `invoke` | `java.lang.reflect.Method` |

##### `invoke` (`java.lang.reflect.Method`)

|  Change | Delta |      % | Samples | Caller                      | Location                        |
| ------: | ----: | -----: | ------: | --------------------------- | ------------------------------- |
| +158.3% |   +57 | 100.0% | 36 → 93 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH`)

|  Change | Delta |              % | Samples | Caller               | Location                           |
| ------: | ----: | -------------: | ------: | -------------------- | ---------------------------------- |
| +158.3% |   +57 | 97.3% → 100.0% | 36 → 93 | `invokeExact_MT`     | `java.lang.invoke.Invokers$Holder` |
| removed |    -1 |    2.7% → 0.0% |   1 → 0 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |   Samples | Caller         | Location                                               |
| -----: | ----: | ------------: | --------: | -------------- | ------------------------------------------------------ |
| +15.3% |   +51 | 57.8% → 61.4% | 334 → 385 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  +6.1% |   +21 | 59.5% → 58.2% | 344 → 365 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| +89.1% |   +41 | 100.0% | 46 → 87 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `doPrivileged` (`java.security.AccessController`)

|  Change | Delta |             % | Samples | Caller                   | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------------------------ |
| +250.0% |   +30 | 92.3% → 87.5% | 12 → 42 | `findClass`              | `java.net.URLClassLoader`                                    |
|     new |    +2 |   0.0% → 4.2% |   0 → 2 | `<clinit>`               | `java.time.zone.ZoneRulesProvider`                           |
|     new |    +1 |   0.0% → 2.1% |   0 → 1 | `doPrivileged`           | `java.security.AccessController`                             |
|     new |    +1 |   0.0% → 2.1% |   0 → 1 | `<clinit>`               | `java.lang.management.ManagementFactory$PlatformMBeanFinder` |
|     new |    +1 |   0.0% → 2.1% |   0 → 1 | `forkSecondaryFinalizer` | `java.lang.ref.Finalizer`                                    |

##### `executePrivileged` (`java.security.AccessController`)

|  Change | Delta |      % | Samples | Caller         | Location                         |
| ------: | ----: | -----: | ------: | -------------- | -------------------------------- |
| +261.5% |   +34 | 100.0% | 13 → 47 | `doPrivileged` | `java.security.AccessController` |

##### `loadClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Caller         | Location                                    |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------- |
| +235.7% |   +33 | 93.3% → 97.9% | 14 → 47 | `loadClass`    | `java.lang.ClassLoader`                     |
| +133.3% |    +8 | 40.0% → 29.2% |  6 → 14 | `defineClass1` | `java.lang.ClassLoader`                     |
| +250.0% |    +5 | 13.3% → 14.6% |   2 → 7 | `main`         | `org.renaissance.harness.RenaissanceSuite`  |
|     new |    +3 |   0.0% → 6.3% |   0 → 3 | `<clinit>`     | `scala.package$`                            |
| +100.0% |    +2 |  13.3% → 8.3% |   2 → 4 | `main`         | `org.renaissance.harness.RenaissanceSuite$` |

##### `findClass` (`java.net.URLClassLoader`)

|  Change | Delta |      % | Samples | Caller      | Location                |
| ------: | ----: | -----: | ------: | ----------- | ----------------------- |
| +250.0% |   +30 | 100.0% | 12 → 42 | `loadClass` | `java.lang.ClassLoader` |

##### `foreach` (`scala.collection.immutable.List`)

|  Change | Delta |              % | Samples | Caller                  | Location                                    |
| ------: | ----: | -------------: | ------: | ----------------------- | ------------------------------------------- |
| +135.0% |   +27 | 100.0% → 95.9% | 20 → 47 | `runBenchmarks`         | `org.renaissance.harness.RenaissanceSuite$` |
|     new |    +2 |    0.0% → 4.1% |   0 → 2 | `createEventDispatcher` | `org.renaissance.harness.RenaissanceSuite$` |

##### `defineClass` (`java.net.URLClassLoader`)

|  Change | Delta |      % | Samples | Caller | Location                    |
| ------: | ----: | -----: | ------: | ------ | --------------------------- |
| +290.0% |   +29 | 100.0% | 10 → 39 | `run`  | `java.net.URLClassLoader$1` |

##### `run` (`java.net.URLClassLoader$1`)

|  Change | Delta |      % | Samples | Caller              | Location                         |
| ------: | ----: | -----: | ------: | ------------------- | -------------------------------- |
| +241.7% |   +29 | 100.0% | 12 → 41 | `run`               | `java.net.URLClassLoader$1`      |
| +241.7% |   +29 | 100.0% | 12 → 41 | `executePrivileged` | `java.security.AccessController` |

##### `apply` (`scala.runtime.function.JProcedure1`)

|  Change | Delta |           % | Samples | Caller    | Location                             |
| ------: | ----: | ----------: | ------: | --------- | ------------------------------------ |
| +135.0% |   +27 |      100.0% | 20 → 47 | `apply`   | `scala.runtime.function.JProcedure1` |
| +135.0% |   +27 |      100.0% | 20 → 47 | `foreach` | `scala.collection.immutable.List`    |
|     new |    +1 | 0.0% → 2.1% |   0 → 1 | `foreach` | `scala.collection.IterableOnceOps`   |

##### `copyInto` (`java.util.stream.AbstractPipeline`)

|  Change | Delta |      % | Samples | Caller            | Location                            |
| ------: | ----: | -----: | ------: | ----------------- | ----------------------------------- |
| +227.3% |   +25 | 100.0% | 11 → 36 | `wrapAndCopyInto` | `java.util.stream.AbstractPipeline` |

##### `vtable stub` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller    | Location                                               |
| ------: | ----: | -----: | ------: | --------- | ------------------------------------------------------ |
| +100.0% |    +1 | 100.0% |   1 → 2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                                | Location    |
| -----: | ----: | -----: | -------: | ------------------------------------- | ----------- |
| +74.6% |   +53 | 100.0% | 71 → 124 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| +70.4% |   +38 | 100.0% | 54 → 92 | `C2Compiler::compile_method` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +67.3% |   +37 | 100.0% | 55 → 92 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +80.0% |   +24 | 100.0% | 30 → 54 | `Compile::Compile` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| +94.7% |   +18 | 100.0% | 19 → 37 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| +93.8% |   +15 | 100.0% | 16 → 31 | `Compile::Code_Gen` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +80.0% |   +12 | 100.0% | 15 → 27 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +75.0% |   +12 | 100.0% | 16 → 28 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +75.0% |   +12 | 100.0% | 16 → 28 | `Compiler::compile_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +66.7% |   +10 | 100.0% | 15 → 25 | `Compile::Compile` | `<unknown>` |

##### `PhaseOutput::Output` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller              | Location    |
| ------: | ----: | -----: | ------: | ------------------- | ----------- |
| +400.0% |    +8 | 100.0% |  2 → 10 | `Compile::Code_Gen` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +266.7% |    +8 | 100.0% |  3 → 11 | `Compilation::compile_java_method` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `PhaseIterGVN::optimize` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                 | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% → 42.9% |   1 → 3 | `PhaseIdealLoop::optimize`             | `<unknown>` |
|     new |    +2 |   0.0% → 28.6% |   0 → 2 | `Compile::Optimize`                    | `<unknown>` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `PhaseMacroExpand::expand_macro_nodes` | `<unknown>` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `Compile::remove_speculative_types`    | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller              | Location    |
| ------: | ----: | -----: | ------: | ------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `Compile::Code_Gen` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                  | Location    |
| ------: | ----: | -----: | ------: | ----------------------- | ----------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `Compilation::emit_lir` | `<unknown>` |

##### `CompileBroker::possibly_add_compiler_threads` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `LIR_Assembler::emit_lir_list` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `LIR_Assembler::emit_code` | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                     | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `ShenandoahMark::count_liveness` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                                     | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| +100.0% |    +2 | 66.7% → 100.0% |   2 → 4 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>`                         | `<unknown>` |

##### `ShenandoahCompiledICProtectionBehaviour::lock` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `CompiledICLocker::CompiledICLocker` | `<unknown>` |

##### `ShenandoahHeap::evacuate_object` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                        | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` | `<unknown>` |

##### `ShenandoahCodeRoots::unlink` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahUnload::unload` | `<unknown>` |

##### `ShenandoahUnload::unload` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahConcurrentGC::entry_class_unloading` | `<unknown>` |

##### `ShenandoahConcurrentGC::entry_class_unloading` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahConcurrentGC::collect` | `<unknown>` |

##### `ShenandoahHeapRegion::make_uncommitted` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahHeap::op_uncommit` | `<unknown>` |

##### `ShenandoahHeap::op_uncommit` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahHeap::entry_uncommit` | `<unknown>` |

##### `ShenandoahHeap::entry_uncommit` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahControlThread::run_service` | `<unknown>` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % |   Samples | Caller           | Location                                                   |
| -----: | ----: | ------------: | --------: | ---------------- | ---------------------------------------------------------- |
| -66.4% |  -213 | 99.7% → 99.1% | 321 → 108 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller           | Location                                                   |
| -----: | ----: | -----: | --------: | ---------------- | ---------------------------------------------------------- |
| -66.4% |  -213 | 100.0% | 321 → 108 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -66.4% |  -213 | 100.0% | 321 → 108 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller   | Location                                                               |
| -----: | ----: | -----: | --------: | -------- | ---------------------------------------------------------------------- |
| -67.7% |  -212 | 100.0% | 313 → 101 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628`)

| Change | Delta |      % |   Samples | Caller    | Location            |
| -----: | ----: | -----: | --------: | --------- | ------------------- |
| -67.7% |  -212 | 100.0% | 313 → 101 | `forEach` | `java.util.HashMap` |

##### `merge` (`java.util.HashMap`)

| Change | Delta |      % |   Samples | Caller           | Location                                    |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------- |
| -67.6% |  -211 | 100.0% | 312 → 101 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |      % |   Samples | Caller  | Location                                    |
| -----: | ----: | -----: | --------: | ------- | ------------------------------------------- |
| -66.9% |  -210 | 100.0% | 314 → 104 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
|  -5.8% |  -127 | 100.0% | 2,205 → 2,078 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |       Samples | Caller             | Location                                      |
| -----: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------- |
|  -5.7% |  -125 |        100.0% | 2,203 → 2,078 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| -21.9% |  -104 | 21.6% → 17.9% |     475 → 371 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|  +8.5% |   +49 | 26.2% → 30.2% |     578 → 627 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
|  -1.7% |   -33 | 88.5% → 92.3% | 1,950 → 1,917 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |       Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
|  -5.5% |  -121 | 100.0% | 2,219 → 2,098 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |      % |       Samples | Caller   | Location                            |
| -----: | ----: | -----: | ------------: | -------- | ----------------------------------- |
|  -5.4% |  -118 | 100.0% | 2,190 → 2,072 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |      % |       Samples | Caller | Location                             |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------ |
|  -5.3% |  -116 | 100.0% | 2,188 → 2,072 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `zero_blocks` (`<unknown>`)

| Change | Delta |             % |  Samples | Caller                | Location                                                   |
| -----: | ----: | ------------: | -------: | --------------------- | ---------------------------------------------------------- |
| -87.9% |   -94 | 75.9% → 50.0% | 107 → 13 | `merge`               | `java.util.HashMap`                                        |
| -75.9% |   -22 | 20.6% → 26.9% |   29 → 7 | `grow`                | `java.util.ArrayList`                                      |
| -40.0% |    -2 |  3.5% → 11.5% |    5 → 3 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    new |    +2 |   0.0% → 7.7% |    0 → 2 | `copyOf`              | `java.util.Arrays`                                         |
|    new |    +1 |   0.0% → 3.8% |    0 → 1 | `<init>`              | `java.util.ArrayList`                                      |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |  Samples | Caller  | Location                                            |
| -----: | ----: | -----: | -------: | ------- | --------------------------------------------------- |
| -62.9% |  -112 | 100.0% | 178 → 66 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `copyOf` (`java.util.Arrays`)

| Change | Delta |             % |  Samples | Caller                   | Location                          |
| -----: | ----: | ------------: | -------: | ------------------------ | --------------------------------- |
| -68.9% |  -104 | 93.2% → 85.5% | 151 → 47 | `toArray`                | `java.util.ArrayList`             |
| -45.5% |    -5 |  6.8% → 10.9% |   11 → 6 | `grow`                   | `java.util.ArrayList`             |
|    new |    +1 |   0.0% → 1.8% |    0 → 1 | `ensureCapacityInternal` | `java.lang.AbstractStringBuilder` |
|    new |    +1 |   0.0% → 1.8% |    0 → 1 | `getBytes`               | `jdk.internal.loader.Resource`    |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

| Change | Delta |             % |  Samples | Caller   | Location                           |
| -----: | ----: | ------------: | -------: | -------- | ---------------------------------- |
| -62.9% |  -112 | 94.7% → 80.5% | 178 → 66 | `merge`  | `java.util.HashMap`                |
| +60.0% |    +6 |  5.3% → 19.5% |  10 → 16 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |   Samples | Caller      | Location                            |
| -----: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| -22.0% |  -106 | 100.0% | 482 → 376 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `toArray` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
| -64.0% |   -55 | 56.6% → 64.6% | 86 → 31 | `<init>` | `java.util.ArrayList` |
| -74.2% |   -49 | 43.4% → 35.4% | 66 → 17 | `addAll` | `java.util.ArrayList` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

| Change | Delta |             % |  Samples | Caller   | Location              |
| -----: | ----: | ------------: | -------: | -------- | --------------------- |
| -69.8% |   -97 | 85.8% → 70.0% | 139 → 42 | `copyOf` | `java.util.Arrays`    |
| -36.8% |    -7 | 11.7% → 20.0% |  19 → 12 | `merge`  | `java.util.HashMap`   |
| +50.0% |    +2 |  2.5% → 10.0% |    4 → 6 | `grow`   | `java.util.ArrayList` |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % |  Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | -------: | --------------------------------------- | ----------- |
| -63.2% |   -96 | 92.1% → 84.8% | 152 → 56 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| -23.1% |    -3 |  7.9% → 15.2% |  13 → 10 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| -17.7% |   -59 | 100.0% | 334 → 275 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |             % | Samples | Caller             | Location                                  |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `executeOperation` | `org.renaissance.harness.ExecutionDriver` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$createScratchDirectory$1` (`org.renaissance.core.DirUtils`)

|  Change | Delta |             % | Samples | Caller | Location                                                   |
| ------: | ----: | ------------: | ------: | ------ | ---------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `run`  | `org.renaissance.core.DirUtils$$Lambda.0x000000f001003a68` |

##### `run` (`org.renaissance.core.DirUtils$$Lambda.0x000000f001003a68`)

|  Change | Delta |             % | Samples | Caller    | Location           |
| ------: | ----: | ------------: | ------: | --------- | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `runWith` | `java.lang.Thread` |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

| Change | Delta |      % | Samples | Caller             | Location                                  |
| -----: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| -20.0% |    -1 | 100.0% |   5 → 4 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |

##### `$init$` (`scopt.platform$PlatformReadInstances`)

|  Change | Delta |             % | Samples | Caller     | Location      |
| ------: | ----: | ------------: | ------: | ---------- | ------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<clinit>` | `scopt.Read$` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller           | Location                                                  |
| -----: | ----: | -----: | ------: | ---------------- | --------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller           | Location                                                  |
| -----: | ----: | -----: | ------: | ---------------- | --------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| -50.0% |    -1 | 100.0% |   2 → 1 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |

##### `hasConfiguration` (`org.renaissance.core.BenchmarkDescriptor`)

|  Change | Delta |             % | Samples | Caller             | Location                                   |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getConfiguration` | `org.renaissance.core.BenchmarkDescriptor` |

##### `getLogLevel` (`org.renaissance.core.Logging`)

|  Change | Delta |             % | Samples | Caller             | Location                       |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `createRootLogger` | `org.renaissance.core.Logging` |

##### `__semwait_signal` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                      | Location    |
| ------: | ----: | -------------: | ------: | --------------------------- | ----------- |
|  -58.6% |   -41 | 97.2% → 100.0% | 70 → 29 | `os::naked_short_sleep`     | `<unknown>` |
| removed |    -2 |    2.8% → 0.0% |   2 → 0 | `os::naked_short_nanosleep` | `<unknown>` |

##### `os::naked_short_sleep` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|  -59.4% |   -41 | 98.6% → 96.6% | 69 → 28 | `ShenandoahControlThread::run_service`      | `<unknown>` |
| removed |    -1 |   1.4% → 0.0% |   1 → 0 | `HandshakeSpinYield::process`               | `<unknown>` |
|     new |    +1 |   0.0% → 3.4% |   0 → 1 | `SafepointSynchronize::synchronize_threads` | `<unknown>` |

##### `ConcurrentGCThread::run` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -57.1% |   -40 | 100.0% | 70 → 30 | `Thread::call_run` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

| Change | Delta |      % | Samples | Caller   | Location                   |
| -----: | ----: | -----: | ------: | -------- | -------------------------- |
| -79.1% |   -34 | 100.0% |  43 → 9 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `__psynch_cvsignal` (`<unknown>`)

| Change | Delta |      % | Samples | Caller          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| -78.0% |   -32 | 100.0% |  41 → 9 | `Unsafe_Unpark` | `<unknown>` |

##### `WatcherThread::run` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -81.5% |   -22 | 100.0% |  27 → 5 | `Thread::call_run` | `<unknown>` |

##### `WatcherThread::sleep` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -79.2% |   -19 | 100.0% |  24 → 5 | `WatcherThread::run` | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|  -79.2% |   -19 | 85.7% → 50.0% |  24 → 5 | `WatcherThread::sleep`                | `<unknown>` |
| +200.0% |    +2 |  3.6% → 30.0% |   1 → 3 | `os::create_thread`                   | `<unknown>` |
| removed |    -1 |   3.6% → 0.0% |   1 → 0 | `VMThread::wait_until_executed`       | `<unknown>` |
| removed |    -1 |   3.6% → 0.0% |   1 → 0 | `thread_native_entry`                 | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `ServiceThread::service_thread_entry` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -25.7% |   -18 | 100.0% | 70 → 52 | `Thread::call_run` | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| -55.0% |   -11 | 87.0% → 90.0% |  20 → 9 | `CollectedHeap::array_allocate`    | `<unknown>` |
| -66.7% |    -2 | 13.0% → 10.0% |   3 → 1 | `InstanceKlass::allocate_instance` | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                          | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------- | ----------- |
|  -57.1% |   -12 | 95.5% → 100.0% |  21 → 9 | `OptoRuntime::new_array_C`      | `<unknown>` |
| removed |    -1 |    4.5% → 0.0% |   1 → 0 | `InterpreterRuntime::anewarray` | `<unknown>` |

##### `CollectedHeap::array_allocate` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                             | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
|  -55.0% |   -11 | 95.2% → 100.0% |  20 → 9 | `InstanceKlass::allocate_objArray` | `<unknown>` |
| removed |    -1 |    4.8% → 0.0% |   1 → 0 | `BacktraceBuilder::expand`         | `<unknown>` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

| Change | Delta |      % | Samples | Caller            | Location    |
| -----: | ----: | -----: | ------: | ----------------- | ----------- |
| -57.1% |   -12 | 100.0% |  21 → 9 | `_new_array_Java` | `<unknown>` |

##### `_new_array_Java` (`<unknown>`)

| Change | Delta |      % | Samples | Caller   | Location           |
| -----: | ----: | -----: | ------: | -------- | ------------------ |
| -57.1% |   -12 | 100.0% |  21 → 9 | `copyOf` | `java.util.Arrays` |

##### `__bzero` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -76.9% |   -10 | 100.0% |  13 → 3 | `MemAllocator::allocate` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
|  -1.9% |    -5 | 100.0% | 265 → 260 | `_pthread_start` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |      % | Samples | Caller   | Location              |
| -----: | ----: | -----: | ------: | -------- | --------------------- |
| -33.3% |    -5 | 100.0% | 15 → 10 | `addAll` | `java.util.ArrayList` |

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
|  -1.5% |    -4 | 100.0% | 264 → 260 | `thread_native_entry` | `<unknown>` |

##### `<init>` (`java.util.ArrayList`)

|  Change | Delta |              % | Samples | Caller           | Location                                    |
| ------: | ----: | -------------: | ------: | ---------------- | ------------------------------------------- |
|  -62.5% |   -55 | 98.9% → 100.0% | 88 → 33 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |
| removed |    -1 |    1.1% → 0.0% |   1 → 0 | `lambda$run$0`   | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `addAll` (`java.util.ArrayList`)

| Change | Delta |      % | Samples | Caller           | Location                                    |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------------------- |
| -62.9% |   -56 | 100.0% | 89 → 33 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `add` (`java.util.ArrayList`)

| Change | Delta |              % |  Samples | Caller            | Location                                                   |
| -----: | ----: | -------------: | -------: | ----------------- | ---------------------------------------------------------- |
| -30.3% |   -40 | 100.0% → 98.9% | 132 → 92 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -30.2% |   -39 |  97.7% → 96.8% | 129 → 90 | `add`             | `java.util.ArrayList`                                      |
|    new |    +1 |    0.0% → 1.1% |    0 → 1 | `accept`          | `java.util.stream.Collectors$$Lambda`                      |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
|  -1.8% |   -37 | 100.0% | 2,061 → 2,024 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller    | Location                                               |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------ |
|  -1.8% |   -37 | 100.0% | 2,061 → 2,024 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `unpark` (`jdk.internal.misc.Unsafe`)

| Change | Delta |      % | Samples | Caller   | Location                                 |
| -----: | ----: | -----: | ------: | -------- | ---------------------------------------- |
| -77.3% |   -34 | 100.0% | 44 → 10 | `unpark` | `java.util.concurrent.locks.LockSupport` |

##### `unpark` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |             % | Samples | Caller          | Location                            |
| -----: | ----: | ------------: | ------: | --------------- | ----------------------------------- |
| -83.3% |   -20 | 54.5% → 40.0% |  24 → 4 | `signalWork`    | `java.util.concurrent.ForkJoinPool` |
| -70.6% |   -12 | 38.6% → 50.0% |  17 → 5 | `signalWaiters` | `java.util.concurrent.ForkJoinTask` |
| -66.7% |    -2 |  6.8% → 10.0% |   3 → 1 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
|  -1.6% |   -32 | 100.0% | 1,950 → 1,918 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

| Change | Delta |      % |  Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | -------: | ----------------- | ---------------------------------------------------------- |
| -22.5% |   -23 | 100.0% | 102 → 79 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `signalWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % | Samples | Caller | Location                                      |
| -----: | ----: | ------------: | ------: | ------ | --------------------------------------------- |
| -92.3% |   -12 | 54.2% → 25.0% |  13 → 1 | `push` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| -72.7% |    -8 | 45.8% → 75.0% |  11 → 3 | `scan` | `java.util.concurrent.ForkJoinPool`           |

##### `setDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % | Samples | Caller   | Location                            |
| -----: | ----: | -----: | ------: | -------- | ----------------------------------- |
| -70.0% |   -14 | 100.0% |  20 → 6 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `itable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                           |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `PhaseLive::add_liveout` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `PhaseLive::compute` | `<unknown>` |

##### `PhaseChaitin::Select` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `PhaseIdealLoop::compute_lca_of_uses` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `GraphBuilder::try_inline_full` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `GraphBuilder::try_inline` | `<unknown>` |

##### `GraphBuilder::try_inline` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location    |
| -----: | ----: | -----: | ------: | ---------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `GraphBuilder::invoke` | `<unknown>` |

##### `ciMethod::ensure_method_data` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ciMethod::ensure_method_data`     | `<unknown>` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `GraphBuilder::try_inline_full`    | `<unknown>` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `Compilation::compile_java_method` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks_post` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `ciEnv::register_method` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                      | Location    |
| ------: | ----: | -----------: | ------: | --------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `PhaseOutput::install_code` | `<unknown>` |

##### `PhaseOutput::install_code` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Compile::Code_Gen` | `<unknown>` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `PhaseRemoveUseless::PhaseRemoveUseless` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compile::Compile` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| -16.7% |    -1 |        100.0% |   6 → 5 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
| -33.3% |    -1 | 50.0% → 40.0% |   3 → 2 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `PhaseChaitin::bias_color` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Select` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -20.0% |    -1 | 100.0% |   5 → 4 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `MacroAssembler::decode_klass_not_null` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MacroAssembler::load_klass` | `<unknown>` |

##### `MacroAssembler::load_klass` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::emit_typecheck_helper` | `<unknown>` |

##### `LIR_Assembler::emit_typecheck_helper` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::emit_opTypeCheck` | `<unknown>` |

##### `MachProjNode::bottom_type` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Node::needs_anti_dependence_check` | `<unknown>` |

##### `ShenandoahControlThread::run_service` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
| -57.1% |   -40 | 100.0% | 70 → 30 | `ConcurrentGCThread::run` | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| -61.5% |    -8 | 100.0% |  13 → 5 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                      | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| -61.5% |    -8 | 100.0% |  13 → 5 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |

##### `void ShenandoahMark::mark_through_ref<narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
|  -55.6% |    -5 | 47.4% → 33.3% |   9 → 4 | `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>`                   | `<unknown>` |
|  -44.4% |    -4 | 47.4% → 41.7% |   9 → 5 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |
| +200.0% |    +2 |  5.3% → 25.0% |   1 → 3 | `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>`                         | `<unknown>` |

##### `ShenandoahConcurrentNMethodIterator::nmethods_do` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                              | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------------------- | ----------- |
| removed |    -4 |   57.1% → 0.0% |   4 → 0 | `ShenandoahConcurrentWeakRootsEvacUpdateTask::work` | `<unknown>` |
|  -66.7% |    -2 | 42.9% → 100.0% |   3 → 1 | `WorkerThread::run`                                 | `<unknown>` |

##### `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| -33.3% |    -6 | 100.0% | 18 → 12 | `ShenandoahUpdateHeapRefsTask<true>::work` | `<unknown>` |

##### `ShenandoahUpdateHeapRefsTask<true>::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -33.3% |    -6 | 100.0% | 18 → 12 | `WorkerThread::run` | `<unknown>` |

##### `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                  | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------- | ----------- |
| -15.8% |    -6 | 100.0% | 38 → 32 | `ShenandoahConcurrentMarkingTask::work` | `<unknown>` |

##### `ShenandoahConcurrentMarkingTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -15.8% |    -6 | 100.0% | 38 → 32 | `WorkerThread::run` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| -29.4% |    -5 | 100.0% | 17 → 12 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `ShenandoahConcurrentWeakRootsEvacUpdateTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `WorkerThread::run` | `<unknown>` |

##### `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>`                         | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>` | `<unknown>` |

##### `ShenandoahIsUnloadingBehaviour::has_dead_oop` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `IsUnloadingBehaviour::is_unloading` | `<unknown>` |

##### `ShenandoahNMethodUnlinkClosure::do_nmethod` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                             | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ShenandoahConcurrentNMethodIterator::nmethods_do` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `ShenandoahEvacuationTask::do_work` | `<unknown>` |

##### `ShenandoahEvacuationTask::do_work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `ShenandoahEvacuationTask::work` | `<unknown>` |

##### `ShenandoahEvacuationTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `WorkerThread::run` | `<unknown>` |

##### `ShenandoahHeap::allocate_memory` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `ShenandoahHeap::allocate_new_tlab` | `<unknown>` |

##### `ShenandoahHeap::allocate_new_tlab` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                        | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `ShenandoahMarkBitMap::get_next_marked_addr` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                      | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------- |
| -33.3% |    -1 | 60.0% → 66.7% |   3 → 2 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` | `<unknown>` |
| -50.0% |    -1 | 40.0% → 33.3% |   2 → 1 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>`               | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |   Samples | Callee          | Location                                                   |
| -----: | ----: | ------------: | --------: | --------------- | ---------------------------------------------------------- |
| +31.5% |  +102 | 49.5% → 54.5% | 324 → 426 | `distance`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -3.0% |    -2 |  10.2% → 8.3% |   67 → 65 | `get`           | `java.util.ArrayList`                                      |
| -40.0% |    -2 |   0.8% → 0.4% |     5 → 3 | `zero_blocks`   | `<unknown>`                                                |
| -50.0% |    -1 |   0.3% → 0.1% |     2 → 1 | `SafepointBlob` | `<unknown>`                                                |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |   Samples | Callee              | Location                                 |
| ------: | ----: | ------------: | --------: | ------------------- | ---------------------------------------- |
|  +17.4% |   +76 | 89.9% → 85.2% | 438 → 514 | `park`              | `java.util.concurrent.locks.LockSupport` |
|  +89.1% |   +41 |  9.4% → 14.4% |   46 → 87 | `parkUntil`         | `java.util.concurrent.locks.LockSupport` |
| removed |    -2 |   0.4% → 0.0% |     2 → 0 | `clock_gettime`     | `<unknown>`                              |
|     new |    +2 |   0.0% → 0.3% |     0 → 2 | `setCurrentBlocker` | `java.util.concurrent.locks.LockSupport` |

##### `park` (`jdk.internal.misc.Unsafe`)

| Change | Delta |              % |   Samples | Callee                                | Location    |
| -----: | ----: | -------------: | --------: | ------------------------------------- | ----------- |
| +13.3% |  +100 | 100.0% → 99.6% | 750 → 850 | `Unsafe_Park`                         | `<unknown>` |
|    new |    +1 |    0.0% → 0.1% |     0 → 1 | `JavaFrameAnchor::make_walkable`      | `<unknown>` |
|    new |    +1 |    0.0% → 0.1% |     0 → 1 | `java_lang_Thread::set_thread_status` | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |           % | Samples | Callee          | Location           |
| ------: | ----: | ----------: | ------: | --------------- | ------------------ |
|  -31.3% |    -5 | 4.9% → 2.6% | 16 → 11 | `doubleValue`   | `java.lang.Double` |
| +400.0% |    +4 | 0.3% → 1.2% |   1 → 5 | `SafepointBlob` | `<unknown>`        |

##### `Parker::park` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                        | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------- | ----------- |
|  +13.8% |  +101 | 99.1% → 99.0% | 732 → 833 | `__psynch_cvwait`             | `<unknown>` |
| +400.0% |    +4 |   0.1% → 0.6% |     1 → 5 | `SafepointMechanism::process` | `<unknown>` |
| removed |    -2 |   0.3% → 0.0% |     2 → 0 | `_pthread_cond_wait`          | `<unknown>` |
| removed |    -2 |   0.3% → 0.0% |     2 → 0 | `pthread_testcancel`          | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `JavaThread::is_interrupted`  | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                                                                                                                                                     | Location    |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +13.8% |  +102 | 98.5% → 98.9% | 739 → 841 | `Parker::park`                                                                                                                                                             | `<unknown>` |
|     new |    +2 |   0.0% → 0.2% |     0 → 2 | `JavaThread::threadObj`                                                                                                                                                    | `<unknown>` |
|  +33.3% |    +1 |   0.4% → 0.5% |     3 → 4 | `pthread_jit_write_protect_np`                                                                                                                                             | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `AccessInternal::PostRuntimeDispatch<ShenandoahBarrierSet::AccessBarrier<548964ull, ShenandoahBarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier` | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `pthread_mutex_unlock`                                                                                                                                                     | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee                                | Location    |
| -----: | ----: | ------------: | -------: | ------------------------------------- | ----------- |
| +86.7% |   +78 | 98.9% → 98.8% | 90 → 168 | `CompileBroker::compiler_thread_loop` | `<unknown>` |
|    new |    +1 |   0.0% → 0.6% |    0 → 1 | `ServiceThread::service_thread_entry` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee                                         | Location    |
| -----: | ----: | ------------: | -------: | ---------------------------------------------- | ----------- |
| +74.6% |   +53 | 78.9% → 73.8% | 71 → 124 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
| +94.7% |   +18 | 21.1% → 22.0% |  19 → 37 | `CompileQueue::get`                            | `<unknown>` |
|    new |    +5 |   0.0% → 3.0% |    0 → 5 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |
|    new |    +1 |   0.0% → 0.6% |    0 → 1 | `Mutex::lock`                                  | `<unknown>` |
|    new |    +1 |   0.0% → 0.6% |    0 → 1 | `TimeStamp::update`                            | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % |     Samples | Callee                   | Location                                                   |
| ------: | ----: | ------------: | ----------: | ------------------------ | ---------------------------------------------------------- |
|  +19.6% |  +128 | 66.1% → 74.0% |   654 → 782 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|   +6.9% |   +68 |        100.0% | 989 → 1,057 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -17.7% |   -59 | 33.8% → 26.0% |   334 → 275 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -1 |   0.1% → 0.0% |       1 → 0 | `I2C/C2I adapters(0xba)` | `<unknown>`                                                |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |             % |  Samples | Callee                                   | Location                            |
| ------: | ----: | ------------: | -------: | ---------------------------------------- | ----------------------------------- |
| +158.5% |   +65 | 97.6% → 97.2% | 41 → 106 | `loadAndInvokeHarnessClass`              | `org.renaissance.core.Launcher`     |
| removed |    -1 |   2.4% → 0.0% |    1 → 0 | `InterpreterRuntime::resolve_from_cache` | `<unknown>`                         |
|     new |    +1 |   0.0% → 0.9% |    0 → 1 | `createScratchRoot`                      | `org.renaissance.core.Launcher`     |
|     new |    +1 |   0.0% → 0.9% |    0 → 1 | `getKeepScratch`                         | `org.renaissance.core.Launcher`     |
|     new |    +1 |   0.0% → 0.9% |    0 → 1 | `create`                                 | `org.renaissance.core.ModuleLoader` |

##### `main` (`org.renaissance.core.Launcher`)

|  Change | Delta |      % |  Samples | Callee               | Location                        |
| ------: | ----: | -----: | -------: | -------------------- | ------------------------------- |
| +159.5% |   +67 | 100.0% | 42 → 109 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |             % | Samples | Callee                       | Location                            |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------- |
| +158.3% |   +57 | 87.8% → 87.7% | 36 → 93 | `invoke`                     | `java.lang.reflect.Method`          |
| +160.0% |    +8 | 12.2% → 12.3% |  5 → 13 | `createClassLoaderForModule` | `org.renaissance.core.ModuleLoader` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % |   Samples | Callee                                           | Location                                                  |
| ------: | ----: | ------------: | --------: | ------------------------------------------------ | --------------------------------------------------------- |
|   +5.4% |   +17 | 57.4% → 54.4% | 314 → 331 | `accumulate`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  -13.6% |    -9 |  12.1% → 9.4% |   66 → 57 | `get`                                            | `java.util.ArrayList`                                     |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`                                               |

##### `park` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % |   Samples | Callee | Location                   |
| -----: | ----: | -----: | --------: | ------ | -------------------------- |
|  +8.8% |   +62 | 100.0% | 704 → 766 | `park` | `jdk.internal.misc.Unsafe` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |              % |   Samples | Callee                     | Location                                                  |
| ------: | ----: | -------------: | --------: | -------------------------- | --------------------------------------------------------- |
|  +11.3% |   +62 | 99.8% → 100.0% | 547 → 609 | `vectorSum`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +11.1% |   +61 |         100.0% | 548 → 609 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `resolve_opt_virtual_call` | `<unknown>`                                               |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |              % |   Samples | Callee                   | Location                                               |
| -----: | ----: | -------------: | --------: | ------------------------ | ------------------------------------------------------ |
| +16.5% |   +56 | 100.0% → 99.5% | 339 → 395 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +16.5% |   +56 | 100.0% → 99.5% | 339 → 395 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |             % | Samples | Callee             | Location                                         |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------ |
| +158.3% |   +57 | 90.0% → 95.9% | 36 → 93 | `invoke`           | `java.lang.invoke.LambdaForm$MH`                 |
|  -33.3% |    -2 |  15.0% → 4.1% |   6 → 4 | `invokeStatic`     | `java.lang.invoke.DirectMethodHandle$Holder`     |
|     new |    +1 |   0.0% → 1.0% |   0 → 1 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder`     |
|     new |    +1 |   0.0% → 1.0% |   0 → 1 | `delegate`         | `java.lang.invoke.DelegatingMethodHandle$Holder` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

|  Change | Delta |             % | Samples | Callee      | Location                                    |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------------- |
| +152.9% |   +52 | 94.4% → 92.5% | 34 → 86 | `main`      | `org.renaissance.harness.RenaissanceSuite$` |
| +250.0% |    +5 |   5.6% → 7.5% |   2 → 7 | `loadClass` | `java.lang.ClassLoader`                     |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x000000d801004800`)

|  Change | Delta |      % | Samples | Callee | Location                                   |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------ |
| +158.3% |   +57 | 100.0% | 36 → 93 | `main` | `org.renaissance.harness.RenaissanceSuite` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % |   Samples | Callee    | Location                                               |
| ------: | ----: | ------------: | --------: | --------- | ------------------------------------------------------ |
|  +16.2% |   +54 | 98.5% → 98.2% | 334 → 388 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  +40.0% |    +2 |   1.5% → 1.8% |     5 → 7 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `put`     | `java.util.HashMap`                                    |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |              % |   Samples | Callee      | Location                                                  |
| -----: | ----: | -------------: | --------: | ----------- | --------------------------------------------------------- |
| +15.3% |   +51 | 100.0% → 99.2% | 334 → 385 | `invoke`    | `java.util.concurrent.ForkJoinTask`                       |
|    new |    +2 |    0.0% → 0.5% |     0 → 2 | `loadClass` | `java.lang.ClassLoader`                                   |
|    new |    +1 |    0.0% → 0.3% |     0 → 1 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee          | Location                                    |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------------- |
| +138.1% |   +29 | 61.8% → 58.1% | 21 → 50 | `runBenchmarks` | `org.renaissance.harness.RenaissanceSuite$` |
| +400.0% |    +8 |  5.9% → 11.6% |  2 → 10 | `<init>`        | `org.renaissance.harness.ConfigParser`      |
| +125.0% |    +5 | 11.8% → 10.5% |   4 → 9 | `<clinit>`      | `scala.Predef$`                             |
| +200.0% |    +4 |   5.9% → 7.0% |   2 → 6 | `parse`         | `org.renaissance.harness.ConfigParser`      |
| +100.0% |    +2 |   5.9% → 4.7% |   2 → 4 | `loadClass`     | `java.lang.ClassLoader`                     |

##### `runBenchmarks` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee            | Location                                    |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------------------------------- |
| +135.0% |   +27 | 95.2% → 94.0% | 20 → 47 | `foreach`         | `scala.collection.immutable.List`           |
| +100.0% |    +1 |   4.8% → 4.0% |   1 → 2 | `getVmStartNanos` | `org.renaissance.harness.RenaissanceSuite$` |
|     new |    +1 |   0.0% → 2.0% |   0 → 1 | `linkCallSite`    | `java.lang.invoke.MethodHandleNatives`      |

##### `runBenchmarks$$anonfun$1` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee             | Location                                  |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
| +143.8% |   +23 | 80.0% → 83.0% | 16 → 39 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |
| +100.0% |    +4 | 20.0% → 17.0% |   4 → 8 | `create`           | `org.renaissance.harness.ExecutionDriver` |

##### `applyVoid` (`org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000d80111ebb8`)

|  Change | Delta |      % | Samples | Callee                     | Location                                    |
| ------: | ----: | -----: | ------: | -------------------------- | ------------------------------------------- |
| +135.0% |   +27 | 100.0% | 20 → 47 | `runBenchmarks$$anonfun$1` | `org.renaissance.harness.RenaissanceSuite$` |

##### `setUpBeforeAll` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |             % | Samples | Callee         | Location                                                           |
| -----: | ----: | ------------: | ------: | -------------- | ------------------------------------------------------------------ |
|    new |   +15 |  0.0% → 42.9% |  0 → 15 | `toCsvRows`    | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |
| +70.0% |    +7 | 90.9% → 48.6% | 10 → 17 | `generateData` | `org.renaissance.jdk.concurrent.JavaKMeans`                        |
|    new |    +2 |   0.0% → 5.7% |   0 → 2 | `asScala`      | `scala.collection.convert.AsScalaExtensions$ListHasAsScala`        |

##### `executeBenchmark` (`org.renaissance.harness.ExecutionDriver`)

|  Change | Delta |             % | Samples | Callee             | Location                                  |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
| +218.2% |   +24 | 68.8% → 89.7% | 11 → 35 | `setUpBeforeAll`   | `org.renaissance.jdk.concurrent.FjKmeans` |
|  -20.0% |    -1 | 31.3% → 10.3% |   5 → 4 | `executeOperation` | `org.renaissance.harness.ExecutionDriver` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |             % |   Samples | Callee      | Location                                               |
| ------: | ----: | ------------: | --------: | ----------- | ------------------------------------------------------ |
|   +6.1% |   +21 | 99.4% → 99.2% | 344 → 365 | `invoke`    | `java.util.concurrent.ForkJoinTask`                    |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `<init>`    | `java.util.ArrayList`                                  |
|     new |    +1 |   0.0% → 0.3% |     0 → 1 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|     new |    +1 |   0.0% → 0.3% |     0 → 1 | `loadClass` | `java.lang.ClassLoader`                                |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8`)

| Change | Delta |      % |   Samples | Callee         | Location                                    |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------- |
|  +6.4% |   +22 | 100.0% | 346 → 368 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee               | Location    |
| ------: | ----: | -----: | ------: | -------------------- | ----------- |
| +230.0% |   +23 | 100.0% | 10 → 33 | `__psynch_mutexwait` | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +500.0% |   +20 | 50.0% → 85.7% |  4 → 24 | `ClassFileParser::ClassFileParser` | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                    | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------- | ----------- |
| +300.0% |   +18 | 100.0% → 92.3% |  6 → 24 | `KlassFactory::create_from_stream`        | `<unknown>` |
|     new |    +2 |    0.0% → 7.7% |   0 → 2 | `SystemDictionary::find_or_define_helper` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                        | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| +333.3% |   +20 | 100.0% |  6 → 26 | `SystemDictionary::resolve_class_from_stream` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                    | Location    |
| ------: | ----: | -----: | ------: | ------------------------- | ----------- |
| +333.3% |   +20 | 100.0% |  6 → 26 | `jvm_define_class_common` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                      | Location    |
| ------: | ----: | -----: | ------: | --------------------------- | ----------- |
| +333.3% |   +20 | 100.0% |  6 → 26 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `ClassFileParser::ClassFileParser` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| +800.0% |   +16 | 50.0% → 75.0% |  2 → 18 | `ClassFileParser::parse_stream`               | `<unknown>` |
| +400.0% |    +4 | 25.0% → 20.8% |   1 → 5 | `ClassFileParser::post_process_parsed_stream` | `<unknown>` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_interfaces`           | `<unknown>` |
|     new |    +1 |   0.0% → 4.2% |   0 → 1 | `ClassFileParser::parse_fields`               | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                  | Location    |
| ------: | ----: | -----: | ------: | ----------------------- | ----------- |
| +105.3% |   +20 | 100.0% | 19 → 39 | `PlatformMonitor::wait` | `<unknown>` |

##### `ClassFileParser::parse_stream` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                 | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------- | ----------- |
|     new |   +10 |   0.0% → 55.6% |  0 → 10 | `ClassFileParser::parse_methods`       | `<unknown>` |
| +200.0% |    +4 | 100.0% → 33.3% |   2 → 6 | `ClassFileParser::parse_constant_pool` | `<unknown>` |
|     new |    +2 |   0.0% → 11.1% |   0 → 2 | `ConstantPool::allocate`               | `<unknown>` |

##### `GenericWaitBarrier::Cell::wait` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                | Location    |
| ------: | ----: | -----: | ------: | --------------------- | ----------- |
| +250.0% |   +15 | 100.0% |  6 → 21 | `semaphore_wait_trap` | `<unknown>` |

##### `GenericWaitBarrier::wait` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +250.0% |   +15 | 100.0% |  6 → 21 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `SafepointSynchronize::block` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +250.0% |   +15 | 100.0% |  6 → 21 | `GenericWaitBarrier::wait` | `<unknown>` |

##### `SafepointMechanism::process` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                            | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------- | ----------- |
| +250.0% |   +15 | 85.7% → 100.0% |  6 → 21 | `SafepointSynchronize::block`     | `<unknown>` |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `HandshakeState::process_by_self` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +75.0% |   +12 | 100.0% | 16 → 28 | `Compilation::Compilation` | `<unknown>` |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|  Change | Delta |      % | Samples | Callee           | Location                           |
| ------: | ----: | -----: | ------: | ---------------- | ---------------------------------- |
| +158.3% |   +57 | 100.0% | 36 → 93 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|  Change | Delta |      % | Samples | Callee       | Location                                          |
| ------: | ----: | -----: | ------: | ------------ | ------------------------------------------------- |
| +158.3% |   +57 | 100.0% | 36 → 93 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invoke` (`java.lang.reflect.Method`)

|  Change | Delta |      % | Samples | Callee   | Location                                          |
| ------: | ----: | -----: | ------: | -------- | ------------------------------------------------- |
| +158.3% |   +57 | 100.0% | 36 → 93 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH`)

|  Change | Delta |              % | Samples | Callee         | Location                                             |
| ------: | ----: | -------------: | ------: | -------------- | ---------------------------------------------------- |
| +158.3% |   +57 | 97.3% → 100.0% | 36 → 93 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000d801004800` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |   Samples | Callee   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
|  +8.5% |   +49 | 100.0% | 578 → 627 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % | Samples | Callee | Location                   |
| -----: | ----: | -----: | ------: | ------ | -------------------------- |
| +89.1% |   +41 | 100.0% | 46 → 87 | `park` | `jdk.internal.misc.Unsafe` |

##### `doPrivileged` (`java.security.AccessController`)

|  Change | Delta |              % | Samples | Callee              | Location                          |
| ------: | ----: | -------------: | ------: | ------------------- | --------------------------------- |
| +261.5% |   +34 | 100.0% → 97.9% | 13 → 47 | `executePrivileged` | `java.security.AccessController`  |
|     new |    +1 |    0.0% → 2.1% |   0 → 1 | `doPrivileged`      | `java.security.AccessController`  |
|     new |    +1 |    0.0% → 2.1% |   0 → 1 | `getCallerClass`    | `jdk.internal.reflect.Reflection` |
|     new |    +1 |    0.0% → 2.1% |   0 → 1 | `createWrapper`     | `java.security.AccessController`  |

##### `executePrivileged` (`java.security.AccessController`)

|  Change | Delta |             % | Samples | Callee | Location                                                       |
| ------: | ----: | ------------: | ------: | ------ | -------------------------------------------------------------- |
| +241.7% |   +29 | 92.3% → 87.2% | 12 → 41 | `run`  | `java.net.URLClassLoader$1`                                    |
|     new |    +2 |   0.0% → 4.3% |   0 → 2 | `run`  | `java.time.zone.ZoneRulesProvider$1`                           |
|     new |    +1 |   0.0% → 2.1% |   0 → 1 | `run`  | `java.lang.management.ManagementFactory$PlatformMBeanFinder$1` |
|     new |    +1 |   0.0% → 2.1% |   0 → 1 | `run`  | `java.lang.ref.Finalizer$1`                                    |
|     new |    +1 |   0.0% → 2.1% |   0 → 1 | `run`  | `java.security.Security$$Lambda.0x80000000c`                   |

##### `loadClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Callee                             | Location                                          |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ------------------------------------------------- |
| +235.7% |   +33 | 93.3% → 97.9% | 14 → 47 | `loadClass`                        | `java.lang.ClassLoader`                           |
| +250.0% |   +30 | 80.0% → 87.5% | 12 → 42 | `findClass`                        | `java.net.URLClassLoader`                         |
|     new |    +2 |   0.0% → 4.2% |   0 → 2 | `monitorenter_nofpu Runtime1 stub` | `<unknown>`                                       |
|  -20.0% |    -1 |  33.3% → 8.3% |   5 → 4 | `loadClass`                        | `jdk.internal.loader.ClassLoaders$AppClassLoader` |

##### `findClass` (`java.net.URLClassLoader`)

|  Change | Delta |      % | Samples | Callee         | Location                         |
| ------: | ----: | -----: | ------: | -------------- | -------------------------------- |
| +250.0% |   +30 | 100.0% | 12 → 42 | `doPrivileged` | `java.security.AccessController` |

##### `foreach` (`scala.collection.immutable.List`)

|  Change | Delta |              % | Samples | Callee  | Location                                            |
| ------: | ----: | -------------: | ------: | ------- | --------------------------------------------------- |
| +135.0% |   +27 | 100.0% → 95.9% | 20 → 47 | `apply` | `scala.runtime.function.JProcedure1`                |
|     new |    +2 |    0.0% → 4.1% |   0 → 2 | `apply` | `org.renaissance.harness.RenaissanceSuite$$$Lambda` |

##### `defineClass` (`java.net.URLClassLoader`)

|  Change | Delta |             % | Samples | Callee                | Location                                       |
| ------: | ----: | ------------: | ------: | --------------------- | ---------------------------------------------- |
| +255.6% |   +23 | 90.0% → 82.1% |  9 → 32 | `defineClass`         | `java.security.SecureClassLoader`              |
| +350.0% |    +7 | 20.0% → 23.1% |   2 → 9 | `getBytes`            | `jdk.internal.loader.URLClassPath$JarLoader$2` |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `getManifest`         | `jdk.internal.loader.URLClassPath$JarLoader$2` |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `getAndVerifyPackage` | `java.net.URLClassLoader`                      |
|     new |    +1 |   0.0% → 2.6% |   0 → 1 | `addElapsedTimeFrom`  | `jdk.internal.perf.PerfCounter`                |

##### `run` (`java.net.URLClassLoader$1`)

|  Change | Delta |             % | Samples | Callee        | Location                    |
| ------: | ----: | ------------: | ------: | ------------- | --------------------------- |
| +290.0% |   +29 | 83.3% → 95.1% | 10 → 39 | `defineClass` | `java.net.URLClassLoader`   |
| +241.7% |   +29 |        100.0% | 12 → 41 | `run`         | `java.net.URLClassLoader$1` |

##### `apply` (`scala.runtime.function.JProcedure1`)

|  Change | Delta |           % | Samples | Callee      | Location                                                               |
| ------: | ----: | ----------: | ------: | ----------- | ---------------------------------------------------------------------- |
| +135.0% |   +27 |      100.0% | 20 → 47 | `applyVoid` | `org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000d80111ebb8` |
| +135.0% |   +27 |      100.0% | 20 → 47 | `apply`     | `scala.runtime.function.JProcedure1`                                   |
|     new |    +1 | 0.0% → 2.1% |   0 → 1 | `applyVoid` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000d8011a78b0`   |

##### `copyInto` (`java.util.stream.AbstractPipeline`)

|  Change | Delta |             % | Samples | Callee               | Location                                  |
| ------: | ----: | ------------: | ------: | -------------------- | ----------------------------------------- |
|     new |   +15 |  0.0% → 41.7% |  0 → 15 | `forEachRemaining`   | `java.util.Spliterators$ArraySpliterator` |
|  +70.0% |    +7 | 90.9% → 47.2% | 10 → 17 | `forEachRemaining`   | `java.util.Spliterator$OfInt`             |
| +100.0% |    +1 |   9.1% → 5.6% |   1 → 2 | `forEachRemaining`   | `java.util.Spliterator$OfDouble`          |
|     new |    +1 |   0.0% → 2.8% |   0 → 1 | `forEachRemaining`   | `java.util.HashMap$EntrySpliterator`      |
|     new |    +1 |   0.0% → 2.8% |   0 → 1 | `copyIntoWithCancel` | `java.util.stream.AbstractPipeline`       |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| +67.3% |   +37 | 77.5% → 74.2% | 55 → 92 | `C2Compiler::compile_method`  | `<unknown>` |
| +75.0% |   +12 | 22.5% → 22.6% | 16 → 28 | `Compiler::compile_method`    | `<unknown>` |
|    new |    +3 |   0.0% → 2.4% |   0 → 3 | `CompilationLog::log_compile` | `<unknown>` |
|    new |    +1 |   0.0% → 0.8% |   0 → 1 | `TraceTime::~TraceTime`       | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|  +80.0% |   +24 | 55.6% → 58.7% | 30 → 54 | `Compile::Code_Gen`                      | `<unknown>` |
|  +66.7% |   +10 | 27.8% → 27.2% | 15 → 25 | `Compile::Optimize`                      | `<unknown>` |
|     new |    +2 |   0.0% → 2.2% |   0 → 2 | `CallGenerator::for_inline`              | `<unknown>` |
| removed |    -1 |   1.9% → 0.0% |   1 → 0 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
|  +12.5% |    +1 |  14.8% → 9.8% |   8 → 9 | `ParseGenerator::generate`               | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee              | Location    |
| ------: | ----: | -------------: | ------: | ------------------- | ----------- |
|  +70.4% |   +38 | 98.2% → 100.0% | 54 → 92 | `Compile::Compile`  | `<unknown>` |
| removed |    -1 |    1.8% → 0.0% |   1 → 0 | `Compile::~Compile` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|  +93.8% |   +15 | 53.3% → 57.4% | 16 → 31 | `PhaseChaitin::Register_Allocate`    | `<unknown>` |
| +400.0% |    +8 |  6.7% → 18.5% |  2 → 10 | `PhaseOutput::Output`                | `<unknown>` |
| +166.7% |    +5 | 10.0% → 14.8% |   3 → 8 | `Matcher::match`                     | `<unknown>` |
| removed |    -2 |   6.7% → 0.0% |   2 → 0 | `PhaseOutput::install_code`          | `<unknown>` |
| removed |    -1 |   3.3% → 0.0% |   1 → 0 | `PhaseBlockLayout::PhaseBlockLayout` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

| Change | Delta |      % | Samples | Callee          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| +94.7% |   +18 | 100.0% | 19 → 37 | `Monitor::wait` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| +133.3% |    +4 | 18.8% → 22.6% |   3 → 7 | `PhaseChaitin::build_ifg_physical`         | `<unknown>` |
| +400.0% |    +4 |  6.3% → 16.1% |   1 → 5 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
|     new |    +3 |   0.0% → 9.7% |   0 → 3 | `PhaseChaitin::gather_lrg_masks`           | `<unknown>` |
| removed |    -2 |  12.5% → 0.0% |   2 → 0 | `PhaseChaitin::Select`                     | `<unknown>` |
|  +25.0% |    +1 | 25.0% → 16.1% |   4 → 5 | `PhaseChaitin::Split`                      | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| +266.7% |    +8 | 20.0% → 40.7% |  3 → 11 | `Compilation::emit_lir`        | `<unknown>` |
|  +42.9% |    +3 | 46.7% → 37.0% |  7 → 10 | `Compilation::build_hir`       | `<unknown>` |
|  +50.0% |    +2 | 26.7% → 22.2% |   4 → 6 | `Compilation::emit_code_body`  | `<unknown>` |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +80.0% |   +12 | 93.8% → 96.4% | 15 → 27 | `Compilation::compile_java_method` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +75.0% |   +12 | 100.0% | 16 → 28 | `Compilation::compile_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
| +100.0% |    +2 | 13.3% → 16.0% |   2 → 4 | `ShenandoahBarrierSetC2::expand_barriers` | `<unknown>` |
|     new |    +2 |   0.0% → 8.0% |   0 → 2 | `PhaseCCP::do_transform`                  | `<unknown>` |
|     new |    +2 |   0.0% → 8.0% |   0 → 2 | `PhaseIterGVN::optimize`                  | `<unknown>` |
|  +20.0% |    +1 | 33.3% → 24.0% |   5 → 6 | `PhaseIdealLoop::optimize`                | `<unknown>` |
|     new |    +1 |   0.0% → 4.0% |   0 → 1 | `Compile::remove_speculative_types`       | `<unknown>` |

##### `PhaseOutput::Output` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                              | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
| +100.0% |    +2 | 100.0% → 40.0% |   2 → 4 | `Scheduling::DoScheduling`          | `<unknown>` |
|     new |    +2 |   0.0% → 20.0% |   0 → 2 | `PhaseOutput::fill_buffer`          | `<unknown>` |
|     new |    +2 |   0.0% → 20.0% |   0 → 2 | `PhaseOutput::BuildOopMaps`         | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `PhaseOutput::estimate_buffer_size` | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `PhaseOutput::init_buffer`          | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| +250.0% |    +5 | 66.7% → 63.6% |   2 → 7 | `LinearScan::do_linear_scan` | `<unknown>` |
| +300.0% |    +3 | 33.3% → 36.4% |   1 → 4 | `BlockList::iterate_forward` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `AndINode::Opcode`       | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `TypeAryPtr::add_offset` | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `Node::replace_edge`     | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `AddPNode::Identity`     | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `LoadNode::Ideal`        | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                 | Location    |
| ------: | ----: | -------------: | ------: | ---------------------- | ----------- |
| +133.3% |    +4 | 100.0% → 87.5% |   3 → 7 | `Matcher::xform`       | `<unknown>` |
|     new |    +1 |   0.0% → 12.5% |   0 → 1 | `Matcher::find_shared` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| +300.0% |    +3 | 50.0% → 57.1% |   1 → 4 | `LinearScan::allocate_registers` | `<unknown>` |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `LinearScan::resolve_data_flow`  | `<unknown>` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `LinearScan::build_intervals`    | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `LinearScan::assign_reg_num`     | `<unknown>` |

##### `CompileBroker::possibly_add_compiler_threads` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `CompileBroker::make_thread`          | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `LIR_Assembler::emit_lir_list` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `LIR_Assembler::cmove`             | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `LIR_Assembler::emit_profile_call` | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `LIR_Assembler::const2reg`         | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseChaitin::raise_pressure` | `<unknown>` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `MachNode::rematerialize`      | `<unknown>` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `Node::rematerialize`          | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array<ShenandoahMarkRefsClosure>` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                             | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `void ShenandoahMark::mark_through_ref<narrowOop>` | `<unknown>` |

##### `ShenandoahCompiledICProtectionBehaviour::lock` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `ShenandoahReentrantLock::lock` | `<unknown>` |

##### `ShenandoahCodeRoots::unlink` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `WorkerThreads::run_task` | `<unknown>` |

##### `ShenandoahUnload::unload` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahCodeRoots::unlink` | `<unknown>` |

##### `ShenandoahConcurrentGC::entry_class_unloading` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahUnload::unload` | `<unknown>` |

##### `ShenandoahHeapRegion::make_uncommitted` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `os::pd_uncommit_memory` | `<unknown>` |

##### `ShenandoahHeap::op_uncommit` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahHeapRegion::make_uncommitted` | `<unknown>` |

##### `ShenandoahHeap::entry_uncommit` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ShenandoahHeap::op_uncommit` | `<unknown>` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % |   Samples | Callee    | Location            |
| -----: | ----: | ------------: | --------: | --------- | ------------------- |
| -66.9% |  -210 | 97.5% → 95.4% | 314 → 104 | `forEach` | `java.util.HashMap` |
| -33.3% |    -2 |   1.9% → 3.7% |     6 → 4 | `<init>`  | `java.util.HashMap` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Callee           | Location                                                   |
| -----: | ----: | -----: | --------: | ---------------- | ---------------------------------------------------------- |
| -66.4% |  -213 | 100.0% | 321 → 108 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| -66.4% |  -213 | 100.0% | 321 → 108 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |              % |   Samples | Callee          | Location            |
| ------: | ----: | -------------: | --------: | --------------- | ------------------- |
|  -67.6% |  -211 | 99.7% → 100.0% | 312 → 101 | `merge`         | `java.util.HashMap` |
| removed |    -1 |    0.3% → 0.0% |     1 → 0 | `SafepointBlob` | `<unknown>`         |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628`)

| Change | Delta |      % |   Samples | Callee           | Location                                    |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------- |
| -67.7% |  -212 | 100.0% | 313 → 101 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `merge` (`java.util.HashMap`)

|  Change | Delta |             % |  Samples | Callee                                  | Location                                            |
| ------: | ----: | ------------: | -------: | --------------------------------------- | --------------------------------------------------- |
|  -62.9% |  -112 | 57.1% → 65.3% | 178 → 66 | `apply`                                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |
|  -87.9% |   -94 | 34.3% → 12.9% | 107 → 13 | `zero_blocks`                           | `<unknown>`                                         |
|  -36.8% |    -7 |  6.1% → 11.9% |  19 → 12 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`                                         |
| removed |    -1 |   0.3% → 0.0% |    1 → 0 | `hash`                                  | `java.util.HashMap`                                 |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |             % |   Samples | Callee   | Location                                                               |
| -----: | ----: | ------------: | --------: | -------- | ---------------------------------------------------------------------- |
| -67.7% |  -212 | 99.7% → 97.1% | 313 → 101 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |              % |       Samples | Callee    | Location                                      |
| ------: | ----: | -------------: | ------------: | --------- | --------------------------------------------- |
|   -5.7% |  -125 | 99.9% → 100.0% | 2,203 → 2,078 | `doExec`  | `java.util.concurrent.ForkJoinTask`           |
| removed |    -1 |   <0.1% → 0.0% |         1 → 0 | `tryPoll` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |       Samples | Callee    | Location                                            |
| -----: | ----: | ------------: | ------------: | --------- | --------------------------------------------------- |
|  -5.4% |  -118 | 99.4% → 99.7% | 2,190 → 2,072 | `exec`    | `java.util.concurrent.RecursiveTask`                |
|  +6.4% |   +22 | 15.7% → 17.7% |     346 → 368 | `exec`    | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
| -70.0% |   -14 |   0.9% → 0.3% |        20 → 6 | `setDone` | `java.util.concurrent.ForkJoinTask`                 |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |       Samples | Callee                           | Location                                      |
| ------: | ----: | ------------: | ------------: | -------------------------------- | --------------------------------------------- |
|   -5.8% |  -127 | 99.4% → 99.0% | 2,205 → 2,078 | `topLevelExec`                   | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  -72.7% |    -8 |   0.5% → 0.1% |        11 → 3 | `signalWork`                     | `java.util.concurrent.ForkJoinPool`           |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `counter_overflow Runtime1 stub` | `<unknown>`                                   |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `UncommonTrapBlob`               | `<unknown>`                                   |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |              % |       Samples | Callee    | Location                                               |
| -----: | ----: | -------------: | ------------: | --------- | ------------------------------------------------------ |
|  -5.3% |  -116 | 99.9% → 100.0% | 2,188 → 2,072 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |             % |       Samples | Callee            | Location                                                   |
| -----: | ----: | ------------: | ------------: | ----------------- | ---------------------------------------------------------- |
| -66.4% |  -213 |  14.7% → 5.2% |     321 → 108 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +6.9% |   +68 | 45.2% → 51.0% |   989 → 1,057 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +11.1% |   +61 | 25.0% → 29.4% |     548 → 609 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +17.1% |   +58 | 15.5% → 19.2% |     339 → 397 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|  -1.8% |   -37 | 94.2% → 97.7% | 2,061 → 2,024 | `join`            | `java.util.concurrent.ForkJoinTask`                        |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % | Samples | Callee   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
| -62.9% |   -56 |         50.0% | 89 → 33 | `addAll` | `java.util.ArrayList` |
| -62.5% |   -55 | 49.4% → 50.0% | 88 → 33 | `<init>` | `java.util.ArrayList` |

##### `copyOf` (`java.util.Arrays`)

| Change | Delta |             % |  Samples | Callee                                  | Location    |
| -----: | ----: | ------------: | -------: | --------------------------------------- | ----------- |
| -69.8% |   -97 | 85.8% → 76.4% | 139 → 42 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |
| -57.1% |   -12 | 13.0% → 16.4% |   21 → 9 | `_new_array_Java`                       | `<unknown>` |
|    new |    +2 |   0.0% → 3.6% |    0 → 2 | `zero_blocks`                           | `<unknown>` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

| Change | Delta |             % |  Samples | Callee                  | Location                                    |
| -----: | ----: | ------------: | -------: | ----------------------- | ------------------------------------------- |
| -62.9% |  -112 | 94.7% → 80.5% | 178 → 66 | `lambda$merge$6`        | `org.renaissance.jdk.concurrent.JavaKMeans` |
| +60.0% |    +6 |  5.3% → 19.5% |  10 → 16 | `lambda$generateData$5` | `org.renaissance.jdk.concurrent.JavaKMeans` |
| +50.0% |    +2 |   2.1% → 7.3% |    4 → 6 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % |   Samples | Callee          | Location                            |
| -----: | ----: | ------------: | --------: | --------------- | ----------------------------------- |
| -21.9% |  -104 | 98.5% → 98.7% | 475 → 371 | `doExec`        | `java.util.concurrent.ForkJoinTask` |
| +33.3% |    +1 |   0.6% → 1.1% |     3 → 4 | `tryCompensate` | `java.util.concurrent.ForkJoinPool` |

##### `toArray` (`java.util.ArrayList`)

|  Change | Delta |             % |  Samples | Callee                                           | Location           |
| ------: | ----: | ------------: | -------: | ------------------------------------------------ | ------------------ |
|  -68.9% |  -104 | 99.3% → 97.9% | 151 → 47 | `copyOf`                                         | `java.util.Arrays` |
| removed |    -1 |   0.7% → 0.0% |    1 → 0 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`        |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee               | Location    |
| -----: | ----: | ------------: | -------: | -------------------- | ----------- |
| -63.2% |   -96 | 93.8% → 93.3% | 152 → 56 | `forward_copy_longs` | `<unknown>` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % |  Samples | Callee               | Location                           |
| ------: | ----: | ------------: | -------: | -------------------- | ---------------------------------- |
|  -30.3% |   -40 | 39.5% → 33.5% | 132 → 92 | `add`                | `java.util.ArrayList`              |
|  -22.5% |   -23 | 30.5% → 28.7% | 102 → 79 | `computeIfAbsent`    | `java.util.HashMap`                |
|   +5.0% |    +1 |   6.0% → 7.6% |  20 → 21 | `get`                | `java.util.ArrayList`              |
| removed |    -1 |   0.3% → 0.0% |    1 → 0 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |
| removed |    -1 |   0.3% → 0.0% |    1 → 0 | `SafepointBlob`      | `<unknown>`                        |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |            % | Samples | Callee               | Location    |
| ------: | ----: | -----------: | ------: | -------------------- | ----------- |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `_new_instance_Java` | `<unknown>` |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |            % | Samples | Callee      | Location                |
| ------: | ----: | -----------: | ------: | ----------- | ----------------------- |
| removed |    -4 | 80.0% → 0.0% |   4 → 0 | `<clinit>`  | `scala.Predef$`         |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `loadClass` | `java.lang.ClassLoader` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |            % | Samples | Callee               | Location    |
| ------: | ----: | -----------: | ------: | -------------------- | ----------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `_new_instance_Java` | `<unknown>` |

##### `lambda$createScratchDirectory$1` (`org.renaissance.core.DirUtils`)

|  Change | Delta |             % | Samples | Callee         | Location                               |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `linkCallSite` | `java.lang.invoke.MethodHandleNatives` |

##### `run` (`org.renaissance.core.DirUtils$$Lambda.0x000000f001003a68`)

|  Change | Delta |             % | Samples | Callee                            | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------------- | ------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `lambda$createScratchDirectory$1` | `org.renaissance.core.DirUtils` |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

|  Change | Delta |             % | Samples | Callee                      | Location                                                             |
| ------: | ----: | ------------: | ------: | --------------------------- | -------------------------------------------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `run`                       | `org.renaissance.jdk.concurrent.FjKmeans`                            |
|     new |    +2 |  0.0% → 50.0% |   0 → 2 | `validate`                  | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000d8011a6690` |
|     new |    +2 |  0.0% → 50.0% |   0 → 2 | `notifyAfterOperationSetUp` | `org.renaissance.harness.EventDispatcher`                            |

##### `$init$` (`scopt.platform$PlatformReadInstances`)

|  Change | Delta |             % | Samples | Callee                     | Location                               |
| ------: | ----: | ------------: | ------: | -------------------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `linkMethodHandleConstant` | `java.lang.invoke.MethodHandleNatives` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Callee           | Location                                                  |
| -----: | ----: | -----: | ------: | ---------------- | --------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `add`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| -50.0% |    -1 | 100.0% |   2 → 1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `hasConfiguration` (`org.renaissance.core.BenchmarkDescriptor`)

|  Change | Delta |             % | Samples | Callee         | Location                               |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `linkCallSite` | `java.lang.invoke.MethodHandleNatives` |

##### `getLogLevel` (`org.renaissance.core.Logging`)

|  Change | Delta |             % | Samples | Callee  | Location                  |
| ------: | ----: | ------------: | ------: | ------- | ------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `parse` | `java.util.logging.Level` |

##### `os::naked_short_sleep` (`<unknown>`)

| Change | Delta |      % | Samples | Callee             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -58.6% |   -41 | 100.0% | 70 → 29 | `__semwait_signal` | `<unknown>` |

##### `ConcurrentGCThread::run` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                 | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| -57.1% |   -40 | 100.0% | 70 → 30 | `ShenandoahControlThread::run_service` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                  | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------- | ----------- |
|  -78.0% |   -32 | 95.3% → 100.0% |  41 → 9 | `__psynch_cvsignal`                     | `<unknown>` |
| removed |    -1 |    2.3% → 0.0% |   1 → 0 | `ThreadsListHandle::~ThreadsListHandle` | `<unknown>` |

##### `WatcherThread::run` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                         | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------------- | ----------- |
|  -79.2% |   -19 | 88.9% → 100.0% |  24 → 5 | `WatcherThread::sleep`                         | `<unknown>` |
| removed |    -2 |    7.4% → 0.0% |   2 → 0 | `PeriodicTask::real_time_tick`                 | `<unknown>` |
| removed |    -1 |    3.7% → 0.0% |   1 → 0 | `ShenandoahMonitoringSupport::update_counters` | `<unknown>` |

##### `WatcherThread::sleep` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                  | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------- | ----------- |
| -79.2% |   -19 | 100.0% |  24 → 5 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                  | Location    |
| -----: | ----: | -----: | ------: | ----------------------- | ----------- |
| -64.3% |   -18 | 100.0% | 28 → 10 | `PlatformMonitor::wait` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                              | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
|  -33.3% |    -6 | 25.7% → 23.1% | 18 → 12 | `ShenandoahUpdateHeapRefsTask<true>::work`          | `<unknown>` |
|  -15.8% |    -6 | 54.3% → 61.5% | 38 → 32 | `ShenandoahConcurrentMarkingTask::work`             | `<unknown>` |
| removed |    -4 |   5.7% → 0.0% |   4 → 0 | `ShenandoahConcurrentWeakRootsEvacUpdateTask::work` | `<unknown>` |
|  -66.7% |    -2 |   4.3% → 1.9% |   3 → 1 | `ShenandoahConcurrentNMethodIterator::nmethods_do`  | `<unknown>` |
|  -33.3% |    -2 |   8.6% → 7.7% |   6 → 4 | `ShenandoahEvacuationTask::work`                    | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
|  -76.9% |   -10 | 56.5% → 30.0% |  13 → 3 | `__bzero`                                     | `<unknown>` |
| removed |    -2 |   8.7% → 0.0% |   2 → 0 | `ObjAllocator::initialize`                    | `<unknown>` |
| removed |    -2 |   8.7% → 0.0% |   2 → 0 | `ObjArrayAllocator::initialize`               | `<unknown>` |
|     new |    +2 |  0.0% → 20.0% |   0 → 2 | `MemAllocator::Allocation::notify_allocation` | `<unknown>` |
| removed |    -1 |   4.3% → 0.0% |   1 → 0 | `_platform_memset`                            | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                 | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------- | ----------- |
|  -55.0% |   -11 | 90.9% → 100.0% |  20 → 9 | `CollectedHeap::array_allocate`        | `<unknown>` |
| removed |    -2 |    9.1% → 0.0% |   2 → 0 | `Klass::check_array_allocation_length` | `<unknown>` |

##### `CollectedHeap::array_allocate` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                          | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------- | ----------- |
|  -55.0% |   -11 | 95.2% → 100.0% |  20 → 9 | `MemAllocator::allocate`        | `<unknown>` |
| removed |    -1 |    4.8% → 0.0% |   1 → 0 | `ObjArrayAllocator::initialize` | `<unknown>` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -57.1% |   -12 | 100.0% |  21 → 9 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `_new_array_Java` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -57.1% |   -12 | 100.0% |  21 → 9 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|  Change | Delta |              % |   Samples | Callee                                  | Location    |
| ------: | ----: | -------------: | --------: | --------------------------------------- | ----------- |
|   -1.5% |    -4 | 99.6% → 100.0% | 264 → 260 | `Thread::call_run`                      | `<unknown>` |
| removed |    -1 |    0.4% → 0.0% |     1 → 0 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |              % | Samples | Callee               | Location    |
| -----: | ----: | -------------: | ------: | -------------------- | ----------- |
| -23.1% |    -3 | 86.7% → 100.0% | 13 → 10 | `forward_copy_longs` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee                          | Location    |
| -----: | ----: | ------------: | -------: | ------------------------------- | ----------- |
| +86.8% |   +79 | 34.5% → 65.4% | 91 → 170 | `JavaThread::thread_main_inner` | `<unknown>` |
| -57.1% |   -40 | 26.5% → 11.5% |  70 → 30 | `ConcurrentGCThread::run`       | `<unknown>` |
| -81.5% |   -22 |  10.2% → 1.9% |   27 → 5 | `WatcherThread::run`            | `<unknown>` |
| -25.7% |   -18 | 26.5% → 20.0% |  70 → 52 | `WorkerThread::run`             | `<unknown>` |
| -60.0% |    -3 |   1.9% → 0.8% |    5 → 2 | `VMThread::run`                 | `<unknown>` |

##### `<init>` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Callee                                   | Location                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | -------------------------- |
|  -64.0% |   -55 | 96.6% → 93.9% | 86 → 31 | `toArray`                                | `java.util.ArrayList`      |
| removed |    -1 |   1.1% → 0.0% |   1 → 0 | `getClass`                               | `java.lang.Object`         |
| removed |    -1 |   1.1% → 0.0% |   1 → 0 | `toArray`                                | `java.util.HashMap$KeySet` |
|     new |    +1 |   0.0% → 3.0% |   0 → 1 | `zero_blocks`                            | `<unknown>`                |
|     new |    +1 |   0.0% → 3.0% |   0 → 1 | `InterpreterRuntime::resolve_from_cache` | `<unknown>`                |

##### `addAll` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Callee                           | Location              |
| -----: | ----: | ------------: | ------: | -------------------------------- | --------------------- |
| -74.2% |   -49 | 74.2% → 51.5% | 66 → 17 | `toArray`                        | `java.util.ArrayList` |
| -33.3% |    -5 | 16.9% → 30.3% | 15 → 10 | `arrayof_oop_disjoint_arraycopy` | `<unknown>`           |
| -25.0% |    -2 |  9.0% → 18.2% |   8 → 6 | `grow`                           | `java.util.ArrayList` |

##### `add` (`java.util.ArrayList`)

| Change | Delta |             % |  Samples | Callee | Location              |
| -----: | ----: | ------------: | -------: | ------ | --------------------- |
| -30.2% |   -39 | 97.7% → 96.8% | 129 → 90 | `add`  | `java.util.ArrayList` |
| +16.1% |   +10 | 47.0% → 77.4% |  62 → 72 | `grow` | `java.util.ArrayList` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |       Samples | Callee                     | Location                                      |
| -----: | ----: | ------------: | ------------: | -------------------------- | --------------------------------------------- |
| -22.0% |  -106 | 23.4% → 18.6% |     482 → 376 | `helpJoin`                 | `java.util.concurrent.ForkJoinPool`           |
|  -1.6% |   -32 | 94.6% → 94.8% | 1,950 → 1,918 | `tryRemoveAndExec`         | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  -5.3% |   -14 | 12.9% → 12.5% |     266 → 252 | `park`                     | `java.util.concurrent.locks.LockSupport`      |
|    new |    +1 |  0.0% → <0.1% |         0 → 1 | `resolve_opt_virtual_call` | `<unknown>`                                   |
|    new |    +1 |  0.0% → <0.1% |         0 → 1 | `wrong_method_stub`        | `<unknown>`                                   |

##### `join` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |            % |       Samples | Callee         | Location                             |
| -----: | ----: | -----------: | ------------: | -------------- | ------------------------------------ |
|  -1.8% |   -37 |       100.0% | 2,061 → 2,024 | `awaitDone`    | `java.util.concurrent.ForkJoinTask`  |
| -50.0% |    -1 | 0.1% → <0.1% |         2 → 1 | `getRawResult` | `java.util.concurrent.RecursiveTask` |

##### `unpark` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % | Samples | Callee                                                 | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ | ----------- |
|  -79.1% |   -34 | 97.7% → 90.0% |  43 → 9 | `Unsafe_Unpark`                                        | `<unknown>` |
| removed |    -1 |   2.3% → 0.0% |   1 → 0 | `oopDesc::address_field_acquire`                       | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `JavaThread::check_special_condition_for_native_trans` | `<unknown>` |

##### `unpark` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % | Samples | Callee   | Location                   |
| -----: | ----: | -----: | ------: | -------- | -------------------------- |
| -77.3% |   -34 | 100.0% | 44 → 10 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |              % |       Samples | Callee              | Location                            |
| -----: | ----: | -------------: | ------------: | ------------------- | ----------------------------------- |
|  -1.7% |   -33 | 100.0% → 99.9% | 1,950 → 1,917 | `doExec`            | `java.util.concurrent.ForkJoinTask` |
|    new |    +1 |    0.0% → 0.1% |         0 → 1 | `wrong_method_stub` | `<unknown>`                         |

##### `computeIfAbsent` (`java.util.HashMap`)

|  Change | Delta |           % | Samples | Callee                 | Location            |
| ------: | ----: | ----------: | ------: | ---------------------- | ------------------- |
|  -70.0% |    -7 | 9.8% → 3.8% |  10 → 3 | `hash`                 | `java.util.HashMap` |
| removed |    -4 | 3.9% → 0.0% |   4 → 0 | `newNode`              | `java.util.HashMap` |
| removed |    -1 | 1.0% → 0.0% |   1 → 0 | `resolve_virtual_call` | `<unknown>`         |

##### `signalWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Callee   | Location                                 |
| -----: | ----: | -----: | ------: | -------- | ---------------------------------------- |
| -83.3% |   -20 | 100.0% |  24 → 4 | `unpark` | `java.util.concurrent.locks.LockSupport` |

##### `setDone` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |              % | Samples | Callee                  | Location                            |
| ------: | ----: | -------------: | ------: | ----------------------- | ----------------------------------- |
|  -64.7% |   -11 | 85.0% → 100.0% |  17 → 6 | `signalWaiters`         | `java.util.concurrent.ForkJoinTask` |
| removed |    -3 |   15.0% → 0.0% |   3 → 0 | `getAndBitwiseOrStatus` | `java.util.concurrent.ForkJoinTask` |

##### `PhaseChaitin::Select` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                     | Location    |
| ------: | ----: | -----------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseChaitin::bias_color` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|  -50.0% |    -2 | 80.0% → 66.7% |   4 → 2 | `GraphBuilder::try_inline`      | `<unknown>` |
|     new |    +2 |  0.0% → 66.7% |   0 → 2 | `ciBytecodeStream::get_method`  | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `ciMethod::resolve_invoke`      | `<unknown>` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `GraphBuilder::append_with_bci` | `<unknown>` |

##### `PhaseIdealLoop::compute_lca_of_uses` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                               | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` | `<unknown>` |

##### `GraphBuilder::try_inline_full` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                             | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
|  -33.3% |    -1 | 75.0% → 100.0% |   3 → 2 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `ciMethod::ensure_method_data`     | `<unknown>` |

##### `GraphBuilder::try_inline` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `ciMethod::ensure_method_data` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Method::build_profiling_method_data` | `<unknown>` |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ciMethod::ensure_method_data`        | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks_post` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                 | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::try_sink_out_of_loop` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseIdealLoop::split_if_with_blocks_post` | `<unknown>` |

##### `ciEnv::register_method` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                  | Location    |
| ------: | ----: | -----------: | ------: | ----------------------- | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `CodeBuffer::free_blob` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `Mutex::lock`           | `<unknown>` |

##### `PhaseOutput::install_code` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ciEnv::register_method` | `<unknown>` |

##### `PhaseRemoveUseless::PhaseRemoveUseless` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compile::disconnect_useless_nodes` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `Goto::Goto`                                | `<unknown>` |
|  -20.0% |    -1 | 83.3% → 80.0% |   5 → 4 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `ValueMap::kill_all`                        | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                          | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------- | ----------- |
|  -40.0% |    -2 | 100.0% → 75.0% |   5 → 3 | `GraphBuilder::invoke`          | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `GraphBuilder::append_with_bci` | `<unknown>` |
|     new |    +1 |   0.0% → 25.0% |   0 → 1 | `BlockBegin::try_merge`         | `<unknown>` |

##### `MacroAssembler::load_klass` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MacroAssembler::decode_klass_not_null` | `<unknown>` |

##### `LIR_Assembler::emit_typecheck_helper` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MacroAssembler::load_klass` | `<unknown>` |

##### `ShenandoahControlThread::run_service` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| -59.4% |   -41 | 98.6% → 93.3% | 69 → 28 | `os::naked_short_sleep`          | `<unknown>` |
|    new |    +1 |   0.0% → 3.3% |   0 → 1 | `ShenandoahHeap::entry_uncommit` | `<unknown>` |

##### `void ShenandoahMark::do_chunked_array_start<ShenandoahMarkRefsClosure>` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                             | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| -55.6% |    -5 | 69.2% → 80.0% |   9 → 4 | `void ShenandoahMark::mark_through_ref<narrowOop>` | `<unknown>` |

##### `ShenandoahConcurrentNMethodIterator::nmethods_do` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                        | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -3 |   42.9% → 0.0% |   3 → 0 | `nmethod::is_unloading`                       | `<unknown>` |
|  -66.7% |    -2 | 42.9% → 100.0% |   3 → 1 | `ShenandoahNMethodUnlinkClosure::do_nmethod`  | `<unknown>` |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `ShenandoahIsNMethodAliveClosure::do_nmethod` | `<unknown>` |

##### `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                                                          | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
|  -29.4% |    -5 | 94.4% → 100.0% | 17 → 12 | `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>`     | `<unknown>` |
| removed |    -1 |    5.6% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `ShenandoahUpdateHeapRefsTask<true>::work` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| -33.3% |    -6 | 100.0% | 18 → 12 | `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` | `<unknown>` |

##### `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                                                    | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -4 |   10.5% → 0.0% |   4 → 0 | `void OopOopIterateDispatch<ShenandoahMarkRefsClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|   -3.0% |    -1 | 86.8% → 100.0% | 33 → 32 | `void ShenandoahMark::mark_loop_work<ShenandoahMarkRefsClosure, true, (StringDedupMode)0>`                | `<unknown>` |
| removed |    -1 |    2.6% → 0.0% |   1 → 0 | `ShenandoahMark::count_liveness`                                                                          | `<unknown>` |

##### `ShenandoahConcurrentMarkingTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                             | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------ | ----------- |
| -15.8% |    -6 | 100.0% | 38 → 32 | `void ShenandoahMark::mark_loop_prework<true, (StringDedupMode)0>` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                          | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| -61.5% |    -8 | 76.5% → 41.7% |  13 → 5 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
| -33.3% |    -1 | 17.6% → 16.7% |   3 → 2 | `ShenandoahMarkBitMap::get_next_marked_addr`                                                                    | `<unknown>` |

##### `ShenandoahConcurrentWeakRootsEvacUpdateTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ShenandoahConcurrentNMethodIterator::nmethods_do` | `<unknown>` |

##### `ShenandoahIsUnloadingBehaviour::has_dead_oop` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                          | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ShenandoahReentrantLock::lock` | `<unknown>` |

##### `ShenandoahNMethodUnlinkClosure::do_nmethod` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `sys_icache_invalidate`        | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `nmethod::fix_oop_relocations` | `<unknown>` |

##### `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
| +100.0% |    +1 | 16.7% → 50.0% |   1 → 2 | `ShenandoahHeap::evacuate_object`            | `<unknown>` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `_tlv_get_addr`                              | `<unknown>` |
|  -50.0% |    -1 | 33.3% → 25.0% |   2 → 1 | `ShenandoahMarkBitMap::get_next_marked_addr` | `<unknown>` |

##### `ShenandoahEvacuationTask::do_work` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                                                        | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `void ShenandoahHeap::marked_object_iterate<ShenandoahConcurrentEvacuateRegionObjectClosure>` | `<unknown>` |

##### `ShenandoahEvacuationTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `ShenandoahEvacuationTask::do_work` | `<unknown>` |

##### `ShenandoahHeap::allocate_memory` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                               | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `ShenandoahFreeSet::allocate_single` | `<unknown>` |

##### `ShenandoahHeap::allocate_new_tlab` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `ShenandoahHeap::allocate_memory` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|  Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +17.5% |   +75 | 14.2% → 16.3% | 429 → 504 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  +95.5% |   +42 |   1.5% → 2.8% |   44 → 86 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +86.0% |   +37 |   1.4% → 2.6% |   43 → 80 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +92.1% |   +35 |   1.3% → 2.4% |   38 → 73 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +103.8% |   +27 |   0.9% → 1.7% |   26 → 53 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  +64.9% |   +24 |   1.2% → 2.0% |   37 → 61 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  +84.2% |   +16 |   0.6% → 1.1% |   19 → 35 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  +88.9% |   +16 |   0.6% → 1.1% |   18 → 34 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| +100.0% |   +14 |   0.5% → 0.9% |   14 → 28 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +200.0% |   +14 |   0.2% → 0.7% |    7 → 21 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| +700.0% |   +14 |   0.1% → 0.5% |    2 → 16 | `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +216.7% |   +13 |   0.2% → 0.6% |    6 → 19 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                 |
|  +31.4% |   +11 |   1.2% → 1.5% |   35 → 46 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +550.0% |   +11 |   0.1% → 0.4% |    2 → 13 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| +166.7% |   +10 |   0.2% → 0.5% |    6 → 16 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +500.0% |   +10 |   0.1% → 0.4% |    2 → 12 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                |
|  +50.0% |    +9 |   0.6% → 0.9% |   18 → 27 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +90.0% |    +9 |   0.3% → 0.6% |   10 → 19 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +25.8% |    +8 |   1.0% → 1.3% |   31 → 39 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +800.0% |    +8 |  <0.1% → 0.3% |     1 → 9 | `grow` (`java.util.ArrayList`) ← `grow` ← `add` ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |            % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -59.4% |   -41 |  2.3% → 0.9% | 69 → 28 | `__semwait_signal` ← `os::naked_short_sleep` ← `ShenandoahControlThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -87.5% |   -21 |  0.8% → 0.1% |  24 → 3 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -95.2% |   -20 | 0.7% → <0.1% |  21 → 1 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -79.2% |   -19 |  0.8% → 0.2% |  24 → 5 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait_without_safepoint_check` ← `WatcherThread::sleep` ← `WatcherThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -84.2% |   -16 |  0.6% → 0.1% |  19 → 3 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -60.0% |   -15 |  0.8% → 0.3% | 25 → 10 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                         |
| removed |   -11 |  0.4% → 0.0% |  11 → 0 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186550`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -71.4% |   -10 |  0.5% → 0.1% |  14 → 4 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000d8011a3628`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |    -9 |  0.3% → 0.0% |   9 → 0 | `zero_blocks` ← `grow` (`java.util.ArrayList`) ← `grow` ← `add` ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  -90.0% |    -9 | 0.3% → <0.1% |  10 → 1 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -69.2% |    -9 |  0.4% → 0.1% |  13 → 4 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                          |
|  -66.7% |    -8 |  0.4% → 0.1% |  12 → 4 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -11.8% |    -8 |  2.2% → 1.9% | 68 → 60 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -80.0% |    -8 |  0.3% → 0.1% |  10 → 2 | `add` (`java.util.ArrayList`) ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -88.9% |    -8 | 0.3% → <0.1% |   9 → 1 | `__psynch_cvsignal` ← `Unsafe_Unpark` ← `unpark` (`jdk.internal.misc.Unsafe`) ← `unpark` (`java.util.concurrent.locks.LockSupport`) ← `signalWork` (`java.util.concurrent.ForkJoinPool`) ← `push` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `fork` (`java.util.concurrent.ForkJoinTask`) ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -72.7% |    -8 |  0.4% → 0.1% |  11 → 3 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -61.5% |    -8 |  0.4% → 0.2% |  13 → 5 | `void OopOopIterateDispatch<ShenandoahConcUpdateRefsClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` ← `void ShenandoahHeap::marked_object_iterate<ShenandoahObjectToOopClosure<ShenandoahConcUpdateRefsClosure>>` ← `void ShenandoahUpdateHeapRefsTask<true>::do_work<ShenandoahConcUpdateRefsClosure>` ← `ShenandoahUpdateHeapRefsTask<true>::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -7 |  0.2% → 0.0% |   7 → 0 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000f001186550`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -70.0% |    -7 |  0.3% → 0.1% |  10 → 3 | `__psynch_cvsignal` ← `Unsafe_Unpark` ← `unpark` (`jdk.internal.misc.Unsafe`) ← `unpark` (`java.util.concurrent.locks.LockSupport`) ← `signalWork` (`java.util.concurrent.ForkJoinPool`) ← `scan` ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -6 |  0.2% → 0.0% |   6 → 0 | `add` (`java.util.ArrayList`) ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
