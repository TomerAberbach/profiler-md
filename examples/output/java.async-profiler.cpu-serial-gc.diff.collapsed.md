# Sampling profile diff

Collected 1,297 → 3,879 samples (+2,582 samples, +199.1%).

| Category          |  Change |  Delta |             % |     Samples |
| ----------------- | ------: | -----: | ------------: | ----------: |
| Native            | +403.2% | +1,867 | 35.7% → 60.1% | 463 → 2,330 |
| Ours              |  +91.7% |   +498 | 41.9% → 26.8% | 543 → 1,041 |
| Standard library  |  +67.9% |   +161 | 18.3% → 10.3% |   237 → 398 |
| Compiler          |  +89.2% |    +33 |   2.9% → 1.8% |     37 → 70 |
| Garbage collector |  +41.7% |     +5 |   0.9% → 0.4% |     12 → 17 |
| JIT               | +280.0% |    +14 |   0.4% → 0.5% |      5 → 19 |
| Unknown           |     new |     +4 |   0.0% → 0.1% |       0 → 4 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 1,169 → 3,588 samples (90.1% → 92.5%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 1,169 → 3,588 samples (90.1% → 92.5%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 993 → 2,911 samples (76.6% → 75.0%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 980 → 2,901 samples (75.6% → 74.8%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 979 → 2,901 samples (75.5% → 74.8%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── 361 → 1,852 samples (27.8% → 47.7%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 121 → 1,343 samples (9.3% → 34.6%, self 2.6% → 2.4%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 41 → 1,165 samples (3.2% → 30.0%, self 2.5% → 2.0%) computeIfAbsent at java.util.HashMap
│       │   │       │   │   │   └── 7 → 1,080 samples (0.5% → 27.8%, self 0.5% → 0.3%) hash
│       │   │       │   │   │       └── 0 → 1,068 samples (0.0% → 27.5%, self 0.0% → 0.9%) hashCode at java.lang.Object
│       │   │       │   │   │           ├── 0 → 992 samples (0.0% → 25.6%, self 0.0% → 1.3%) JVM_IHashCode
│       │   │       │   │   │           │   ├── 0 → 800 samples (0.0% → 20.6%, self 1.1% → 21.1% globally) pthread_jit_write_protect_np
│       │   │       │   │   │           │   ├── … 0 → 49 samples (0.0% → 1.3%, self 0.1% → 2.7% globally) semaphore_wait_trap
│       │   │       │   │   │           │   ├── 0 → 38 samples (0.0% → 1.0%, self 0.0% → 0.6%) ObjectSynchronizer::FastHashCode
│       │   │       │   │   │           │   │   └── 0 → 16 samples (0.0% → 0.4%) read_stable_mark
│       │   │       │   │   │           │   ├── 0 → 36 samples (0.0% → 0.9%) stub:pthread_jit_write_protect_np
│       │   │       │   │   │           │   └── 0 → 13 samples (0.0% → 0.3%) JavaFrameAnchor::make_walkable
│       │   │       │   │   │           └── 0 → 41 samples (0.0% → 1.1%) 4 more callees, led by (0.0% → 0.5%) JavaThread::check_special_condition_for_native_trans
│       │   │       │   │   ├── 27 → 54 samples (2.1% → 1.4%, self 1.5% → 0.4%) add at java.util.ArrayList
│       │   │       │   │   │   └── … 8 → 40 samples (0.6% → 1.0%) grow at java.util.ArrayList
│       │   │       │   │   │       └── … 7 → 22 samples (0.5% → 0.6%) copyOf at java.util.Arrays
│       │   │       │   │   │           └── 1 → 7 samples (0.1% → 0.2%) zero_blocks
│       │   │       │   │   └── 19 → 30 samples (1.5% → 0.8%) 5 more callees, led by (1.3% → 0.6%) get at java.util.ArrayList
│       │   │       │   └── … 240 → 509 samples (18.5% → 13.1%, self 7.7% → 6.7%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │       ├── 123 → 223 samples (9.5% → 5.7%, self 9.3% → 5.7%) distance
│       │   │       │       └── 17 → 27 samples (1.3% → 0.7%) 4 more callees, led by (1.2% → 0.6%) get at java.util.ArrayList
│       │   │       ├── 379 → 558 samples (29.2% → 14.4%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 379 → 556 samples (29.2% → 14.3%, self 6.2% → 4.3%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 265 → 343 samples (20.4% → 8.8%, self 15.2% → 7.2%) accumulate
│       │   │       │       │   └── 67 → 62 samples (5.2% → 1.6%) doubleValue at java.lang.Double
│       │   │       │       └── 33 → 48 samples (2.5% → 1.2%) get at java.util.ArrayList
│       │   │       │           └── 33 → 48 samples (2.5% → 1.2%, self 4.3% → 2.2% globally) elementData
│       │   │       ├── … 2 → 6 samples (0.2%, self 1.0% → 0.4% globally) __psynch_cvsignal
│       │   │       └── 233 → 479 samples (18.0% → 12.3%) 10 more callees, led by (11.1% → 8.7%) join at java.util.concurrent.ForkJoinTask
│       │   ├── … 2 → 0 samples (0.2% → 0.0%, self 1.4% → 0.7% globally) __psynch_mutexwait
│       │   └── 11 → 9 samples (0.8% → 0.2%) 2 more callees, led by (0.8% → 0.2%) setDone
│       └── 169 → 665 samples (13.0% → 17.1%) awaitWork
│           ├── … 160 → 533 samples (12.3% → 13.7%, self 23.0% → 26.1% globally) __psynch_cvwait
│           └── 5 → 115 samples (0.4% → 3.0%) parkUntil at java.util.concurrent.locks.LockSupport …
└── 128 → 291 samples (9.9% → 7.5%) 10 more root frames, led by (6.2% → 4.2%) thread_start
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|    Change | Delta |             % |     Samples | Function                            | Location                                                   |
| --------: | ----: | ------------: | ----------: | ----------------------------------- | ---------------------------------------------------------- |
|  +5742.9% |  +804 |  1.1% → 21.1% |    14 → 818 | `pthread_jit_write_protect_np`      | `<unknown>`                                                |
|   +239.9% |  +715 | 23.0% → 26.1% | 298 → 1,013 | `__psynch_cvwait`                   | `<unknown>`                                                |
|   +159.0% |  +159 |   7.7% → 6.7% |   100 → 259 | `findNearestCentroid`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +10200.0% |  +102 |   0.1% → 2.7% |     1 → 103 | `semaphore_wait_trap`               | `<unknown>`                                                |
|    +81.8% |   +99 |   9.3% → 5.7% |   121 → 220 | `distance`                          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|   +106.3% |   +85 |   6.2% → 4.3% |    80 → 165 | `vectorSum`                         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|    +42.6% |   +84 |  15.2% → 7.2% |   197 → 281 | `accumulate`                        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|   +176.5% |   +60 |   2.6% → 2.4% |     34 → 94 | `collectClusters`                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|       new |   +52 |   0.0% → 1.3% |      0 → 52 | `JVM_IHashCode`                     | `<unknown>`                                                |
|   +139.4% |   +46 |   2.5% → 2.0% |     33 → 79 | `computeIfAbsent`                   | `java.util.HashMap`                                        |
|       new |   +37 |   0.0% → 1.0% |      0 → 37 | `hashCode`                          | `java.lang.Object`                                         |
|       new |   +37 |   0.0% → 1.0% |      0 → 37 | `stub:pthread_jit_write_protect_np` | `<unknown>`                                                |
|       new |   +34 |   0.0% → 0.9% |      0 → 34 | `ObjectSynchronizer::FastHashCode`  | `<unknown>`                                                |
|    +51.8% |   +29 |   4.3% → 2.2% |     56 → 85 | `elementData`                       | `java.util.ArrayList`                                      |
|       new |   +20 |   0.0% → 0.5% |      0 → 20 | `read_stable_mark`                  | `<unknown>`                                                |
|       new |   +17 |   0.0% → 0.4% |      0 → 17 | `grow`                              | `java.util.ArrayList`                                      |
|    +34.1% |   +14 |   3.2% → 1.4% |     41 → 55 | `forward_copy_longs`                | `<unknown>`                                                |
|  +1400.0% |   +14 |   0.1% → 0.4% |      1 → 15 | `JavaFrameAnchor::make_walkable`    | `<unknown>`                                                |
|  +1300.0% |   +13 |   0.1% → 0.4% |      1 → 14 | `copyOf`                            | `java.util.Arrays`                                         |
|    +61.1% |   +11 |   1.4% → 0.7% |     18 → 29 | `__psynch_mutexwait`                | `<unknown>`                                                |

##### Native

|    Change | Delta |             % |     Samples | Function                               | Location    |
| --------: | ----: | ------------: | ----------: | -------------------------------------- | ----------- |
|  +5742.9% |  +804 |  1.1% → 21.1% |    14 → 818 | `pthread_jit_write_protect_np`         | `<unknown>` |
|   +239.9% |  +715 | 23.0% → 26.1% | 298 → 1,013 | `__psynch_cvwait`                      | `<unknown>` |
| +10200.0% |  +102 |   0.1% → 2.7% |     1 → 103 | `semaphore_wait_trap`                  | `<unknown>` |
|       new |   +52 |   0.0% → 1.3% |      0 → 52 | `JVM_IHashCode`                        | `<unknown>` |
|       new |   +37 |   0.0% → 1.0% |      0 → 37 | `stub:pthread_jit_write_protect_np`    | `<unknown>` |
|       new |   +34 |   0.0% → 0.9% |      0 → 34 | `ObjectSynchronizer::FastHashCode`     | `<unknown>` |
|       new |   +20 |   0.0% → 0.5% |      0 → 20 | `read_stable_mark`                     | `<unknown>` |
|    +34.1% |   +14 |   3.2% → 1.4% |     41 → 55 | `forward_copy_longs`                   | `<unknown>` |
|  +1400.0% |   +14 |   0.1% → 0.4% |      1 → 15 | `JavaFrameAnchor::make_walkable`       | `<unknown>` |
|    +61.1% |   +11 |   1.4% → 0.7% |     18 → 29 | `__psynch_mutexwait`                   | `<unknown>` |
|   +100.0% |    +6 |   0.5% → 0.3% |      6 → 12 | `inflate_fast`                         | `<unknown>` |
|    +30.8% |    +4 |   1.0% → 0.4% |     13 → 17 | `__psynch_cvsignal`                    | `<unknown>` |
|       new |    +4 |   0.0% → 0.1% |       0 → 4 | `arrayof_oop_disjoint_arraycopy`       | `<unknown>` |
|   +400.0% |    +4 |          0.1% |       1 → 5 | `__semwait_signal`                     | `<unknown>` |
|       new |    +3 |   0.0% → 0.1% |       0 → 3 | `ClassFileParser::parse_method`        | `<unknown>` |
|   +300.0% |    +3 |          0.1% |       1 → 4 | `_tlv_get_addr`                        | `<unknown>` |
|       new |    +2 |   0.0% → 0.1% |       0 → 2 | `ClassFileParser::parse_constant_pool` | `<unknown>` |
|    +33.3% |    +2 |   0.5% → 0.2% |       6 → 8 | `_platform_memset`                     | `<unknown>` |
|       new |    +2 |   0.0% → 0.1% |       0 → 2 | `__psynch_mutexdrop`                   | `<unknown>` |
|       new |    +2 |   0.0% → 0.1% |       0 → 2 | `resource_allocate_bytes`              | `<unknown>` |

##### Ours

|  Change | Delta |            % |   Samples | Function                   | Location                                                               |
| ------: | ----: | -----------: | --------: | -------------------------- | ---------------------------------------------------------------------- |
| +159.0% |  +159 |  7.7% → 6.7% | 100 → 259 | `findNearestCentroid`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  +81.8% |   +99 |  9.3% → 5.7% | 121 → 220 | `distance`                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| +106.3% |   +85 |  6.2% → 4.3% |  80 → 165 | `vectorSum`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  +42.6% |   +84 | 15.2% → 7.2% | 197 → 281 | `accumulate`               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| +176.5% |   +60 |  2.6% → 2.4% |   34 → 94 | `collectClusters`          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `compute`                  | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
|  +50.0% |    +2 |  0.3% → 0.2% |     4 → 6 | `lambda$generateData$3`    | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `add`                      | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `forkThreshold`            | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `createSubtask`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `accept`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8` |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `<init>`                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |

##### Standard library

|   Change | Delta |            % | Samples | Function                | Location                                       |
| -------: | ----: | -----------: | ------: | ----------------------- | ---------------------------------------------- |
|  +139.4% |   +46 |  2.5% → 2.0% | 33 → 79 | `computeIfAbsent`       | `java.util.HashMap`                            |
|      new |   +37 |  0.0% → 1.0% |  0 → 37 | `hashCode`              | `java.lang.Object`                             |
|   +51.8% |   +29 |  4.3% → 2.2% | 56 → 85 | `elementData`           | `java.util.ArrayList`                          |
|      new |   +17 |  0.0% → 0.4% |  0 → 17 | `grow`                  | `java.util.ArrayList`                          |
| +1300.0% |   +13 |  0.1% → 0.4% |  1 → 14 | `copyOf`                | `java.util.Arrays`                             |
|   +85.7% |    +6 |  0.5% → 0.3% |  7 → 13 | `hash`                  | `java.util.HashMap`                            |
|      new |    +3 |  0.0% → 0.1% |   0 → 3 | `topLevelExec`          | `java.util.concurrent.ForkJoinPool$WorkQueue`  |
|      new |    +3 |  0.0% → 0.1% |   0 → 3 | `awaitWork`             | `java.util.concurrent.ForkJoinPool`            |
|      new |    +2 |  0.0% → 0.1% |   0 → 2 | `SH`                    | `java.util.zip.ZipUtils`                       |
|   +33.3% |    +1 |  0.2% → 0.1% |   3 → 4 | `runWorker`             | `java.util.concurrent.ForkJoinPool`            |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `getBytes`              | `jdk.internal.loader.Resource`                 |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `doPrivileged`          | `java.security.AccessController`               |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `signalWaiters`         | `java.util.concurrent.ForkJoinTask`            |
|   +33.3% |    +1 |  0.2% → 0.1% |   3 → 4 | `putVal`                | `java.util.HashMap`                            |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `getDirectMethodCommon` | `java.lang.invoke.MethodHandles$Lookup`        |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `signalWork`            | `java.util.concurrent.ForkJoinPool`            |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `push`                  | `java.util.concurrent.ForkJoinPool$WorkQueue`  |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `accept`                | `java.util.stream.IntPipeline$1$1`             |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `forEachRemaining`      | `java.util.stream.Streams$RangeIntSpliterator` |
|      new |    +1 | 0.0% → <0.1% |   0 → 1 | `postDefineClass`       | `java.lang.ClassLoader`                        |

##### Compiler

|  Change | Delta |            % | Samples | Function                                                           | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------ | ----------- |
|     new |    +4 |  0.0% → 0.1% |   0 → 4 | `PhaseLive::compute`                                               | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `GraphBuilder::iterate_bytecodes_for_block`                        | `<unknown>` |
| +200.0% |    +2 |         0.1% |   1 → 3 | `PhaseChaitin::elide_copy`                                         | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `ciObjectFactory::get_metadata`                                    | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `RootNode::Ideal`                                                  | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `LIR_OpVisitState::visit`                                          | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `LinearScanWalker::alloc_locked_reg`                               | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `Scheduling::ComputeRegisterAntidependencies`                      | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `Compilation::emit_code_body`                                      | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphBuilder::invoke`                                             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ciMethod::ensure_method_data`                                     | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PhaseChaitin::Split`                                              | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `Type::hashcons`                                                   | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `LinearScan::build_intervals`                                      | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PhaseIdealLoop::Dominators`                                       | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PhaseIdealLoop::build_loop_late`                                  | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `LIRGenerator::do_Return`                                          | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ciEnv::get_klass_by_index`                                        | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `PhaseCFG::partial_latency_of_defs`                                | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Samples | Function                                       | Location                                    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------- | ------------------------------------------- |
|  -71.4% |    -5 |  0.5% → 0.1% |   7 → 2 | `helpJoin`                                     | `java.util.concurrent.ForkJoinPool`         |
|  -26.3% |    -5 |  1.5% → 0.4% | 19 → 14 | `add`                                          | `java.util.ArrayList`                       |
|  -66.7% |    -4 |  0.5% → 0.1% |   6 → 2 | `__bzero`                                      | `<unknown>`                                 |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `awaitDone`                                    | `java.util.concurrent.ForkJoinTask`         |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `JavaThread::is_interrupted`                   | `<unknown>`                                 |
|  -28.6% |    -2 |  0.5% → 0.1% |   7 → 5 | `arrayof_jint_disjoint_arraycopy`              | `<unknown>`                                 |
|   -3.0% |    -2 |  5.2% → 1.7% | 67 → 65 | `doubleValue`                                  | `java.lang.Double`                          |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `Node::set_req_X`                              | `<unknown>`                                 |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `compareAndSet`                                | `java.util.concurrent.atomic.AtomicLong`    |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `TypeOopPtr::TypeOopPtr`                       | `<unknown>`                                 |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `PhaseChaitin::post_allocate_copy_removal`     | `<unknown>`                                 |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `scan`                                         | `java.util.concurrent.ForkJoinPool`         |
|  -33.3% |    -1 |  0.2% → 0.1% |   3 → 2 | `forEach`                                      | `java.util.HashMap`                         |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `LIR_Assembler::as_Address`                    | `<unknown>`                                 |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `toArray`                                      | `java.util.ArrayList`                       |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `lambda$run$0`                                 | `org.renaissance.jdk.concurrent.JavaKMeans` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `JavaThreadParkedState::JavaThreadParkedState` | `<unknown>`                                 |
|  -10.0% |    -1 |  0.8% → 0.2% |  10 → 9 | `checkIndex`                                   | `java.util.Objects`                         |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `JavaFieldStream::JavaFieldStream`             | `<unknown>`                                 |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `IndexSetIterator::advance_and_next`           | `<unknown>`                                 |

##### Native

|  Change | Delta |           % | Samples | Function                                        | Location    |
| ------: | ----: | ----------: | ------: | ----------------------------------------------- | ----------- |
|  -66.7% |    -4 | 0.5% → 0.1% |   6 → 2 | `__bzero`                                       | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `JavaThread::is_interrupted`                    | `<unknown>` |
|  -28.6% |    -2 | 0.5% → 0.1% |   7 → 5 | `arrayof_jint_disjoint_arraycopy`               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `JavaThreadParkedState::JavaThreadParkedState`  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `JavaFieldStream::JavaFieldStream`              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `MemAllocator::Allocation::check_out_of_memory` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `MemAllocator::allocate`                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `SymbolTable::do_lookup`                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `pthread_mutex_unlock`                          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `SymbolTable::new_symbol`                       | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Dict::Insert`                                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `java_lang_Thread::get_thread_status`           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `TraceTime::~TraceTime`                         | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `ValueNumberingVisitor::do_ProfileInvoke`       | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `DirectiveSet::is_intrinsic_disabled`           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lseek`                                         | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `OopStorage::allocate`                          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Deoptimization::UnrollBlock::~UnrollBlock`     | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `BytecodeStream::next`                          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `_pthread_cond_wait`                            | `<unknown>` |

##### Ours

|  Change | Delta |           % | Samples | Function        | Location                                                   |
| ------: | ----: | ----------: | ------: | --------------- | ---------------------------------------------------------- |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `lambda$run$0`  | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### Standard library

|  Change | Delta |           % | Samples | Function                 | Location                                        |
| ------: | ----: | ----------: | ------: | ------------------------ | ----------------------------------------------- |
|  -71.4% |    -5 | 0.5% → 0.1% |   7 → 2 | `helpJoin`               | `java.util.concurrent.ForkJoinPool`             |
|  -26.3% |    -5 | 1.5% → 0.4% | 19 → 14 | `add`                    | `java.util.ArrayList`                           |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `awaitDone`              | `java.util.concurrent.ForkJoinTask`             |
|   -3.0% |    -2 | 5.2% → 1.7% | 67 → 65 | `doubleValue`            | `java.lang.Double`                              |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `compareAndSet`          | `java.util.concurrent.atomic.AtomicLong`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `scan`                   | `java.util.concurrent.ForkJoinPool`             |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `forEach`                | `java.util.HashMap`                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `toArray`                | `java.util.ArrayList`                           |
|  -10.0% |    -1 | 0.8% → 0.2% |  10 → 9 | `checkIndex`             | `java.util.Objects`                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `replace`                | `java.lang.StringLatin1`                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `address`                | `java.util.zip.Inflater$InflaterZStreamRef`     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `newLength`              | `jdk.internal.util.ArraysSupport`               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `fork`                   | `java.util.concurrent.ForkJoinTask`             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `copyInto`               | `java.util.stream.AbstractPipeline`             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `compareAndExchangeLong` | `jdk.internal.misc.Unsafe`                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `forEachRemaining`       | `java.util.Spliterators$DoubleArraySpliterator` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `clear`                  | `java.util.HashMap`                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `valueOf`                | `java.lang.Double`                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `exit`                   | `java.lang.Thread`                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `optimize`               | `java.security.AccessControlContext`            |

##### Compiler

|  Change | Delta |            % | Samples | Function                                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `Node::set_req_X`                              | `<unknown>` |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `TypeOopPtr::TypeOopPtr`                       | `<unknown>` |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `PhaseChaitin::post_allocate_copy_removal`     | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `LIR_Assembler::as_Address`                    | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `IndexSetIterator::advance_and_next`           | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `LIRGenerator::is_vreg_flag_set`               | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `LinearScan::resolve_data_flow`                | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `PhaseChaitin::compute_initial_block_pressure` | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `PhaseConservativeCoalesce::copy_copy`         | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `Scheduling::ComputeUseCount`                  | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `PhaseLive::add_liveout`                       | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `Compile::final_graph_reshaping_main_switch`   | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `StoreNode::bottom_type`                       | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `Node::clone`                                  | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `RelocIterator::initialize`                    | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `ciTypeFlow::StateVector::apply_one_bytecode`  | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `TypeAryPtr::TypeAryPtr`                       | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `LinearScan::compute_local_live_sets`          | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `Compile::identify_useful_nodes`               | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `Matcher::find_shared`                         | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `pthread_jit_write_protect_np` (`<unknown>`)

|    Change | Delta |             % | Samples | Caller                     | Location           |
| --------: | ----: | ------------: | ------: | -------------------------- | ------------------ |
| +39900.0% |  +798 | 14.3% → 97.8% | 2 → 800 | `JVM_IHashCode`            | `<unknown>`        |
|       new |    +8 |   0.0% → 1.0% |   0 → 8 | `hashCode`                 | `java.lang.Object` |
|       new |    +3 |   0.0% → 0.4% |   0 → 3 | `OptoRuntime::new_array_C` | `<unknown>`        |
|    -66.7% |    -2 |  21.4% → 0.1% |   3 → 1 | `_new_array_Java`          | `<unknown>`        |
|    -50.0% |    -1 |  14.3% → 0.1% |   2 → 1 | `Unsafe_AllocateInstance`  | `<unknown>`        |

##### `__psynch_cvwait` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                  | Location    |
| ------: | ----: | ------------: | --------: | ----------------------- | ----------- |
| +231.7% |  +672 | 97.3% → 95.0% | 290 → 962 | `Parker::park`          | `<unknown>` |
| +537.5% |   +43 |   2.7% → 5.0% |    8 → 51 | `PlatformMonitor::wait` | `<unknown>` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |      % |   Samples | Caller            | Location                                                   |
| ------: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| +159.0% |  +159 | 100.0% | 100 → 259 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `semaphore_wait_trap` (`<unknown>`)

|    Change | Delta |      % | Samples | Caller                           | Location    |
| --------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +10200.0% |  +102 | 100.0% | 1 → 103 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -----: | --------: | --------------------- | ---------------------------------------------------------- |
| +81.8% |   +99 | 100.0% | 121 → 220 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |      % |  Samples | Caller            | Location                                                  |
| ------: | ----: | -----: | -------: | ----------------- | --------------------------------------------------------- |
| +106.3% |   +85 | 100.0% | 80 → 165 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
| +42.6% |   +84 | 100.0% | 197 → 281 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |      % | Samples | Caller            | Location                                                   |
| ------: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
| +176.5% |   +60 | 100.0% | 34 → 94 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `JVM_IHashCode` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                | Location           |
| -----: | ----: | -----------: | ------: | --------------------- | ------------------ |
|    new |   +49 | 0.0% → 94.2% |  0 → 49 | `hashCode`            | `java.lang.Object` |
|    new |    +3 |  0.0% → 5.8% |   0 → 3 | `[break_stack_range]` | `<unknown>`        |

##### `computeIfAbsent` (`java.util.HashMap`)

|  Change | Delta |      % | Samples | Caller            | Location                                                   |
| ------: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
| +139.4% |   +46 | 100.0% | 33 → 79 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hashCode` (`java.lang.Object`)

| Change | Delta |            % | Samples | Caller      | Location            |
| -----: | ----: | -----------: | ------: | ----------- | ------------------- |
|    new |   +35 | 0.0% → 94.6% |  0 → 35 | `hash`      | `java.util.HashMap` |
|    new |    +1 |  0.0% → 2.7% |   0 → 1 | `[unknown]` | `<unknown>`         |
|    new |    +1 |  0.0% → 2.7% |   0 → 1 | `hashCode`  | `java.lang.Object`  |

##### `stub:pthread_jit_write_protect_np` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                     | Location    |
| -----: | ----: | -----------: | ------: | -------------------------- | ----------- |
|    new |   +36 | 0.0% → 97.3% |  0 → 36 | `JVM_IHashCode`            | `<unknown>` |
|    new |    +1 |  0.0% → 2.7% |   0 → 1 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

| Change | Delta |            % | Samples | Caller          | Location           |
| -----: | ----: | -----------: | ------: | --------------- | ------------------ |
|    new |   +22 | 0.0% → 64.7% |  0 → 22 | `JVM_IHashCode` | `<unknown>`        |
|    new |   +12 | 0.0% → 35.3% |  0 → 12 | `hashCode`      | `java.lang.Object` |

##### `elementData` (`java.util.ArrayList`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| +51.8% |   +29 | 100.0% | 56 → 85 | `get`  | `java.util.ArrayList` |

##### `read_stable_mark` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |   +16 | 0.0% → 80.0% |  0 → 16 | `ObjectSynchronizer::FastHashCode` | `<unknown>` |
|    new |    +4 | 0.0% → 20.0% |   0 → 4 | `JVM_IHashCode`                    | `<unknown>` |

##### `grow` (`java.util.ArrayList`)

| Change | Delta |            % | Samples | Caller | Location              |
| -----: | ----: | -----------: | ------: | ------ | --------------------- |
|    new |   +11 | 0.0% → 64.7% |  0 → 11 | `add`  | `java.util.ArrayList` |
|    new |    +6 | 0.0% → 35.3% |   0 → 6 | `grow` | `java.util.ArrayList` |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| +40.6% |   +13 | 78.0% → 81.8% | 32 → 45 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| +11.1% |    +1 | 22.0% → 18.2% |  9 → 10 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `JavaFrameAnchor::make_walkable` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller          | Location                   |
| ------: | ----: | ------------: | ------: | --------------- | -------------------------- |
|     new |   +13 |  0.0% → 86.7% |  0 → 13 | `JVM_IHashCode` | `<unknown>`                |
|     new |    +2 |  0.0% → 13.3% |   0 → 2 | `hashCode`      | `java.lang.Object`         |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `unpark`        | `jdk.internal.misc.Unsafe` |

##### `copyOf` (`java.util.Arrays`)

| Change | Delta |            % | Samples | Caller | Location              |
| -----: | ----: | -----------: | ------: | ------ | --------------------- |
|    new |   +13 | 0.0% → 92.9% |  0 → 13 | `grow` | `java.util.ArrayList` |

##### `__psynch_mutexwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +61.1% |   +11 | 100.0% | 18 → 29 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `inflate_fast` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                          | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| +100.0% |    +6 | 100.0% |  6 → 12 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `__psynch_cvsignal` (`<unknown>`)

| Change | Delta |      % | Samples | Caller          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| +30.8% |    +4 | 100.0% | 13 → 17 | `Unsafe_Unpark` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `addAll` | `java.util.ArrayList` |

##### `__semwait_signal` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location    |
| ------: | ----: | -----: | ------: | --------------------------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `os::naked_short_nanosleep` | `<unknown>` |

##### `ClassFileParser::parse_method` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ClassFileParser::parse_methods` | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScanWalker::LinearScanWalker`        | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `CollectedHeap::array_allocate`             | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `State::MachNodeGenerator`                  | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `TypeInstPtr::xmeet_helper`                 | `<unknown>` |

##### `ClassFileParser::parse_constant_pool` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassFileParser::parse_stream` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                          | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `Matcher::Label_Root`           | `<unknown>` |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `ClassFileParser::parse_method` | `<unknown>` |

##### `__psynch_mutexdrop` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `resource_allocate_bytes` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                               | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ClassVerifier::generate_code_data`  | `<unknown>` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |             % | Samples | Caller | Location                             |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| +50.0% |    +2 | 100.0% |   4 → 6 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller           | Location                                                  |
| -----: | ----: | ------------: | ------: | ---------------- | --------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8`)

| Change | Delta |             % | Samples | Caller    | Location            |
| -----: | ----: | ------------: | ------: | --------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `forEach` | `java.util.HashMap` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Caller          | Location                                                   |
| -----: | ----: | ------------: | ------: | --------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Caller  | Location                                                                              |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000c0011a3188` |

##### `hash` (`java.util.HashMap`)

| Change | Delta |              % | Samples | Caller            | Location            |
| -----: | ----: | -------------: | ------: | ----------------- | ------------------- |
| +71.4% |    +5 | 100.0% → 92.3% |  7 → 12 | `computeIfAbsent` | `java.util.HashMap` |
|    new |    +1 |    0.0% → 7.7% |   0 → 1 | `putMapEntries`   | `java.util.HashMap` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |             % | Samples | Caller | Location                            |
| -----: | ----: | ------------: | ------: | ------ | ----------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % | Samples | Caller      | Location                            |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `SH` (`java.util.zip.ZipUtils`)

| Change | Delta |            % | Samples | Caller   | Location                 |
| -----: | ----: | -----------: | ------: | -------- | ------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `CENNAM` | `java.util.zip.ZipUtils` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LG`     | `java.util.zip.ZipUtils` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `getBytes` (`jdk.internal.loader.Resource`)

| Change | Delta |             % | Samples | Caller     | Location                                       |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getBytes` | `jdk.internal.loader.URLClassPath$JarLoader$2` |

##### `doPrivileged` (`java.security.AccessController`)

| Change | Delta |             % | Samples | Caller      | Location                  |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `findClass` | `java.net.URLClassLoader` |

##### `signalWaiters` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % | Samples | Caller      | Location                            |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `putVal` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller          | Location            |
| -----: | ----: | -----: | ------: | --------------- | ------------------- |
| +33.3% |    +1 | 100.0% |   3 → 4 | `putMapEntries` | `java.util.HashMap` |

##### `getDirectMethodCommon` (`java.lang.invoke.MethodHandles$Lookup`)

| Change | Delta |             % | Samples | Caller                             | Location                                |
| -----: | ----: | ------------: | ------: | ---------------------------------- | --------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getDirectMethodNoSecurityManager` | `java.lang.invoke.MethodHandles$Lookup` |

##### `signalWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % | Samples | Caller | Location                                      |
| -----: | ----: | ------------: | ------: | ------ | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `push` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `push` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |             % | Samples | Caller | Location                            |
| -----: | ----: | ------------: | ------: | ------ | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `fork` | `java.util.concurrent.ForkJoinTask` |

##### `accept` (`java.util.stream.IntPipeline$1$1`)

| Change | Delta |             % | Samples | Caller             | Location                                       |
| -----: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `forEachRemaining` | `java.util.stream.Streams$RangeIntSpliterator` |

##### `forEachRemaining` (`java.util.stream.Streams$RangeIntSpliterator`)

| Change | Delta |             % | Samples | Caller             | Location                      |
| -----: | ----: | ------------: | ------: | ------------------ | ----------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `forEachRemaining` | `java.util.Spliterator$OfInt` |

##### `postDefineClass` (`java.lang.ClassLoader`)

| Change | Delta |             % | Samples | Caller        | Location                |
| -----: | ----: | ------------: | ------: | ------------- | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `defineClass` | `java.lang.ClassLoader` |

##### `PhaseLive::compute` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                     | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                 | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ciBytecodeStream::get_method`         | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ciObjectFactory::create_new_metadata` | `<unknown>` |

##### `RootNode::Ideal` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `LIR_OpVisitState::visit` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `LinearScan::build_intervals` | `<unknown>` |

##### `LinearScanWalker::alloc_locked_reg` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `Scheduling::ComputeRegisterAntidependencies` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Scheduling::DoScheduling` | `<unknown>` |

##### `Compilation::emit_code_body` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Compilation::compile_method` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `ciMethod::ensure_method_data` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `Type::hashcons` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `TypeAryPtr::add_offset` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `LIRGenerator::do_Return` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LIRGenerator::block_do` | `<unknown>` |

##### `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `ciEnv::get_klass_by_index` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ciBytecodeStream::get_klass` | `<unknown>` |

##### `PhaseCFG::partial_latency_of_defs` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `add` (`java.util.ArrayList`)

|  Change | Delta |              % | Samples | Caller            | Location                                                   |
| ------: | ----: | -------------: | ------: | ----------------- | ---------------------------------------------------------- |
|  -17.6% |    -3 | 89.5% → 100.0% | 17 → 14 | `add`             | `java.util.ArrayList`                                      |
| removed |    -2 |   10.5% → 0.0% |   2 → 0 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `__bzero` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `MemAllocator::allocate` | `<unknown>` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % | Samples | Caller | Location                            |
| ------: | ----: | ------------: | ------: | ------ | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `JavaThread::is_interrupted` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller         | Location    |
| ------: | ----: | -----------: | ------: | -------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Unsafe_Park`  | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Parker::park` | `<unknown>` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |      % | Samples | Caller   | Location           |
| -----: | ----: | -----: | ------: | -------- | ------------------ |
| -28.6% |    -2 | 100.0% |   7 → 5 | `copyOf` | `java.util.Arrays` |

##### `doubleValue` (`java.lang.Double`)

| Change | Delta |              % | Samples | Caller       | Location                                                   |
| -----: | ----: | -------------: | ------: | ------------ | ---------------------------------------------------------- |
|  -7.5% |    -5 | 100.0% → 95.4% | 67 → 62 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|    new |    +3 |    0.0% → 4.6% |   0 → 3 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `Node::set_req_X` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                   | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::is_counted_loop`        | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Compile::process_for_unstable_if_traps` | `<unknown>` |

##### `compareAndSet` (`java.util.concurrent.atomic.AtomicLong`)

|  Change | Delta |             % | Samples | Caller | Location           |
| ------: | ----: | ------------: | ------: | ------ | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `next` | `java.util.Random` |

##### `TypeOopPtr::TypeOopPtr` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `TypeInstPtr::make`             | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `TypeInstPtr::cast_to_ptr_type` | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % | Samples | Caller      | Location                            |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller  | Location                                    |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `LIR_Assembler::as_Address` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::mem2reg` | `<unknown>` |

##### `toArray` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller   | Location              |
| ------: | ----: | ------------: | ------: | -------- | --------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `java.util.ArrayList` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |             % | Samples | Caller | Location                                                               |
| ------: | ----: | ------------: | ------: | ------ | ---------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8` |

##### `JavaThreadParkedState::JavaThreadParkedState` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller | Location                   |
| ------: | ----: | ------------: | ------: | ------ | -------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `park` | `jdk.internal.misc.Unsafe` |

##### `checkIndex` (`java.util.Objects`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| -10.0% |    -1 | 100.0% |  10 → 9 | `get`  | `java.util.ArrayList` |

##### `JavaFieldStream::JavaFieldStream` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `InstanceKlass::find_local_field` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::build_ifg_virtual` | `<unknown>` |

##### `MemAllocator::Allocation::check_out_of_memory` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MemAllocator::allocate` | `<unknown>` |

##### `MemAllocator::allocate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CollectedHeap::array_allocate` | `<unknown>` |

##### `SymbolTable::do_lookup` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SymbolTable::lookup_only` | `<unknown>` |

##### `pthread_mutex_unlock` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciMethodData::load_remaining_extra_data` | `<unknown>` |

##### `SymbolTable::new_symbol` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassFileParser::mangle_hidden_class_name` | `<unknown>` |

##### `Dict::Insert` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Type::hashcons` | `<unknown>` |

##### `java_lang_Thread::get_thread_status` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location    |
| ------: | ----: | ------------: | ------: | ------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Unsafe_Park` | `<unknown>` |

##### `TraceTime::~TraceTime` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compilation::compile_java_method` | `<unknown>` |

##### `ValueNumberingVisitor::do_ProfileInvoke` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::append_with_bci` | `<unknown>` |

##### `DirectiveSet::is_intrinsic_disabled` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compile::make_vm_intrinsic` | `<unknown>` |

##### `lseek` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller  | Location                   |
| ------: | ----: | ------------: | ------: | ------- | -------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `seek0` | `java.io.RandomAccessFile` |

##### `OopStorage::allocate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `WeakHandle::WeakHandle` | `<unknown>` |

##### `Deoptimization::UnrollBlock::~UnrollBlock` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `JavaThread::~JavaThread` | `<unknown>` |

##### `BytecodeStream::next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MethodData::allocate` | `<unknown>` |

##### `_pthread_cond_wait` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller         | Location    |
| ------: | ----: | ------------: | ------: | -------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Parker::park` | `<unknown>` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|  Change | Delta |             % | Samples | Caller   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `replace` (`java.lang.StringLatin1`)

|  Change | Delta |             % | Samples | Caller    | Location           |
| ------: | ----: | ------------: | ------: | --------- | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `replace` | `java.lang.String` |

##### `address` (`java.util.zip.Inflater$InflaterZStreamRef`)

|  Change | Delta |             % | Samples | Caller  | Location                 |
| ------: | ----: | ------------: | ------: | ------- | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `reset` | `java.util.zip.Inflater` |

##### `newLength` (`jdk.internal.util.ArraysSupport`)

|  Change | Delta |             % | Samples | Caller | Location              |
| ------: | ----: | ------------: | ------: | ------ | --------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `grow` | `java.util.ArrayList` |

##### `fork` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `copyInto` (`java.util.stream.AbstractPipeline`)

|  Change | Delta |             % | Samples | Caller            | Location                            |
| ------: | ----: | ------------: | ------: | ----------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `wrapAndCopyInto` | `java.util.stream.AbstractPipeline` |

##### `compareAndExchangeLong` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % | Samples | Caller                  | Location                            |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compareAndExchangeCtl` | `java.util.concurrent.ForkJoinPool` |

##### `forEachRemaining` (`java.util.Spliterators$DoubleArraySpliterator`)

|  Change | Delta |             % | Samples | Caller             | Location                         |
| ------: | ----: | ------------: | ------: | ------------------ | -------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `forEachRemaining` | `java.util.Spliterator$OfDouble` |

##### `clear` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller | Location                         |
| ------: | ----: | ------------: | ------: | ------ | -------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `load` | `sun.util.calendar.ZoneInfoFile` |

##### `valueOf` (`java.lang.Double`)

|  Change | Delta |             % | Samples | Caller                  | Location                                    |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `optimize` (`java.security.AccessControlContext`)

|  Change | Delta |             % | Samples | Caller       | Location                         |
| ------: | ----: | ------------: | ------: | ------------ | -------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getContext` | `java.security.AccessController` |

##### `LIRGenerator::is_vreg_flag_set` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScan::build_intervals` | `<unknown>` |

##### `LinearScan::resolve_data_flow` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `PhaseChaitin::compute_initial_block_pressure` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `PhaseConservativeCoalesce::copy_copy` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseConservativeCoalesce::coalesce` | `<unknown>` |

##### `Scheduling::ComputeUseCount` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Scheduling::DoScheduling` | `<unknown>` |

##### `PhaseLive::add_liveout` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseLive::compute` | `<unknown>` |

##### `Compile::final_graph_reshaping_main_switch` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compile::final_graph_reshaping_impl` | `<unknown>` |

##### `StoreNode::bottom_type` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCCP::analyze` | `<unknown>` |

##### `Node::clone` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::clone_loop` | `<unknown>` |

##### `RelocIterator::initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `nmethod::nmethod` | `<unknown>` |

##### `ciTypeFlow::StateVector::apply_one_bytecode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciTypeFlow::flow_block` | `<unknown>` |

##### `TypeAryPtr::TypeAryPtr` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `TypeAryPtr::make` | `<unknown>` |

##### `LinearScan::compute_local_live_sets` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `Compile::identify_useful_nodes` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::specialize_generic_vector_operands` | `<unknown>` |

##### `Matcher::find_shared` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::match` | `<unknown>` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|    Change |  Delta |             % |       Samples | Function                       | Location                                                   |
| --------: | -----: | ------------: | ------------: | ------------------------------ | ---------------------------------------------------------- |
|   +206.9% | +2,419 | 90.1% → 92.5% | 1,169 → 3,588 | `runWorker`                    | `java.util.concurrent.ForkJoinPool`                        |
|   +206.9% | +2,419 | 90.1% → 92.5% | 1,169 → 3,588 | `run`                          | `java.util.concurrent.ForkJoinWorkerThread`                |
|   +192.8% | +1,922 | 76.9% → 75.3% |   997 → 2,919 | `scan`                         | `java.util.concurrent.ForkJoinPool`                        |
|   +193.2% | +1,920 | 76.6% → 75.1% |   994 → 2,914 | `topLevelExec`                 | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
|   +194.7% | +1,918 | 75.9% → 74.8% |   985 → 2,903 | `compute`                      | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|   +194.7% | +1,918 | 75.9% → 74.8% |   985 → 2,903 | `exec`                         | `java.util.concurrent.RecursiveTask`                       |
|   +193.2% | +1,918 | 76.6% → 75.0% |   993 → 2,911 | `doExec`                       | `java.util.concurrent.ForkJoinTask`                        |
|   +201.7% | +1,906 | 72.9% → 73.5% |   945 → 2,851 | `awaitDone`                    | `java.util.concurrent.ForkJoinTask`                        |
|   +201.7% | +1,906 | 72.9% → 73.5% |   945 → 2,851 | `join`                         | `java.util.concurrent.ForkJoinTask`                        |
|   +210.0% | +1,846 | 67.8% → 70.3% |   879 → 2,725 | `tryRemoveAndExec`             | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
|   +413.0% | +1,491 | 27.8% → 47.7% |   361 → 1,852 | `computeDirectly`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +1009.9% | +1,222 |  9.3% → 34.6% |   121 → 1,343 | `collectClusters`              | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +2741.5% | +1,124 |  3.2% → 30.0% |    41 → 1,165 | `computeIfAbsent`              | `java.util.HashMap`                                        |
| +11911.1% | +1,072 |  0.7% → 27.9% |     9 → 1,081 | `hash`                         | `java.util.HashMap`                                        |
| +53400.0% | +1,068 |  0.2% → 27.6% |     2 → 1,070 | `hashCode`                     | `java.lang.Object`                                         |
| +49650.0% |   +993 |  0.2% → 25.7% |       2 → 995 | `JVM_IHashCode`                | `<unknown>`                                                |
|  +5742.9% |   +804 |  1.1% → 21.1% |      14 → 818 | `pthread_jit_write_protect_np` | `<unknown>`                                                |
|   +239.9% |   +715 | 23.0% → 26.1% |   298 → 1,013 | `__psynch_cvwait`              | `<unknown>`                                                |
|   +236.5% |   +693 | 22.6% → 25.4% |     293 → 986 | `Parker::park`                 | `<unknown>`                                                |
|   +231.5% |   +690 | 23.0% → 25.5% |     298 → 988 | `Unsafe_Park`                  | `<unknown>`                                                |

##### Native

|    Change | Delta |             % |     Samples | Function                            | Location    |
| --------: | ----: | ------------: | ----------: | ----------------------------------- | ----------- |
| +49650.0% |  +993 |  0.2% → 25.7% |     2 → 995 | `JVM_IHashCode`                     | `<unknown>` |
|  +5742.9% |  +804 |  1.1% → 21.1% |    14 → 818 | `pthread_jit_write_protect_np`      | `<unknown>` |
|   +239.9% |  +715 | 23.0% → 26.1% | 298 → 1,013 | `__psynch_cvwait`                   | `<unknown>` |
|   +236.5% |  +693 | 22.6% → 25.4% |   293 → 986 | `Parker::park`                      | `<unknown>` |
|   +231.5% |  +690 | 23.0% → 25.5% |   298 → 988 | `Unsafe_Park`                       | `<unknown>` |
|  +5150.0% |  +103 |   0.2% → 2.7% |     2 → 105 | `SafepointSynchronize::block`       | `<unknown>` |
|  +5150.0% |  +103 |   0.2% → 2.7% |     2 → 105 | `SafepointMechanism::process`       | `<unknown>` |
| +10200.0% |  +102 |   0.1% → 2.7% |     1 → 103 | `semaphore_wait_trap`               | `<unknown>` |
| +10200.0% |  +102 |   0.1% → 2.7% |     1 → 103 | `GenericWaitBarrier::Cell::wait`    | `<unknown>` |
| +10200.0% |  +102 |   0.1% → 2.7% |     1 → 103 | `GenericWaitBarrier::wait`          | `<unknown>` |
|   +105.0% |   +84 |   6.2% → 4.2% |    80 → 164 | `thread_native_entry`               | `<unknown>` |
|   +105.0% |   +84 |   6.2% → 4.2% |    80 → 164 | `_pthread_start`                    | `<unknown>` |
|   +105.0% |   +84 |   6.2% → 4.2% |    80 → 164 | `thread_start`                      | `<unknown>` |
|   +103.8% |   +83 |   6.2% → 4.2% |    80 → 163 | `Thread::call_run`                  | `<unknown>` |
|   +118.0% |   +72 |   4.7% → 3.4% |    61 → 133 | `JavaThread::thread_main_inner`     | `<unknown>` |
|       new |   +50 |   0.0% → 1.3% |      0 → 50 | `ObjectSynchronizer::FastHashCode`  | `<unknown>` |
|   +466.7% |   +42 |   0.7% → 1.3% |      9 → 51 | `PlatformMonitor::wait`             | `<unknown>` |
|   +557.1% |   +39 |   0.5% → 1.2% |      7 → 46 | `Monitor::wait`                     | `<unknown>` |
|       new |   +37 |   0.0% → 1.0% |      0 → 37 | `stub:pthread_jit_write_protect_np` | `<unknown>` |
|   +200.0% |   +22 |   0.8% → 0.9% |     11 → 33 | `KlassFactory::create_from_stream`  | `<unknown>` |

##### Ours

|   Change |  Delta |             % |     Samples | Function                    | Location                                                               |
| -------: | -----: | ------------: | ----------: | --------------------------- | ---------------------------------------------------------------------- |
|  +194.7% | +1,918 | 75.9% → 74.8% | 985 → 2,903 | `compute`                   | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
|  +413.0% | +1,491 | 27.8% → 47.7% | 361 → 1,852 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| +1009.9% | +1,222 |  9.3% → 34.6% | 121 → 1,343 | `collectClusters`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  +266.4% |   +325 |  9.4% → 11.5% |   122 → 447 | `lambda$run$0`              | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  +266.4% |   +325 |  9.4% → 11.5% |   122 → 447 | `call`                      | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8` |
|  +112.1% |   +269 | 18.5% → 13.1% |   240 → 509 | `findNearestCentroid`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|   +97.4% |   +187 |  14.8% → 9.8% |   192 → 379 | `computeClusterAverages`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|   +96.9% |   +187 |  14.9% → 9.8% |   193 → 380 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|   +95.8% |   +183 |  14.7% → 9.6% |   191 → 374 | `average`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|   +47.2% |   +179 | 29.2% → 14.4% |   379 → 558 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|   +46.7% |   +177 | 29.2% → 14.3% |   379 → 556 | `vectorSum`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|   +81.3% |   +100 |   9.5% → 5.7% |   123 → 223 | `distance`                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|   +29.4% |    +78 |  20.4% → 8.8% |   265 → 343 | `accumulate`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  +161.0% |    +66 |   3.2% → 2.8% |    41 → 107 | `launchHarnessClass`        | `org.renaissance.core.Launcher`                                        |
|  +161.0% |    +66 |   3.2% → 2.8% |    41 → 107 | `main`                      | `org.renaissance.core.Launcher`                                        |
|  +153.8% |    +60 |   3.0% → 2.6% |     39 → 99 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`                                        |
|  +155.9% |    +53 |   2.6% → 2.2% |     34 → 87 | `main`                      | `org.renaissance.harness.RenaissanceSuite`                             |
|  +150.0% |    +48 |   2.5% → 2.1% |     32 → 80 | `main`                      | `org.renaissance.harness.RenaissanceSuite$`                            |
|   +50.0% |    +41 |   6.3% → 3.2% |    82 → 123 | `merge`                     | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|   +56.2% |    +41 |   5.6% → 2.9% |    73 → 114 | `lambda$merge$7`            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |

##### Standard library

|    Change |  Delta |             % |       Samples | Function           | Location                                            |
| --------: | -----: | ------------: | ------------: | ------------------ | --------------------------------------------------- |
|   +206.9% | +2,419 | 90.1% → 92.5% | 1,169 → 3,588 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
|   +206.9% | +2,419 | 90.1% → 92.5% | 1,169 → 3,588 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
|   +192.8% | +1,922 | 76.9% → 75.3% |   997 → 2,919 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
|   +193.2% | +1,920 | 76.6% → 75.1% |   994 → 2,914 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
|   +194.7% | +1,918 | 75.9% → 74.8% |   985 → 2,903 | `exec`             | `java.util.concurrent.RecursiveTask`                |
|   +193.2% | +1,918 | 76.6% → 75.0% |   993 → 2,911 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
|   +201.7% | +1,906 | 72.9% → 73.5% |   945 → 2,851 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
|   +201.7% | +1,906 | 72.9% → 73.5% |   945 → 2,851 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
|   +210.0% | +1,846 | 67.8% → 70.3% |   879 → 2,725 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
|  +2741.5% | +1,124 |  3.2% → 30.0% |    41 → 1,165 | `computeIfAbsent`  | `java.util.HashMap`                                 |
| +11911.1% | +1,072 |  0.7% → 27.9% |     9 → 1,081 | `hash`             | `java.util.HashMap`                                 |
| +53400.0% | +1,068 |  0.2% → 27.6% |     2 → 1,070 | `hashCode`         | `java.lang.Object`                                  |
|   +230.0% |   +690 | 23.1% → 25.5% |     300 → 990 | `park`             | `jdk.internal.misc.Unsafe`                          |
|   +196.6% |   +580 | 22.7% → 22.6% |     295 → 875 | `park`             | `java.util.concurrent.locks.LockSupport`            |
|   +293.5% |   +496 | 13.0% → 17.1% |     169 → 665 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                 |
|   +168.3% |   +436 | 20.0% → 17.9% |     259 → 695 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
|   +266.4% |   +325 |  9.4% → 11.5% |     122 → 447 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|    +86.7% |   +234 | 20.8% → 13.0% |     270 → 504 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
|  +2200.0% |   +110 |   0.4% → 3.0% |       5 → 115 | `parkUntil`        | `java.util.concurrent.locks.LockSupport`            |
|   +165.7% |    +58 |   2.7% → 2.4% |       35 → 93 | `invokeExact_MT`   | `java.lang.invoke.Invokers$Holder`                  |

##### Compiler

|  Change | Delta |           % |  Samples | Function                                   | Location    |
| ------: | ----: | ----------: | -------: | ------------------------------------------ | ----------- |
| +120.0% |   +72 | 4.6% → 3.4% | 60 → 132 | `CompileBroker::compiler_thread_loop`      | `<unknown>` |
|  +88.7% |   +47 | 4.1% → 2.6% | 53 → 100 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
|  +74.4% |   +29 | 3.0% → 1.8% |  39 → 68 | `Compile::Compile`                         | `<unknown>` |
|  +74.4% |   +29 | 3.0% → 1.8% |  39 → 68 | `C2Compiler::compile_method`               | `<unknown>` |
| +314.3% |   +22 | 0.5% → 0.7% |   7 → 29 | `CompileQueue::get`                        | `<unknown>` |
|  +92.9% |   +13 | 1.1% → 0.7% |  14 → 27 | `Compilation::compile_method`              | `<unknown>` |
|  +92.9% |   +13 | 1.1% → 0.7% |  14 → 27 | `Compilation::Compilation`                 | `<unknown>` |
|  +65.0% |   +13 | 1.5% → 0.9% |  20 → 33 | `Compile::Code_Gen`                        | `<unknown>` |
|  +92.3% |   +12 | 1.0% → 0.6% |  13 → 25 | `Compilation::compile_java_method`         | `<unknown>` |
| +150.0% |   +12 | 0.6% → 0.5% |   8 → 20 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
|  +78.6% |   +11 | 1.1% → 0.6% |  14 → 25 | `Compile::Optimize`                        | `<unknown>` |
| +150.0% |    +9 | 0.5% → 0.4% |   6 → 15 | `PhaseIdealLoop::build_and_optimize`       | `<unknown>` |
| +150.0% |    +9 | 0.5% → 0.4% |   6 → 15 | `PhaseIdealLoop::PhaseIdealLoop`           | `<unknown>` |
| +116.7% |    +7 | 0.5% → 0.3% |   6 → 13 | `Compilation::build_hir`                   | `<unknown>` |
| +700.0% |    +7 | 0.1% → 0.2% |    1 → 8 | `PhaseIterGVN::optimize`                   | `<unknown>` |
| +120.0% |    +6 | 0.4% → 0.3% |   5 → 11 | `GraphBuilder::GraphBuilder`               | `<unknown>` |
| +600.0% |    +6 | 0.1% → 0.2% |    1 → 7 | `PhaseIterGVN::transform_old`              | `<unknown>` |
| +100.0% |    +5 | 0.4% → 0.3% |   5 → 10 | `GraphBuilder::iterate_all_blocks`         | `<unknown>` |
| +100.0% |    +5 | 0.4% → 0.3% |   5 → 10 | `Compilation::emit_lir`                    | `<unknown>` |
|     new |    +5 | 0.0% → 0.1% |    0 → 5 | `ciObjectFactory::get_metadata`            | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Samples | Function                                 | Location                                  |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | ----------------------------------------- |
| removed |    -5 |  0.4% → 0.0% |   5 → 0 | `run`                                    | `org.renaissance.jdk.concurrent.FjKmeans` |
|  -66.7% |    -4 |  0.5% → 0.1% |   6 → 2 | `__bzero`                                | `<unknown>`                               |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `PhaseCCP::analyze`                      | `<unknown>`                               |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `PhaseCCP::PhaseCCP`                     | `<unknown>`                               |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `Matcher::find_shared`                   | `<unknown>`                               |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `JavaThread::is_interrupted`             | `<unknown>`                               |
|   -3.0% |    -2 |  5.2% → 1.7% | 67 → 65 | `doubleValue`                            | `java.lang.Double`                        |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `SafepointSynchronize::do_cleanup_tasks` | `<unknown>`                               |
|  -20.0% |    -2 |  0.8% → 0.2% |  10 → 8 | `setDone`                                | `java.util.concurrent.ForkJoinTask`       |
|  -50.0% |    -2 |  0.3% → 0.1% |   4 → 2 | `PredictedCallGenerator::generate`       | `<unknown>`                               |
|  -40.0% |    -2 |  0.4% → 0.1% |   5 → 3 | `Parse::do_call`                         | `<unknown>`                               |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `Node::set_req_X`                        | `<unknown>`                               |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `JVM_StartThread`                        | `<unknown>`                               |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `start0`                                 | `java.lang.Thread`                        |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `start`                                  | `java.lang.Thread`                        |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `start`                                  | `java.lang.System$2`                      |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `start`                                  | `jdk.internal.vm.SharedThreadContainer`   |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `createWorker`                           | `java.util.concurrent.ForkJoinPool`       |
|  -40.0% |    -2 |  0.4% → 0.1% |   5 → 3 | `executeOperation`                       | `org.renaissance.harness.ExecutionDriver` |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `SharedRuntime::find_callee_info_helper` | `<unknown>`                               |

##### Native

|  Change | Delta |            % | Samples | Function                                        | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------- | ----------- |
|  -66.7% |    -4 |  0.5% → 0.1% |   6 → 2 | `__bzero`                                       | `<unknown>` |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `JavaThread::is_interrupted`                    | `<unknown>` |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `SafepointSynchronize::do_cleanup_tasks`        | `<unknown>` |
|  -50.0% |    -2 |  0.3% → 0.1% |   4 → 2 | `PredictedCallGenerator::generate`              | `<unknown>` |
|  -40.0% |    -2 |  0.4% → 0.1% |   5 → 3 | `Parse::do_call`                                | `<unknown>` |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `JVM_StartThread`                               | `<unknown>` |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `SharedRuntime::find_callee_info_helper`        | `<unknown>` |
|  -33.3% |    -2 |  0.5% → 0.1% |   6 → 4 | `Runtime1::counter_overflow`                    | `<unknown>` |
|  -33.3% |    -2 |  0.5% → 0.1% |   6 → 4 | `counter_overflow Runtime1 stub`                | `<unknown>` |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `InstanceKlass::lookup_osr_nmethod`             | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `JavaThreadParkedState::JavaThreadParkedState`  | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `JavaFieldStream::JavaFieldStream`              | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `InstanceKlass::find_local_field`               | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `InstanceKlass::find_field`                     | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `SubTasksDone::SubTasksDone`                    | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `MemAllocator::Allocation::check_out_of_memory` | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `SymbolTable::do_lookup`                        | `<unknown>` |
|  -50.0% |    -1 | 0.2% → <0.1% |   2 → 1 | `SymbolTable::lookup_only`                      | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `pthread_mutex_unlock`                          | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `ClassFileParser::mangle_hidden_class_name`     | `<unknown>` |

##### Ours

|  Change | Delta |           % | Samples | Function                | Location                                               |
| ------: | ----: | ----------: | ------: | ----------------------- | ------------------------------------------------------ |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `run`                   | `org.renaissance.jdk.concurrent.FjKmeans`              |
|  -40.0% |    -2 | 0.4% → 0.1% |   5 → 3 | `executeOperation`      | `org.renaissance.harness.ExecutionDriver`              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<clinit>`              | `scopt.OptionParser`                                   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `jvmVersionMin`         | `org.renaissance.core.BenchmarkDescriptor`             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `createSubtask`         | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  -14.3% |    -1 | 0.5% → 0.2% |   7 → 6 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `selectBenchmarks`      | `org.renaissance.harness.RenaissanceSuite$`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `findCommand$1`         | `scopt.ORunner$`                                       |

##### Standard library

|  Change | Delta |           % | Samples | Function          | Location                                           |
| ------: | ----: | ----------: | ------: | ----------------- | -------------------------------------------------- |
|   -3.0% |    -2 | 5.2% → 1.7% | 67 → 65 | `doubleValue`     | `java.lang.Double`                                 |
|  -20.0% |    -2 | 0.8% → 0.2% |  10 → 8 | `setDone`         | `java.util.concurrent.ForkJoinTask`                |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `start0`          | `java.lang.Thread`                                 |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `start`           | `java.lang.Thread`                                 |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `start`           | `java.lang.System$2`                               |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `start`           | `jdk.internal.vm.SharedThreadContainer`            |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `createWorker`    | `java.util.concurrent.ForkJoinPool`                |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `compareAndSet`   | `java.util.concurrent.atomic.AtomicLong`           |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `next`            | `java.util.Random`                                 |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `nextDouble`      | `java.util.Random`                                 |
|  -10.0% |    -1 | 0.8% → 0.2% |  10 → 9 | `checkIndex`      | `java.util.Objects`                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `replace`         | `java.lang.StringLatin1`                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `replace`         | `java.lang.String`                                 |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`          | `java.lang.invoke.InnerClassLambdaMetafactory`     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `address`         | `java.util.zip.Inflater$InflaterZStreamRef`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `reset`           | `java.util.zip.Inflater`                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `releaseInflater` | `java.util.zip.ZipFile$CleanableResource`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `run`             | `java.util.zip.ZipFile$InflaterCleanupAction`      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `close`           | `java.util.zip.ZipFile$ZipFileInflaterInputStream` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<clinit>`        | `scala.runtime.LazyVals$`                          |

##### Compiler

|  Change | Delta |            % | Samples | Function                                 | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `PhaseCCP::analyze`                      | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `PhaseCCP::PhaseCCP`                     | `<unknown>` |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `Matcher::find_shared`                   | `<unknown>` |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `Node::set_req_X`                        | `<unknown>` |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `TypeInstPtr::make`                      | `<unknown>` |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `PhaseCCP::push_child_nodes_to_worklist` | `<unknown>` |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `Compile::call_generator`                | `<unknown>` |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `Matcher::find_shared_visit`             | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `LIR_Assembler::as_Address`              | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `LIR_Assembler::mem2reg`                 | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `LIR_Assembler::emit_lir_list`           | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `LIR_Assembler::emit_code`               | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `ciField::ciField`                       | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `ciEnv::get_field_by_index_impl`         | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `ciEnv::get_field_by_index`              | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `ciBytecodeStream::get_field`            | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `GraphBuilder::access_field`             | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `GraphBuilder::try_method_handle_inline` | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `IndexSetIterator::advance_and_next`     | `<unknown>` |
| removed |    -1 |  0.1% → 0.0% |   1 → 0 | `PhaseChaitin::build_ifg_virtual`        | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|  Change |  Delta |      % |       Samples | Caller | Location                                    |
| ------: | -----: | -----: | ------------: | ------ | ------------------------------------------- |
| +206.9% | +2,419 | 100.0% | 1,169 → 3,588 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|  Change |  Delta |      % |     Samples | Caller      | Location                            |
| ------: | -----: | -----: | ----------: | ----------- | ----------------------------------- |
| +192.8% | +1,922 | 100.0% | 997 → 2,919 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change |  Delta |      % |     Samples | Caller | Location                            |
| ------: | -----: | -----: | ----------: | ------ | ----------------------------------- |
| +193.2% | +1,920 | 100.0% | 994 → 2,914 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|  Change |  Delta |      % |     Samples | Caller | Location                             |
| ------: | -----: | -----: | ----------: | ------ | ------------------------------------ |
| +194.7% | +1,918 | 100.0% | 985 → 2,903 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|  Change |  Delta |      % |     Samples | Caller   | Location                            |
| ------: | -----: | -----: | ----------: | -------- | ----------------------------------- |
| +194.7% | +1,918 | 100.0% | 985 → 2,903 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|  Change |  Delta |             % |     Samples | Caller             | Location                                      |
| ------: | -----: | ------------: | ----------: | ------------------ | --------------------------------------------- |
| +193.2% | +1,918 |        100.0% | 993 → 2,911 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +209.9% | +1,845 | 88.5% → 93.6% | 879 → 2,724 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +168.3% |   +436 | 26.1% → 23.9% |   259 → 695 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
|  +89.0% |   +235 | 26.6% → 17.1% |   264 → 499 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|  Change |  Delta |      % |     Samples | Caller | Location                            |
| ------: | -----: | -----: | ----------: | ------ | ----------------------------------- |
| +201.7% | +1,906 | 100.0% | 945 → 2,851 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|  Change |  Delta |      % |     Samples | Caller    | Location                                               |
| ------: | -----: | -----: | ----------: | --------- | ------------------------------------------------------ |
| +201.7% | +1,906 | 100.0% | 945 → 2,851 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change |  Delta |      % |     Samples | Caller      | Location                            |
| ------: | -----: | -----: | ----------: | ----------- | ----------------------------------- |
| +210.0% | +1,846 | 100.0% | 879 → 2,725 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change |  Delta |      % |     Samples | Caller            | Location                                                   |
| ------: | -----: | -----: | ----------: | ----------------- | ---------------------------------------------------------- |
| +413.0% | +1,491 | 100.0% | 361 → 1,852 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +413.0% | +1,491 | 100.0% | 361 → 1,852 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|   Change |  Delta |      % |     Samples | Caller            | Location                                                   |
| -------: | -----: | -----: | ----------: | ----------------- | ---------------------------------------------------------- |
| +1009.9% | +1,222 | 100.0% | 121 → 1,343 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|   Change |  Delta |      % |    Samples | Caller            | Location                                                   |
| -------: | -----: | -----: | ---------: | ----------------- | ---------------------------------------------------------- |
| +2741.5% | +1,124 | 100.0% | 41 → 1,165 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hash` (`java.util.HashMap`)

|    Change |  Delta |             % |   Samples | Caller            | Location            |
| --------: | -----: | ------------: | --------: | ----------------- | ------------------- |
| +15328.6% | +1,073 | 77.8% → 99.9% | 7 → 1,080 | `computeIfAbsent` | `java.util.HashMap` |
|   removed |     -1 |  11.1% → 0.0% |     1 → 0 | `merge`           | `java.util.HashMap` |

##### `hashCode` (`java.lang.Object`)

|    Change |  Delta |              % |   Samples | Caller      | Location            |
| --------: | -----: | -------------: | --------: | ----------- | ------------------- |
| +53300.0% | +1,066 | 100.0% → 99.8% | 2 → 1,068 | `hash`      | `java.util.HashMap` |
|       new |     +2 |    0.0% → 0.2% |     0 → 2 | `[unknown]` | `<unknown>`         |
|       new |     +1 |    0.0% → 0.1% |     0 → 1 | `hashCode`  | `java.lang.Object`  |

##### `JVM_IHashCode` (`<unknown>`)

|    Change | Delta |              % | Samples | Caller                | Location           |
| --------: | ----: | -------------: | ------: | --------------------- | ------------------ |
| +49500.0% |  +990 | 100.0% → 99.7% | 2 → 992 | `hashCode`            | `java.lang.Object` |
|       new |    +3 |    0.0% → 0.3% |   0 → 3 | `[break_stack_range]` | `<unknown>`        |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|    Change | Delta |             % | Samples | Caller                     | Location           |
| --------: | ----: | ------------: | ------: | -------------------------- | ------------------ |
| +39900.0% |  +798 | 14.3% → 97.8% | 2 → 800 | `JVM_IHashCode`            | `<unknown>`        |
|       new |    +8 |   0.0% → 1.0% |   0 → 8 | `hashCode`                 | `java.lang.Object` |
|       new |    +3 |   0.0% → 0.4% |   0 → 3 | `OptoRuntime::new_array_C` | `<unknown>`        |
|    -66.7% |    -2 |  21.4% → 0.1% |   3 → 1 | `_new_array_Java`          | `<unknown>`        |
|    -50.0% |    -1 |  14.3% → 0.1% |   2 → 1 | `Unsafe_AllocateInstance`  | `<unknown>`        |

##### `__psynch_cvwait` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                  | Location    |
| ------: | ----: | ------------: | --------: | ----------------------- | ----------- |
| +231.7% |  +672 | 97.3% → 95.0% | 290 → 962 | `Parker::park`          | `<unknown>` |
| +537.5% |   +43 |   2.7% → 5.0% |    8 → 51 | `PlatformMonitor::wait` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|  Change | Delta |              % |   Samples | Caller        | Location                   |
| ------: | ----: | -------------: | --------: | ------------- | -------------------------- |
| +236.2% |  +692 | 100.0% → 99.9% | 293 → 985 | `Unsafe_Park` | `<unknown>`                |
|     new |    +1 |    0.0% → 0.1% |     0 → 1 | `park`        | `jdk.internal.misc.Unsafe` |

##### `Unsafe_Park` (`<unknown>`)

|  Change | Delta |      % |   Samples | Caller | Location                   |
| ------: | ----: | -----: | --------: | ------ | -------------------------- |
| +231.5% |  +690 | 100.0% | 298 → 988 | `park` | `jdk.internal.misc.Unsafe` |

##### `SafepointSynchronize::block` (`<unknown>`)

|   Change | Delta |      % | Samples | Caller                        | Location    |
| -------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +5150.0% |  +103 | 100.0% | 2 → 105 | `SafepointMechanism::process` | `<unknown>` |

##### `SafepointMechanism::process` (`<unknown>`)

|   Change | Delta |             % | Samples | Caller                                                                        | Location    |
| -------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------- | ----------- |
|      new |   +51 |  0.0% → 48.6% |  0 → 51 | `JVM_IHashCode`                                                               | `<unknown>` |
| +2000.0% |   +20 | 50.0% → 20.0% |  1 → 21 | `Parker::park`                                                                | `<unknown>` |
|      new |   +19 |  0.0% → 18.1% |  0 → 19 | `JavaThread::check_special_condition_for_native_trans`                        | `<unknown>` |
| +1100.0% |   +11 | 50.0% → 11.4% |  1 → 12 | `ThreadSafepointState::handle_polling_page_exception`                         | `<unknown>` |
|      new |    +1 |   0.0% → 1.0% |   0 → 1 | `ThreadBlockInVMPreprocess<InFlightMutexRelease>::~ThreadBlockInVMPreprocess` | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|    Change | Delta |      % | Samples | Caller                           | Location    |
| --------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +10200.0% |  +102 | 100.0% | 1 → 103 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `GenericWaitBarrier::Cell::wait` (`<unknown>`)

|    Change | Delta |      % | Samples | Caller                     | Location    |
| --------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +10200.0% |  +102 | 100.0% | 1 → 103 | `GenericWaitBarrier::wait` | `<unknown>` |

##### `GenericWaitBarrier::wait` (`<unknown>`)

|    Change | Delta |      % | Samples | Caller                        | Location    |
| --------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +10200.0% |  +102 | 100.0% | 1 → 103 | `SafepointSynchronize::block` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|  Change | Delta |      % |  Samples | Caller           | Location    |
| ------: | ----: | -----: | -------: | ---------------- | ----------- |
| +105.0% |   +84 | 100.0% | 80 → 164 | `_pthread_start` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|  Change | Delta |      % |  Samples | Caller         | Location    |
| ------: | ----: | -----: | -------: | -------------- | ----------- |
| +105.0% |   +84 | 100.0% | 80 → 164 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|  Change | Delta |      % |  Samples | Caller                | Location    |
| ------: | ----: | -----: | -------: | --------------------- | ----------- |
| +103.8% |   +83 | 100.0% | 80 → 163 | `thread_native_entry` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|  Change | Delta |      % |  Samples | Caller             | Location    |
| ------: | ----: | -----: | -------: | ------------------ | ----------- |
| +118.0% |   +72 | 100.0% | 61 → 133 | `Thread::call_run` | `<unknown>` |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

| Change | Delta |            % | Samples | Caller          | Location           |
| -----: | ----: | -----------: | ------: | --------------- | ------------------ |
|    new |   +38 | 0.0% → 76.0% |  0 → 38 | `JVM_IHashCode` | `<unknown>`        |
|    new |   +12 | 0.0% → 24.0% |  0 → 12 | `hashCode`      | `java.lang.Object` |

##### `PlatformMonitor::wait` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| +542.9% |   +38 | 77.8% → 88.2% |  7 → 45 | `Monitor::wait`                         | `<unknown>` |
| +200.0% |    +4 | 22.2% → 11.8% |   2 → 6 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                          | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------- | ----------- |
| +314.3% |   +22 | 100.0% → 63.0% |  7 → 29 | `CompileQueue::get`             | `<unknown>` |
|     new |   +17 |   0.0% → 37.0% |  0 → 17 | `VMThread::wait_until_executed` | `<unknown>` |

##### `stub:pthread_jit_write_protect_np` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                     | Location    |
| -----: | ----: | -----------: | ------: | -------------------------- | ----------- |
|    new |   +36 | 0.0% → 97.3% |  0 → 36 | `JVM_IHashCode`            | `<unknown>` |
|    new |    +1 |  0.0% → 2.7% |   0 → 1 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| +180.0% |   +18 | 90.9% → 84.8% | 10 → 28 | `SystemDictionary::resolve_class_from_stream` | `<unknown>` |
|     new |    +4 |  0.0% → 12.1% |   0 → 4 | `ClassLoader::load_class`                     | `<unknown>` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |      % |   Samples | Caller | Location                                                               |
| ------: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
| +266.4% |  +325 | 100.0% | 122 → 447 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8`)

|  Change | Delta |      % |   Samples | Caller | Location                                            |
| ------: | ----: | -----: | --------: | ------ | --------------------------------------------------- |
| +266.4% |  +325 | 100.0% | 122 → 447 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |      % |   Samples | Caller            | Location                                                   |
| ------: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| +112.1% |  +269 | 100.0% | 240 → 509 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                               |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------ |
| +97.4% |  +187 | 100.0% | 192 → 379 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % |   Samples | Caller            | Location                                               |
| -----: | ----: | ------------: | --------: | ----------------- | ------------------------------------------------------ |
| +97.4% |  +187 | 99.5% → 99.7% | 192 → 379 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +96.9% |  +187 |        100.0% | 193 → 380 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | --------: | ------------------------ | ------------------------------------------------------ |
| +95.8% |  +183 | 100.0% | 191 → 374 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |              % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -------------: | --------: | ----------------- | --------------------------------------------------------- |
| +47.2% |  +179 |         100.0% | 379 → 558 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
| +47.0% |  +178 | 100.0% → 99.8% | 379 → 557 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
| +46.7% |  +177 | 100.0% | 379 → 556 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -----: | --------: | --------------------- | ---------------------------------------------------------- |
| +81.3% |  +100 | 100.0% | 123 → 223 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
| +29.4% |   +78 | 100.0% | 265 → 343 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |      % |  Samples | Caller | Location                        |
| ------: | ----: | -----: | -------: | ------ | ------------------------------- |
| +161.0% |   +66 | 100.0% | 41 → 107 | `main` | `org.renaissance.core.Launcher` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |      % | Samples | Caller               | Location                        |
| ------: | ----: | -----: | ------: | -------------------- | ------------------------------- |
| +153.8% |   +60 | 100.0% | 39 → 99 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

|  Change | Delta |      % | Samples | Caller         | Location                                             |
| ------: | ----: | -----: | ------: | -------------- | ---------------------------------------------------- |
| +155.9% |   +53 | 100.0% | 34 → 87 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000c001004800` |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |      % | Samples | Caller | Location                                   |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------ |
| +150.0% |   +48 | 100.0% | 32 → 80 | `main` | `org.renaissance.harness.RenaissanceSuite` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |              % |  Samples | Caller           | Location                                                   |
| -----: | ----: | -------------: | -------: | ---------------- | ---------------------------------------------------------- |
| +48.8% |   +40 | 100.0% → 99.2% | 82 → 122 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    new |    +1 |    0.0% → 0.8% |    0 → 1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |  Samples | Caller   | Location                                                               |
| -----: | ----: | -----: | -------: | -------- | ---------------------------------------------------------------------- |
| +56.2% |   +41 | 100.0% | 73 → 114 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8` |

##### `park` (`jdk.internal.misc.Unsafe`)

|   Change | Delta |             % |   Samples | Caller      | Location                                 |
| -------: | ----: | ------------: | --------: | ----------- | ---------------------------------------- |
|  +196.6% |  +580 | 98.3% → 88.4% | 295 → 875 | `park`      | `java.util.concurrent.locks.LockSupport` |
| +2200.0% |  +110 |  1.7% → 11.6% |   5 → 115 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|  Change | Delta |             % |   Samples | Caller      | Location                            |
| ------: | ----: | ------------: | --------: | ----------- | ----------------------------------- |
| +233.5% |  +383 | 55.6% → 62.5% | 164 → 547 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
| +150.4% |  +197 | 44.4% → 37.5% | 131 → 328 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |      % |   Samples | Caller      | Location                            |
| ------: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| +293.5% |  +496 | 100.0% | 169 → 665 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % |   Samples | Caller         | Location                                               |
| ------: | ----: | ------------: | --------: | -------------- | ------------------------------------------------------ |
| +268.6% |  +325 | 46.7% → 64.2% | 121 → 446 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |
|  +95.8% |  +183 | 73.7% → 53.8% | 191 → 374 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|  Change | Delta |      % |   Samples | Caller   | Location                            |
| ------: | ----: | -----: | --------: | -------- | ----------------------------------- |
| +266.4% |  +325 | 100.0% | 122 → 447 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |   Samples | Caller      | Location                            |
| -----: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| +86.7% |  +234 | 100.0% | 270 → 504 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

|   Change | Delta |      % | Samples | Caller      | Location                            |
| -------: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| +2200.0% |  +110 | 100.0% | 5 → 115 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |             % | Samples | Caller       | Location                                               |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------------------ |
| +155.9% |   +53 | 97.1% → 93.5% | 34 → 87 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor`      |
| +500.0% |    +5 |   2.9% → 6.5% |   1 → 6 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`              |
|     new |    +1 |   0.0% → 1.1% |   0 → 1 | `invokeImpl` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|  Change | Delta |      % |  Samples | Caller                          | Location    |
| ------: | ----: | -----: | -------: | ------------------------------- | ----------- |
| +120.0% |   +72 | 100.0% | 60 → 132 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                                | Location    |
| -----: | ----: | -----: | -------: | ------------------------------------- | ----------- |
| +88.7% |   +47 | 100.0% | 53 → 100 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| +74.4% |   +29 | 100.0% | 39 → 68 | `C2Compiler::compile_method` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +74.4% |   +29 | 100.0% | 39 → 68 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| +314.3% |   +22 | 100.0% |  7 → 29 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +92.9% |   +13 | 100.0% | 14 → 27 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +92.9% |   +13 | 100.0% | 14 → 27 | `Compiler::compile_method` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +65.0% |   +13 | 100.0% | 20 → 33 | `Compile::Compile` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +92.3% |   +12 | 100.0% | 13 → 25 | `Compilation::compile_method` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| +160.0% |    +8 | 62.5% → 65.0% |  5 → 13 | `Compile::Optimize`       | `<unknown>` |
| +133.3% |    +4 | 37.5% → 35.0% |   3 → 7 | `Compile::optimize_loops` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +78.6% |   +11 | 100.0% | 14 → 25 | `Compile::Compile` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +150.0% |    +9 | 100.0% |  6 → 15 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +150.0% |    +9 | 100.0% |  6 → 15 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +116.7% |    +7 | 100.0% |  6 → 13 | `Compilation::compile_java_method` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                     | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------ | ----------- |
| +400.0% |    +4 | 100.0% → 62.5% |   1 → 5 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
|     new |    +2 |   0.0% → 25.0% |   0 → 2 | `Compile::Optimize`                        | `<unknown>` |
|     new |    +1 |   0.0% → 12.5% |   0 → 1 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +120.0% |    +6 | 100.0% |  5 → 11 | `IRScope::IRScope` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `PhaseIterGVN::optimize` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                       | Location    |
| ------: | ----: | -----: | ------: | ---------------------------- | ----------- |
| +100.0% |    +5 | 100.0% |  5 → 10 | `GraphBuilder::GraphBuilder` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +100.0% |    +5 | 100.0% |  5 → 10 | `Compilation::compile_java_method` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                 | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `ciBytecodeStream::get_method`         | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `ciEnv::get_method_from_handle`        | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `ciObjectFactory::get`                 | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `ciObjectFactory::create_new_metadata` | `<unknown>` |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |             % | Samples | Caller             | Location                                  |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `executeOperation` | `org.renaissance.harness.ExecutionDriver` |

##### `__bzero` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `MemAllocator::allocate` | `<unknown>` |

##### `PhaseCCP::analyze` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseCCP::PhaseCCP` | `<unknown>` |

##### `PhaseCCP::PhaseCCP` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `Compile::Optimize` | `<unknown>` |

##### `Matcher::find_shared` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `Matcher::match` | `<unknown>` |

##### `JavaThread::is_interrupted` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller         | Location    |
| ------: | ----: | -----------: | ------: | -------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Unsafe_Park`  | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Parker::park` | `<unknown>` |

##### `doubleValue` (`java.lang.Double`)

| Change | Delta |              % | Samples | Caller       | Location                                                   |
| -----: | ----: | -------------: | ------: | ------------ | ---------------------------------------------------------- |
|  -7.5% |    -5 | 100.0% → 95.4% | 67 → 62 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|    new |    +3 |    0.0% → 4.6% |   0 → 3 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `SafepointSynchronize::do_cleanup_tasks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `SafepointSynchronize::begin` | `<unknown>` |

##### `setDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % | Samples | Caller   | Location                            |
| -----: | ----: | -----: | ------: | -------- | ----------------------------------- |
| -20.0% |    -2 | 100.0% |  10 → 8 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `PredictedCallGenerator::generate` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `Parse::do_call`                   | `<unknown>` |
| -50.0% |    -1 |  50.0% |   2 → 1 | `PredictedCallGenerator::generate` | `<unknown>` |

##### `Parse::do_call` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `Parse::do_one_block` | `<unknown>` |

##### `Node::set_req_X` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                   | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::is_counted_loop`        | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Compile::process_for_unstable_if_traps` | `<unknown>` |

##### `JVM_StartThread` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location           |
| ------: | ----: | ------------: | ------: | -------- | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `start0` | `java.lang.Thread` |

##### `start0` (`java.lang.Thread`)

|  Change | Delta |             % | Samples | Caller  | Location           |
| ------: | ----: | ------------: | ------: | ------- | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `start` | `java.lang.Thread` |

##### `start` (`java.lang.Thread`)

|  Change | Delta |             % | Samples | Caller  | Location             |
| ------: | ----: | ------------: | ------: | ------- | -------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `start` | `java.lang.System$2` |

##### `start` (`java.lang.System$2`)

|  Change | Delta |             % | Samples | Caller  | Location                                |
| ------: | ----: | ------------: | ------: | ------- | --------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `start` | `jdk.internal.vm.SharedThreadContainer` |

##### `start` (`jdk.internal.vm.SharedThreadContainer`)

|  Change | Delta |             % | Samples | Caller         | Location                            |
| ------: | ----: | ------------: | ------: | -------------- | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `createWorker` | `java.util.concurrent.ForkJoinPool` |

##### `createWorker` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % | Samples | Caller       | Location                            |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `signalWork` | `java.util.concurrent.ForkJoinPool` |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

| Change | Delta |      % | Samples | Caller             | Location                                  |
| -----: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |

##### `SharedRuntime::find_callee_info_helper` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `SharedRuntime::resolve_sub_helper` | `<unknown>` |

##### `Runtime1::counter_overflow` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `counter_overflow Runtime1 stub` | `<unknown>` |

##### `counter_overflow Runtime1 stub` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller            | Location                                                               |
| ------: | ----: | -----------: | ------: | ----------------- | ---------------------------------------------------------------------- |
|     new |    +2 | 0.0% → 50.0% |   0 → 2 | `helpJoin`        | `java.util.concurrent.ForkJoinPool`                                    |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `accept`          | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000008001186d88` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `toArray`         | `java.util.ArrayList`                                                  |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `vectorSum`       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |

##### `InstanceKlass::lookup_osr_nmethod` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CompilationPolicy::event` | `<unknown>` |

##### `JavaThreadParkedState::JavaThreadParkedState` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller | Location                   |
| ------: | ----: | ------------: | ------: | ------ | -------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `park` | `jdk.internal.misc.Unsafe` |

##### `JavaFieldStream::JavaFieldStream` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `InstanceKlass::find_local_field` | `<unknown>` |

##### `InstanceKlass::find_local_field` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `InstanceKlass::find_field` | `<unknown>` |

##### `InstanceKlass::find_field` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciField::ciField` | `<unknown>` |

##### `SubTasksDone::SubTasksDone` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SafepointSynchronize::do_cleanup_tasks` | `<unknown>` |

##### `MemAllocator::Allocation::check_out_of_memory` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MemAllocator::allocate` | `<unknown>` |

##### `SymbolTable::do_lookup` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SymbolTable::lookup_only` | `<unknown>` |

##### `SymbolTable::lookup_only` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `pthread_mutex_unlock` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciMethodData::load_remaining_extra_data` | `<unknown>` |

##### `ClassFileParser::mangle_hidden_class_name` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassFileParser::create_instance_klass` | `<unknown>` |

##### `<clinit>` (`scopt.OptionParser`)

|  Change | Delta |             % | Samples | Caller         | Location                               |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `createParser` | `org.renaissance.harness.ConfigParser` |

##### `jvmVersionMin` (`org.renaissance.core.BenchmarkDescriptor`)

|  Change | Delta |             % | Samples | Caller                  | Location                              |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `isBenchmarkCompatible` | `org.renaissance.core.BenchmarkSuite` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|  Change | Delta |             % | Samples | Caller   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller          | Location                                               |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -14.3% |    -1 | 100.0% |   7 → 6 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `selectBenchmarks` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Caller | Location                                    |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `main` | `org.renaissance.harness.RenaissanceSuite$` |

##### `findCommand$1` (`scopt.ORunner$`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `[break_stack_range]` | `<unknown>` |

##### `compareAndSet` (`java.util.concurrent.atomic.AtomicLong`)

|  Change | Delta |             % | Samples | Caller | Location           |
| ------: | ----: | ------------: | ------: | ------ | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `next` | `java.util.Random` |

##### `next` (`java.util.Random`)

|  Change | Delta |             % | Samples | Caller       | Location           |
| ------: | ----: | ------------: | ------: | ------------ | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `nextDouble` | `java.util.Random` |

##### `nextDouble` (`java.util.Random`)

|  Change | Delta |             % | Samples | Caller                  | Location                                    |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `checkIndex` (`java.util.Objects`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| -10.0% |    -1 | 100.0% |  10 → 9 | `get`  | `java.util.ArrayList` |

##### `replace` (`java.lang.StringLatin1`)

|  Change | Delta |             % | Samples | Caller    | Location           |
| ------: | ----: | ------------: | ------: | --------- | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `replace` | `java.lang.String` |

##### `replace` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller   | Location                                       |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `<init>` (`java.lang.invoke.InnerClassLambdaMetafactory`)

|  Change | Delta |             % | Samples | Caller        | Location                             |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `metafactory` | `java.lang.invoke.LambdaMetafactory` |

##### `address` (`java.util.zip.Inflater$InflaterZStreamRef`)

|  Change | Delta |             % | Samples | Caller  | Location                 |
| ------: | ----: | ------------: | ------: | ------- | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `reset` | `java.util.zip.Inflater` |

##### `reset` (`java.util.zip.Inflater`)

|  Change | Delta |             % | Samples | Caller            | Location                                  |
| ------: | ----: | ------------: | ------: | ----------------- | ----------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `releaseInflater` | `java.util.zip.ZipFile$CleanableResource` |

##### `releaseInflater` (`java.util.zip.ZipFile$CleanableResource`)

|  Change | Delta |             % | Samples | Caller | Location                                      |
| ------: | ----: | ------------: | ------: | ------ | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `run`  | `java.util.zip.ZipFile$InflaterCleanupAction` |

##### `run` (`java.util.zip.ZipFile$InflaterCleanupAction`)

|  Change | Delta |             % | Samples | Caller           | Location                                           |
| ------: | ----: | ------------: | ------: | ---------------- | -------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `performCleanup` | `jdk.internal.ref.CleanerImpl$PhantomCleanableRef` |

##### `close` (`java.util.zip.ZipFile$ZipFileInflaterInputStream`)

|  Change | Delta |             % | Samples | Caller     | Location                       |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getBytes` | `jdk.internal.loader.Resource` |

##### `<clinit>` (`scala.runtime.LazyVals$`)

|  Change | Delta |             % | Samples | Caller     | Location             |
| ------: | ----: | ------------: | ------: | ---------- | -------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<clinit>` | `scopt.OptionParser` |

##### `TypeInstPtr::make` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------- |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `TypeInstPtr::add_offset`     | `<unknown>` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `Compile::flatten_alias_type` | `<unknown>` |

##### `PhaseCCP::push_child_nodes_to_worklist` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseCCP::analyze` | `<unknown>` |

##### `Compile::call_generator` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Parse::do_call` | `<unknown>` |

##### `Matcher::find_shared_visit` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Matcher::find_shared` | `<unknown>` |

##### `LIR_Assembler::as_Address` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::mem2reg` | `<unknown>` |

##### `LIR_Assembler::mem2reg` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::emit_lir_list` | `<unknown>` |

##### `LIR_Assembler::emit_lir_list` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::emit_code` | `<unknown>` |

##### `LIR_Assembler::emit_code` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compilation::emit_code_body` | `<unknown>` |

##### `ciField::ciField` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciEnv::get_field_by_index_impl` | `<unknown>` |

##### `ciEnv::get_field_by_index_impl` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciEnv::get_field_by_index` | `<unknown>` |

##### `ciEnv::get_field_by_index` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciBytecodeStream::get_field` | `<unknown>` |

##### `ciBytecodeStream::get_field` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::access_field` | `<unknown>` |

##### `GraphBuilder::access_field` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `GraphBuilder::try_method_handle_inline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::try_inline` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::build_ifg_virtual` | `<unknown>` |

##### `PhaseChaitin::build_ifg_virtual` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|  Change |  Delta |             % |     Samples | Callee      | Location                            |
| ------: | -----: | ------------: | ----------: | ----------- | ----------------------------------- |
| +192.8% | +1,922 | 85.3% → 81.4% | 997 → 2,919 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| +293.5% |   +496 | 14.5% → 18.5% |   169 → 665 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|  Change |  Delta |      % |       Samples | Callee      | Location                            |
| ------: | -----: | -----: | ------------: | ----------- | ----------------------------------- |
| +206.9% | +2,419 | 100.0% | 1,169 → 3,588 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|  Change |  Delta |             % |     Samples | Callee         | Location                                      |
| ------: | -----: | ------------: | ----------: | -------------- | --------------------------------------------- |
| +193.2% | +1,920 | 99.7% → 99.8% | 994 → 2,914 | `topLevelExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +150.0% |     +3 |          0.2% |       2 → 5 | `signalWork`   | `java.util.concurrent.ForkJoinPool`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change |  Delta |           % |     Samples | Callee              | Location                            |
| ------: | -----: | ----------: | ----------: | ------------------- | ----------------------------------- |
| +193.2% | +1,918 |       99.9% | 993 → 2,911 | `doExec`            | `java.util.concurrent.ForkJoinTask` |
| removed |     -1 | 0.1% → 0.0% |       1 → 0 | `wrong_method_stub` | `<unknown>`                         |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|  Change |  Delta |             % |     Samples | Callee            | Location                                                   |
| ------: | -----: | ------------: | ----------: | ----------------- | ---------------------------------------------------------- |
| +201.7% | +1,906 | 95.9% → 98.2% | 945 → 2,851 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| +413.0% | +1,491 | 36.6% → 63.8% | 361 → 1,852 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +96.9% |   +187 | 19.6% → 13.1% |   193 → 380 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|  +47.2% |   +179 | 38.5% → 19.2% |   379 → 558 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +48.2% |    +40 |   8.4% → 4.2% |    83 → 123 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|  Change |  Delta |           % |     Samples | Callee                                           | Location                                               |
| ------: | -----: | ----------: | ----------: | ------------------------------------------------ | ------------------------------------------------------ |
| +194.7% | +1,918 |      100.0% | 985 → 2,903 | `compute`                                        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
| removed |     -1 | 0.1% → 0.0% |       1 → 0 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`                                            |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|  Change |  Delta |             % |     Samples | Callee                 | Location                                            |
| ------: | -----: | ------------: | ----------: | ---------------------- | --------------------------------------------------- |
| +194.7% | +1,918 | 99.2% → 99.7% | 985 → 2,903 | `exec`                 | `java.util.concurrent.RecursiveTask`                |
| +266.4% |   +325 | 12.3% → 15.4% |   122 → 447 | `exec`                 | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  -20.0% |     -2 |   1.0% → 0.3% |      10 → 8 | `setDone`              | `java.util.concurrent.ForkJoinTask`                 |
|  -50.0% |     -1 |  0.2% → <0.1% |       2 → 1 | `resolve_virtual_call` | `<unknown>`                                         |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|  Change |  Delta |             % |     Samples | Callee                     | Location                                      |
| ------: | -----: | ------------: | ----------: | -------------------------- | --------------------------------------------- |
| +210.0% | +1,846 | 93.0% → 95.6% | 879 → 2,725 | `tryRemoveAndExec`         | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  +86.7% |   +234 | 28.6% → 17.7% |   270 → 504 | `helpJoin`                 | `java.util.concurrent.ForkJoinPool`           |
| +150.4% |   +197 | 13.9% → 11.5% |   131 → 328 | `park`                     | `java.util.concurrent.locks.LockSupport`      |
| removed |     -1 |   0.1% → 0.0% |       1 → 0 | `resolve_opt_virtual_call` | `<unknown>`                                   |
|     new |     +1 |  0.0% → <0.1% |       0 → 1 | `signalWaiters`            | `java.util.concurrent.ForkJoinTask`           |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|  Change |  Delta |            % |     Samples | Callee         | Location                             |
| ------: | -----: | -----------: | ----------: | -------------- | ------------------------------------ |
| +201.7% | +1,906 |       100.0% | 945 → 2,851 | `awaitDone`    | `java.util.concurrent.ForkJoinTask`  |
|     new |     +1 | 0.0% → <0.1% |       0 → 1 | `getRawResult` | `java.util.concurrent.RecursiveTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change |  Delta |      % |     Samples | Callee   | Location                            |
| ------: | -----: | -----: | ----------: | -------- | ----------------------------------- |
| +209.9% | +1,845 | 100.0% | 879 → 2,724 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|   Change |  Delta |             % |     Samples | Callee                | Location                                                   |
| -------: | -----: | ------------: | ----------: | --------------------- | ---------------------------------------------------------- |
|  +413.0% | +1,491 |        100.0% | 361 → 1,852 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +1009.9% | +1,222 | 33.5% → 72.5% | 121 → 1,343 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +112.1% |   +269 | 66.5% → 27.5% |   240 → 509 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|   Change |  Delta |             % |    Samples | Callee                           | Location              |
| -------: | -----: | ------------: | ---------: | -------------------------------- | --------------------- |
| +2741.5% | +1,124 | 33.9% → 86.7% | 41 → 1,165 | `computeIfAbsent`                | `java.util.HashMap`   |
|  +100.0% |    +27 |  22.3% → 4.0% |    27 → 54 | `add`                            | `java.util.ArrayList` |
|   +29.4% |     +5 |  14.0% → 1.6% |    17 → 22 | `get`                            | `java.util.ArrayList` |
|  +500.0% |     +5 |   0.8% → 0.4% |      1 → 6 | `SafepointBlob`                  | `<unknown>`           |
|  removed |     -1 |   0.8% → 0.0% |      1 → 0 | `counter_overflow Runtime1 stub` | `<unknown>`           |

##### `computeIfAbsent` (`java.util.HashMap`)

|    Change |  Delta |             % |   Samples | Callee              | Location            |
| --------: | -----: | ------------: | --------: | ------------------- | ------------------- |
| +15328.6% | +1,073 | 17.1% → 92.7% | 7 → 1,080 | `hash`              | `java.util.HashMap` |
|       new |     +2 |   0.0% → 0.2% |     0 → 2 | `SafepointBlob`     | `<unknown>`         |
|       new |     +2 |   0.0% → 0.2% |     0 → 2 | `resize`            | `java.util.HashMap` |
|   removed |     -1 |   2.4% → 0.0% |     1 → 0 | `newNode`           | `java.util.HashMap` |
|       new |     +1 |   0.0% → 0.1% |     0 → 1 | `wrong_method_stub` | `<unknown>`         |

##### `hash` (`java.util.HashMap`)

|    Change |  Delta |             % |   Samples | Callee     | Location           |
| --------: | -----: | ------------: | --------: | ---------- | ------------------ |
| +53300.0% | +1,066 | 22.2% → 98.8% | 2 → 1,068 | `hashCode` | `java.lang.Object` |

##### `hashCode` (`java.lang.Object`)

|    Change | Delta |              % | Samples | Callee                                                 | Location    |
| --------: | ----: | -------------: | ------: | ------------------------------------------------------ | ----------- |
| +49500.0% |  +990 | 100.0% → 92.7% | 2 → 992 | `JVM_IHashCode`                                        | `<unknown>` |
|       new |   +19 |    0.0% → 1.8% |  0 → 19 | `JavaThread::check_special_condition_for_native_trans` | `<unknown>` |
|       new |   +12 |    0.0% → 1.1% |  0 → 12 | `ObjectSynchronizer::FastHashCode`                     | `<unknown>` |
|       new |    +8 |    0.0% → 0.7% |   0 → 8 | `pthread_jit_write_protect_np`                         | `<unknown>` |
|       new |    +2 |    0.0% → 0.2% |   0 → 2 | `JavaFrameAnchor::make_walkable`                       | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

|    Change | Delta |              % | Samples | Callee                              | Location    |
| --------: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
| +39900.0% |  +798 | 100.0% → 80.4% | 2 → 800 | `pthread_jit_write_protect_np`      | `<unknown>` |
|       new |   +51 |    0.0% → 5.1% |  0 → 51 | `SafepointMechanism::process`       | `<unknown>` |
|       new |   +38 |    0.0% → 3.8% |  0 → 38 | `ObjectSynchronizer::FastHashCode`  | `<unknown>` |
|       new |   +36 |    0.0% → 3.6% |  0 → 36 | `stub:pthread_jit_write_protect_np` | `<unknown>` |
|       new |   +13 |    0.0% → 1.3% |  0 → 13 | `JavaFrameAnchor::make_walkable`    | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|   Change | Delta |             % |   Samples | Callee                                                                                                                                                                   | Location    |
| -------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
|  +231.7% |  +672 | 99.0% → 97.6% | 290 → 962 | `__psynch_cvwait`                                                                                                                                                        | `<unknown>` |
| +2000.0% |   +20 |   0.3% → 2.1% |    1 → 21 | `SafepointMechanism::process`                                                                                                                                            | `<unknown>` |
|  removed |    -1 |   0.3% → 0.0% |     1 → 0 | `JavaThread::is_interrupted`                                                                                                                                             | `<unknown>` |
|      new |    +1 |   0.0% → 0.1% |     0 → 1 | `AccessInternal::PostRuntimeDispatch<CardTableBarrierSet::AccessBarrier<544868ull, CardTableBarrierSet>, (AccessInternal::BarrierType)2, 544868ull>::oop_access_barrier` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                | Location    |
| ------: | ----: | ------------: | --------: | ------------------------------------- | ----------- |
| +236.2% |  +692 | 98.3% → 99.7% | 293 → 985 | `Parker::park`                        | `<unknown>` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `JavaThread::is_interrupted`          | `<unknown>` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `java_lang_Thread::get_thread_status` | `<unknown>` |

##### `SafepointSynchronize::block` (`<unknown>`)

|    Change | Delta |             % | Samples | Callee                     | Location    |
| --------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| +10200.0% |  +102 | 50.0% → 98.1% | 1 → 103 | `GenericWaitBarrier::wait` | `<unknown>` |
|   +100.0% |    +1 |  50.0% → 1.9% |   1 → 2 | `thread_self_trap`         | `<unknown>` |

##### `SafepointMechanism::process` (`<unknown>`)

|   Change | Delta |      % | Samples | Callee                        | Location    |
| -------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +5150.0% |  +103 | 100.0% | 2 → 105 | `SafepointSynchronize::block` | `<unknown>` |

##### `GenericWaitBarrier::Cell::wait` (`<unknown>`)

|    Change | Delta |      % | Samples | Callee                | Location    |
| --------: | ----: | -----: | ------: | --------------------- | ----------- |
| +10200.0% |  +102 | 100.0% | 1 → 103 | `semaphore_wait_trap` | `<unknown>` |

##### `GenericWaitBarrier::wait` (`<unknown>`)

|    Change | Delta |      % | Samples | Callee                           | Location    |
| --------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +10200.0% |  +102 | 100.0% | 1 → 103 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|  Change | Delta |              % |  Samples | Callee                                  | Location    |
| ------: | ----: | -------------: | -------: | --------------------------------------- | ----------- |
| +103.8% |   +83 | 100.0% → 99.4% | 80 → 163 | `Thread::call_run`                      | `<unknown>` |
|     new |    +1 |    0.0% → 0.6% |    0 → 1 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|  Change | Delta |      % |  Samples | Callee                | Location    |
| ------: | ----: | -----: | -------: | --------------------- | ----------- |
| +105.0% |   +84 | 100.0% | 80 → 164 | `thread_native_entry` | `<unknown>` |

##### `thread_start` (`<unknown>`)

|  Change | Delta |      % |  Samples | Callee           | Location    |
| ------: | ----: | -----: | -------: | ---------------- | ----------- |
| +105.0% |   +84 | 100.0% | 80 → 164 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                          | Location    |
| ------: | ----: | ------------: | -------: | ------------------------------- | ----------- |
| +118.0% |   +72 | 76.3% → 81.6% | 61 → 133 | `JavaThread::thread_main_inner` | `<unknown>` |
|  +55.6% |   +10 | 22.5% → 17.2% |  18 → 28 | `VMThread::run`                 | `<unknown>` |
|     new |    +2 |   0.0% → 1.2% |    0 → 2 | `WatcherThread::run`            | `<unknown>` |
| removed |    -1 |   1.3% → 0.0% |    1 → 0 | `ThreadsSMRSupport::smr_delete` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                                                   | Location    |
| ------: | ----: | ------------: | -------: | -------------------------------------------------------- | ----------- |
| +120.0% |   +72 | 98.4% → 99.2% | 60 → 132 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
| removed |    -1 |   1.6% → 0.0% |    1 → 0 | `ServiceThread::service_thread_entry`                    | `<unknown>` |
|     new |    +1 |   0.0% → 0.8% |    0 → 1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

| Change | Delta |            % | Samples | Callee             | Location    |
| -----: | ----: | -----------: | ------: | ------------------ | ----------- |
|    new |   +16 | 0.0% → 32.0% |  0 → 16 | `read_stable_mark` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee               | Location    |
| ------: | ----: | -------------: | ------: | -------------------- | ----------- |
| +537.5% |   +43 | 88.9% → 100.0% |  8 → 51 | `__psynch_cvwait`    | `<unknown>` |
| removed |    -1 |   11.1% → 0.0% |   1 → 0 | `_pthread_cond_wait` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------------------------------------- | ----------- |
| +542.9% |   +38 | 100.0% → 97.8% |  7 → 45 | `PlatformMonitor::wait`                                                       | `<unknown>` |
|     new |    +1 |    0.0% → 2.2% |   0 → 1 | `ThreadBlockInVMPreprocess<InFlightMutexRelease>::~ThreadBlockInVMPreprocess` | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| +285.7% |   +20 | 63.6% → 81.8% |  7 → 27 | `ClassFileParser::ClassFileParser`       | `<unknown>` |
|  +50.0% |    +2 | 36.4% → 18.2% |   4 → 6 | `ClassFileParser::create_instance_klass` | `<unknown>` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |             % |   Samples | Callee         | Location                                    |
| ------: | ----: | ------------: | --------: | -------------- | ------------------------------------------- |
| +268.6% |  +325 | 99.2% → 99.8% | 121 → 446 | `invoke`       | `java.util.concurrent.ForkJoinTask`         |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `randomSample` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8`)

|  Change | Delta |      % |   Samples | Callee         | Location                                    |
| ------: | ----: | -----: | --------: | -------------- | ------------------------------------------- |
| +266.4% |  +325 | 100.0% | 122 → 447 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % |   Samples | Callee                           | Location                                                   |
| ------: | ----: | ------------: | --------: | -------------------------------- | ---------------------------------------------------------- |
|  +81.3% |  +100 | 51.2% → 43.8% | 123 → 223 | `distance`                       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +60.0% |    +9 |   6.3% → 4.7% |   15 → 24 | `get`                            | `java.util.ArrayList`                                      |
| +100.0% |    +1 |          0.4% |     1 → 2 | `_new_array_Java`                | `<unknown>`                                                |
| removed |    -1 |   0.4% → 0.0% |     1 → 0 | `counter_overflow Runtime1 stub` | `<unknown>`                                                |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `DeoptimizationBlob`             | `<unknown>`                                                |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % |   Samples | Callee    | Location                                               |
| ------: | ----: | ------------: | --------: | --------- | ------------------------------------------------------ |
|  +95.8% |  +183 | 99.5% → 98.7% | 191 → 374 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +400.0% |    +4 |   0.5% → 1.3% |     1 → 5 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % |   Samples | Callee                   | Location                                               |
| -----: | ----: | ------------: | --------: | ------------------------ | ------------------------------------------------------ |
| +97.4% |  +187 | 99.5% → 99.7% | 192 → 379 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +97.4% |  +187 | 99.5% → 99.7% | 192 → 379 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Callee   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
| +95.8% |  +183 | 100.0% | 191 → 374 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |              % |   Samples | Callee                     | Location                                                  |
| -----: | ----: | -------------: | --------: | -------------------------- | --------------------------------------------------------- |
| +47.0% |  +178 | 100.0% → 99.8% | 379 → 557 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| +46.7% |  +177 | 100.0% → 99.6% | 379 → 556 | `vectorSum`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|    new |    +1 |    0.0% → 0.2% |     0 → 1 | `resolve_opt_virtual_call` | `<unknown>`                                               |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % |   Samples | Callee                           | Location                                                  |
| ------: | ----: | ------------: | --------: | -------------------------------- | --------------------------------------------------------- |
|  +29.4% |   +78 | 69.9% → 61.7% | 265 → 343 | `accumulate`                     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +45.5% |   +15 |   8.7% → 8.6% |   33 → 48 | `get`                            | `java.util.ArrayList`                                     |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `counter_overflow Runtime1 stub` | `<unknown>`                                               |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |           % | Samples | Callee        | Location           |
| ------: | ----: | ----------: | ------: | ------------- | ------------------ |
|     new |    +3 | 0.0% → 1.3% |   0 → 3 | `doubleValue` | `java.lang.Double` |
| removed |    -2 | 1.6% → 0.0% |   2 → 0 | `zero_blocks` | `<unknown>`        |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % | Samples | Callee                           | Location           |
| ------: | ----: | ------------: | ------: | -------------------------------- | ------------------ |
|   -7.5% |    -5 | 25.3% → 18.1% | 67 → 62 | `doubleValue`                    | `java.lang.Double` |
| removed |    -1 |   0.4% → 0.0% |   1 → 0 | `counter_overflow Runtime1 stub` | `<unknown>`        |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |             % | Samples | Callee                      | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------------------------------- |
| +153.8% |   +60 | 95.1% → 92.5% | 39 → 99 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`     |
|     new |    +4 |   0.0% → 3.7% |   0 → 4 | `create`                    | `org.renaissance.core.ModuleLoader` |
| +100.0% |    +2 |   4.9% → 3.7% |   2 → 4 | `createScratchRoot`         | `org.renaissance.core.Launcher`     |

##### `main` (`org.renaissance.core.Launcher`)

|  Change | Delta |      % |  Samples | Callee               | Location                        |
| ------: | ----: | -----: | -------: | -------------------- | ------------------------------- |
| +161.0% |   +66 | 100.0% | 41 → 107 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |             % | Samples | Callee                       | Location                            |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------- |
| +158.8% |   +54 | 87.2% → 88.9% | 34 → 88 | `invoke`                     | `java.lang.reflect.Method`          |
| +120.0% |    +6 | 12.8% → 11.1% |  5 → 11 | `createClassLoaderForModule` | `org.renaissance.core.ModuleLoader` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

|  Change | Delta |             % | Samples | Callee      | Location                                    |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------------- |
| +150.0% |   +48 | 94.1% → 92.0% | 32 → 80 | `main`      | `org.renaissance.harness.RenaissanceSuite$` |
| +250.0% |    +5 |   5.9% → 8.0% |   2 → 7 | `loadClass` | `java.lang.ClassLoader`                     |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee                | Location                                    |
| ------: | ----: | ------------: | ------: | --------------------- | ------------------------------------------- |
| +136.8% |   +26 | 59.4% → 56.3% | 19 → 45 | `runBenchmarks`       | `org.renaissance.harness.RenaissanceSuite$` |
| +200.0% |    +8 | 12.5% → 15.0% |  4 → 12 | `<clinit>`            | `scala.Predef$`                             |
| +400.0% |    +4 |   3.1% → 6.3% |   1 → 5 | `loadClass`           | `java.lang.ClassLoader`                     |
| +200.0% |    +2 |   3.1% → 3.8% |   1 → 3 | `excludeIncompatible` | `org.renaissance.harness.RenaissanceSuite$` |
| +200.0% |    +2 |   3.1% → 3.8% |   1 → 3 | `apply`               | `scala.util.Try$`                           |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % |  Samples | Callee    | Location            |
| -----: | ----: | ------------: | -------: | --------- | ------------------- |
| +51.9% |   +40 | 93.9% → 95.1% | 77 → 117 | `forEach` | `java.util.HashMap` |
| +20.0% |    +1 |   6.1% → 4.9% |    5 → 6 | `<init>`  | `java.util.HashMap` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |              % |  Samples | Callee          | Location            |
| -----: | ----: | -------------: | -------: | --------------- | ------------------- |
| +53.4% |   +39 | 100.0% → 98.2% | 73 → 112 | `merge`         | `java.util.HashMap` |
|    new |    +2 |    0.0% → 1.8% |    0 → 2 | `SafepointBlob` | `<unknown>`         |

##### `park` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % |   Samples | Callee                                         | Location    |
| ------: | ----: | ------------: | --------: | ---------------------------------------------- | ----------- |
| +231.5% |  +690 | 99.3% → 99.8% | 298 → 988 | `Unsafe_Park`                                  | `<unknown>` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `JavaThreadParkedState::JavaThreadParkedState` | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `Parker::park`                                 | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|  Change | Delta |      % |   Samples | Callee | Location                   |
| ------: | ----: | -----: | --------: | ------ | -------------------------- |
| +196.6% |  +580 | 100.0% | 295 → 875 | `park` | `jdk.internal.misc.Unsafe` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|   Change | Delta |             % |   Samples | Callee      | Location                                 |
| -------: | ----: | ------------: | --------: | ----------- | ---------------------------------------- |
|  +233.5% |  +383 | 97.0% → 82.3% | 164 → 547 | `park`      | `java.util.concurrent.locks.LockSupport` |
| +2200.0% |  +110 |  3.0% → 17.3% |   5 → 115 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |      % |   Samples | Callee   | Location                            |
| ------: | ----: | -----: | --------: | -------- | ----------------------------------- |
| +168.3% |  +436 | 100.0% | 259 → 695 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|  Change | Delta |      % |   Samples | Callee | Location                                                               |
| ------: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
| +266.4% |  +325 | 100.0% | 122 → 447 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % |   Samples | Callee                           | Location                            |
| -----: | ----: | ------------: | --------: | -------------------------------- | ----------------------------------- |
| +89.0% |  +235 | 97.8% → 99.0% | 264 → 499 | `doExec`                         | `java.util.concurrent.ForkJoinTask` |
|    new |    +2 |   0.0% → 0.4% |     0 → 2 | `counter_overflow Runtime1 stub` | `<unknown>`                         |
|    new |    +1 |   0.0% → 0.2% |     0 → 1 | `tryCompensate`                  | `java.util.concurrent.ForkJoinPool` |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

|   Change | Delta |      % | Samples | Callee | Location                   |
| -------: | ----: | -----: | ------: | ------ | -------------------------- |
| +2200.0% |  +110 | 100.0% | 5 → 115 | `park` | `jdk.internal.misc.Unsafe` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |             % | Samples | Callee             | Location                                            |
| ------: | ----: | ------------: | ------: | ------------------ | --------------------------------------------------- |
| +155.9% |   +53 | 97.1% → 93.5% | 34 → 87 | `invoke`           | `java.lang.invoke.LambdaForm$MH.0x000000c001009800` |
| +400.0% |    +4 |   2.9% → 5.4% |   1 → 5 | `invokeStatic`     | `java.lang.invoke.DirectMethodHandle$Holder`        |
|     new |    +1 |   0.0% → 1.1% |   0 → 1 | `delegate`         | `java.lang.invoke.DelegatingMethodHandle$Holder`    |
|     new |    +1 |   0.0% → 1.1% |   0 → 1 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder`        |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                                         | Location    |
| ------: | ----: | ------------: | -------: | ---------------------------------------------- | ----------- |
|  +88.7% |   +47 | 88.3% → 75.8% | 53 → 100 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
| +314.3% |   +22 | 11.7% → 22.0% |   7 → 29 | `CompileQueue::get`                            | `<unknown>` |
|     new |    +2 |   0.0% → 1.5% |    0 → 2 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |
|     new |    +1 |   0.0% → 0.8% |    0 → 1 | `CompileTaskWrapper::~CompileTaskWrapper`      | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|  +74.4% |   +29 | 73.6% → 68.0% | 39 → 68 | `C2Compiler::compile_method`    | `<unknown>` |
| +100.0% |   +14 | 26.4% → 28.0% | 14 → 28 | `Compiler::compile_method`      | `<unknown>` |
|     new |    +1 |   0.0% → 1.0% |   0 → 1 | `ciEnv::~ciEnv`                 | `<unknown>` |
|     new |    +1 |   0.0% → 1.0% |   0 → 1 | `CompilationLog::log_compile`   | `<unknown>` |
|     new |    +1 |   0.0% → 1.0% |   0 → 1 | `ciEnv::get_method_from_handle` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| +65.0% |   +13 | 51.3% → 48.5% | 20 → 33 | `Compile::Code_Gen`            | `<unknown>` |
| +78.6% |   +11 | 35.9% → 36.8% | 14 → 25 | `Compile::Optimize`            | `<unknown>` |
|    new |    +3 |   0.0% → 4.4% |   0 → 3 | `CallGenerator::for_inline`    | `<unknown>` |
| +20.0% |    +1 |  12.8% → 8.8% |   5 → 6 | `ParseGenerator::generate`     | `<unknown>` |
|    new |    +1 |   0.0% → 1.5% |   0 → 1 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +74.4% |   +29 | 100.0% | 39 → 68 | `Compile::Compile` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee          | Location    |
| ------: | ----: | -----: | ------: | --------------- | ----------- |
| +314.3% |   +22 | 100.0% |  7 → 29 | `Monitor::wait` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +92.3% |   +12 | 92.9% → 92.6% | 13 → 25 | `Compilation::compile_java_method` | `<unknown>` |
|    new |    +1 |   0.0% → 3.7% |   0 → 1 | `Compilation::emit_code_body`      | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +92.9% |   +13 | 100.0% | 14 → 27 | `Compilation::compile_method` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|     new |    +4 |  0.0% → 12.1% |   0 → 4 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
|  +25.0% |    +3 | 60.0% → 45.5% | 12 → 15 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
|  +50.0% |    +3 | 30.0% → 27.3% |   6 → 9 | `Matcher::match`                  | `<unknown>` |
| +100.0% |    +2 | 10.0% → 12.1% |   2 → 4 | `PhaseOutput::Output`             | `<unknown>` |
|     new |    +1 |   0.0% → 3.0% |   0 → 1 | `PhaseOutput::install_code`       | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| +116.7% |    +7 | 46.2% → 52.0% |  6 → 13 | `Compilation::build_hir`      | `<unknown>` |
| +100.0% |    +5 | 38.5% → 40.0% |  5 → 10 | `Compilation::emit_lir`       | `<unknown>` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `Compilation::emit_code_body` | `<unknown>` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `TraceTime::~TraceTime`       | `<unknown>` |
|     new |    +1 |   0.0% → 4.0% |   0 → 1 | `IR::IR`                      | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| +150.0% |    +9 |         75.0% |  6 → 15 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| +400.0% |    +4 | 12.5% → 25.0% |   1 → 5 | `PhaseIterGVN::optimize`         | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `Chunk::next_chop`               | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| +160.0% |    +8 | 35.7% → 52.0% |  5 → 13 | `PhaseIdealLoop::optimize`       | `<unknown>` |
| +133.3% |    +4 | 21.4% → 28.0% |   3 → 7 | `Compile::optimize_loops`        | `<unknown>` |
| removed |    -3 |  21.4% → 0.0% |   3 → 0 | `PhaseCCP::PhaseCCP`             | `<unknown>` |
|     new |    +2 |   0.0% → 8.0% |   0 → 2 | `PhaseIterGVN::optimize`         | `<unknown>` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `Compile::final_graph_reshaping` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| +200.0% |    +4 | 33.3% → 40.0% |   2 → 6 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |
| +100.0% |    +1 | 16.7% → 13.3% |   1 → 2 | `PhaseIdealLoop::Dominators`      | `<unknown>` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `ProjNode::is_CFG`                | `<unknown>` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `MultiNode::is_CFG`               | `<unknown>` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `ProjNode::pinned`                | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +150.0% |    +9 | 100.0% |  6 → 15 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee          | Location    |
| ------: | ----: | ------------: | ------: | --------------- | ----------- |
| +120.0% |    +6 | 83.3% → 84.6% |  5 → 11 | `IR::IR`        | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `Convert::hash` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------- |
| +600.0% |    +6 | 100.0% → 87.5% |   1 → 7 | `PhaseIterGVN::transform_old` | `<unknown>` |
|     new |    +1 |   0.0% → 12.5% |   0 → 1 | `PhiNode::Ideal`              | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                               | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------ | ----------- |
| +100.0% |    +5 | 100.0% → 90.9% |  5 → 10 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
|     new |    +1 |    0.0% → 9.1% |   0 → 1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `PhaseIterGVN::subsume_node` | `<unknown>` |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `RootNode::Ideal`            | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `StoreNode::Ideal`           | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `RegionNode::Ideal`          | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `HaltNode::Ideal`            | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                                      | Location    |
| -----: | ----: | -------------: | ------: | ------------------------------------------- | ----------- |
| +80.0% |    +4 | 100.0% → 90.0% |   5 → 9 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|    new |    +1 |   0.0% → 10.0% |   0 → 1 | `GraphBuilder::invoke`                      | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|  Change | Delta |     % | Samples | Callee                       | Location    |
| ------: | ----: | ----: | ------: | ---------------------------- | ----------- |
| +100.0% |    +4 | 80.0% |   4 → 8 | `LinearScan::do_linear_scan` | `<unknown>` |
| +100.0% |    +1 | 20.0% |   1 → 2 | `BlockList::iterate_forward` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                 | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `ciObjectFactory::create_new_metadata` | `<unknown>` |

##### `run` (`org.renaissance.jdk.concurrent.FjKmeans`)

|  Change | Delta |            % | Samples | Callee      | Location                |
| ------: | ----: | -----------: | ------: | ----------- | ----------------------- |
| removed |    -4 | 80.0% → 0.0% |   4 → 0 | `<clinit>`  | `scala.Predef$`         |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `loadClass` | `java.lang.ClassLoader` |

##### `PhaseCCP::analyze` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                   | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `PhaseCCP::push_child_nodes_to_worklist` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `StoreNode::bottom_type`                 | `<unknown>` |

##### `PhaseCCP::PhaseCCP` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseCCP::analyze` | `<unknown>` |

##### `Matcher::find_shared` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `Matcher::find_shared_visit` | `<unknown>` |

##### `SafepointSynchronize::do_cleanup_tasks` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SubTasksDone::SubTasksDone`   | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `NamedThread::is_Named_thread` | `<unknown>` |

##### `setDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % | Samples | Callee          | Location                            |
| -----: | ----: | -----: | ------: | --------------- | ----------------------------------- |
| -20.0% |    -2 | 100.0% |  10 → 8 | `signalWaiters` | `java.util.concurrent.ForkJoinTask` |

##### `PredictedCallGenerator::generate` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
| -50.0% |    -2 |       100.0% |   4 → 2 | `ParseGenerator::generate`         | `<unknown>` |
| -50.0% |    -1 |        50.0% |   2 → 1 | `PredictedCallGenerator::generate` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `GraphKit::null_check_common`      | `<unknown>` |

##### `Parse::do_call` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|  -75.0% |    -3 | 80.0% → 33.3% |   4 → 1 | `ParseGenerator::generate`         | `<unknown>` |
|  -50.0% |    -2 | 80.0% → 66.7% |   4 → 2 | `PredictedCallGenerator::generate` | `<unknown>` |
| removed |    -2 |  40.0% → 0.0% |   2 → 0 | `Compile::call_generator`          | `<unknown>` |

##### `JVM_StartThread` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                   | Location    |
| ------: | ----: | -----------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Mutex::lock`            | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `JavaThread::JavaThread` | `<unknown>` |

##### `start0` (`java.lang.Thread`)

|  Change | Delta |             % | Samples | Callee            | Location    |
| ------: | ----: | ------------: | ------: | ----------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `JVM_StartThread` | `<unknown>` |

##### `start` (`java.lang.Thread`)

|  Change | Delta |             % | Samples | Callee   | Location           |
| ------: | ----: | ------------: | ------: | -------- | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `start0` | `java.lang.Thread` |

##### `start` (`java.lang.System$2`)

|  Change | Delta |             % | Samples | Callee  | Location           |
| ------: | ----: | ------------: | ------: | ------- | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `start` | `java.lang.Thread` |

##### `start` (`jdk.internal.vm.SharedThreadContainer`)

|  Change | Delta |             % | Samples | Callee  | Location             |
| ------: | ----: | ------------: | ------: | ------- | -------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `start` | `java.lang.System$2` |

##### `createWorker` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % | Samples | Callee  | Location                                |
| ------: | ----: | ------------: | ------: | ------- | --------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `start` | `jdk.internal.vm.SharedThreadContainer` |

##### `executeOperation` (`org.renaissance.harness.ExecutionDriver`)

|  Change | Delta |             % | Samples | Callee     | Location                                                             |
| ------: | ----: | ------------: | ------: | ---------- | -------------------------------------------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `run`      | `org.renaissance.jdk.concurrent.FjKmeans`                            |
|     new |    +3 | 0.0% → 100.0% |   0 → 3 | `validate` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000c0011a7778` |

##### `SharedRuntime::find_callee_info_helper` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `CompiledICLocker::CompiledICLocker` | `<unknown>` |

##### `Runtime1::counter_overflow` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                     | Location    |
| -----: | ----: | -------------: | ------: | -------------------------- | ----------- |
| -66.7% |    -4 | 100.0% → 50.0% |   6 → 2 | `CompilationPolicy::event` | `<unknown>` |
|    new |    +2 |   0.0% → 50.0% |   0 → 2 | `CodeCache::find_blob`     | `<unknown>` |

##### `counter_overflow Runtime1 stub` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `Runtime1::counter_overflow` | `<unknown>` |

##### `InstanceKlass::lookup_osr_nmethod` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Mutex::lock_without_safepoint_check` | `<unknown>` |

##### `InstanceKlass::find_local_field` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `JavaFieldStream::JavaFieldStream` | `<unknown>` |

##### `InstanceKlass::find_field` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `InstanceKlass::find_local_field` | `<unknown>` |

##### `SubTasksDone::SubTasksDone` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee         | Location    |
| ------: | ----: | ------------: | ------: | -------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `AllocateHeap` | `<unknown>` |

##### `SymbolTable::lookup_only` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                   | Location    |
| ------: | ----: | -----------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SymbolTable::do_lookup` | `<unknown>` |

##### `ClassFileParser::mangle_hidden_class_name` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SymbolTable::new_symbol` | `<unknown>` |

##### `<clinit>` (`scopt.OptionParser`)

|  Change | Delta |             % | Samples | Callee     | Location                  |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<clinit>` | `scala.runtime.LazyVals$` |

##### `jvmVersionMin` (`org.renaissance.core.BenchmarkDescriptor`)

|  Change | Delta |             % | Samples | Callee         | Location                               |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `linkCallSite` | `java.lang.invoke.MethodHandleNatives` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Callee   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Callee   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |            % | Samples | Callee       | Location           |
| ------: | ----: | -----------: | ------: | ------------ | ------------------ |
| removed |    -2 | 28.6% → 0.0% |   2 → 0 | `nextDouble` | `java.util.Random` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `valueOf`    | `java.lang.Double` |

##### `selectBenchmarks` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee    | Location                            |
| ------: | ----: | ------------: | ------: | --------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `foreach` | `scala.collection.AbstractIterable` |

##### `findCommand$1` (`scopt.ORunner$`)

|  Change | Delta |             % | Samples | Callee                     | Location                               |
| ------: | ----: | ------------: | ------: | -------------------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `linkMethodHandleConstant` | `java.lang.invoke.MethodHandleNatives` |

##### `next` (`java.util.Random`)

|  Change | Delta |             % | Samples | Callee          | Location                                 |
| ------: | ----: | ------------: | ------: | --------------- | ---------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `compareAndSet` | `java.util.concurrent.atomic.AtomicLong` |

##### `nextDouble` (`java.util.Random`)

|  Change | Delta |             % | Samples | Callee | Location           |
| ------: | ----: | ------------: | ------: | ------ | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `next` | `java.util.Random` |

##### `replace` (`java.lang.String`)

|  Change | Delta |             % | Samples | Callee    | Location                 |
| ------: | ----: | ------------: | ------: | --------- | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `replace` | `java.lang.StringLatin1` |

##### `<init>` (`java.lang.invoke.InnerClassLambdaMetafactory`)

|  Change | Delta |             % | Samples | Callee    | Location           |
| ------: | ----: | ------------: | ------: | --------- | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `replace` | `java.lang.String` |

##### `reset` (`java.util.zip.Inflater`)

|  Change | Delta |             % | Samples | Callee    | Location                                    |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `address` | `java.util.zip.Inflater$InflaterZStreamRef` |

##### `releaseInflater` (`java.util.zip.ZipFile$CleanableResource`)

|  Change | Delta |             % | Samples | Callee  | Location                 |
| ------: | ----: | ------------: | ------: | ------- | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `reset` | `java.util.zip.Inflater` |

##### `run` (`java.util.zip.ZipFile$InflaterCleanupAction`)

|  Change | Delta |             % | Samples | Callee            | Location                                  |
| ------: | ----: | ------------: | ------: | ----------------- | ----------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `releaseInflater` | `java.util.zip.ZipFile$CleanableResource` |

##### `close` (`java.util.zip.ZipFile$ZipFileInflaterInputStream`)

|  Change | Delta |             % | Samples | Callee  | Location                            |
| ------: | ----: | ------------: | ------: | ------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `clean` | `jdk.internal.ref.PhantomCleanable` |

##### `<clinit>` (`scala.runtime.LazyVals$`)

|  Change | Delta |             % | Samples | Callee      | Location                |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `loadClass` | `java.lang.ClassLoader` |

##### `TypeInstPtr::make` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `TypeOopPtr::TypeOopPtr` | `<unknown>` |

##### `PhaseCCP::push_child_nodes_to_worklist` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `TypeInstPtr::add_offset` | `<unknown>` |

##### `Compile::call_generator` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                     | Location    |
| ------: | ----: | -----------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Compile::find_intrinsic`  | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `InlineTree::ok_to_inline` | `<unknown>` |

##### `Matcher::find_shared_visit` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                 | Location    |
| ------: | ----: | -----------: | ------: | ---------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `LoadINode::ideal_reg` | `<unknown>` |

##### `LIR_Assembler::mem2reg` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::as_Address` | `<unknown>` |

##### `LIR_Assembler::emit_lir_list` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::mem2reg` | `<unknown>` |

##### `LIR_Assembler::emit_code` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::emit_lir_list` | `<unknown>` |

##### `ciField::ciField` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `InstanceKlass::find_field` | `<unknown>` |

##### `ciEnv::get_field_by_index_impl` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciField::ciField` | `<unknown>` |

##### `ciEnv::get_field_by_index` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciEnv::get_field_by_index_impl` | `<unknown>` |

##### `ciBytecodeStream::get_field` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciEnv::get_field_by_index` | `<unknown>` |

##### `GraphBuilder::access_field` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ciBytecodeStream::get_field` | `<unknown>` |

##### `GraphBuilder::try_method_handle_inline` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::try_inline` | `<unknown>` |

##### `PhaseChaitin::build_ifg_virtual` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `IndexSetIterator::advance_and_next` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|   Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| -------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  +233.1% |  +373 | 12.3% → 13.7% | 160 → 533 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|      new |  +148 |   0.0% → 3.8% |   0 → 148 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|      new |  +112 |   0.0% → 2.9% |   0 → 112 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|      new |  +111 |   0.0% → 2.9% |   0 → 111 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +2120.0% |  +106 |   0.4% → 2.9% |   5 → 111 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|      new |   +96 |   0.0% → 2.5% |    0 → 96 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|      new |   +89 |   0.0% → 2.3% |    0 → 89 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|      new |   +61 |   0.0% → 1.6% |    0 → 61 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|   +97.6% |   +41 |   3.2% → 2.1% |   42 → 83 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|      new |   +34 |   0.0% → 0.9% |    0 → 34 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +230.8% |   +30 |   1.0% → 1.1% |   13 → 43 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +200.0% |   +28 |          1.1% |   14 → 42 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  +156.3% |   +25 |   1.2% → 1.1% |   16 → 41 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  +266.7% |   +24 |   0.7% → 0.9% |    9 → 33 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  +366.7% |   +22 |   0.5% → 0.7% |    6 → 28 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  +500.0% |   +20 |   0.3% → 0.6% |    4 → 24 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  +500.0% |   +20 |   0.3% → 0.6% |    4 → 24 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|   +75.0% |   +18 |   1.9% → 1.1% |   24 → 42 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  +128.6% |   +18 |   1.1% → 0.8% |   14 → 32 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| +1800.0% |   +18 |   0.1% → 0.5% |    1 → 19 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |            % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -50.0% |    -5 |  0.8% → 0.1% |  10 → 5 | `doubleValue` (`java.lang.Double`) ← `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -80.0% |    -4 | 0.4% → <0.1% |   5 → 1 | `doubleValue` (`java.lang.Double`) ← `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `add` (`java.util.ArrayList`) ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -60.0% |    -3 |  0.4% → 0.1% |   5 → 2 | `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -33.3% |    -3 |  0.7% → 0.2% |   9 → 6 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                  |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -75.0% |    -3 | 0.3% → <0.1% |   4 → 1 | `forward_copy_longs` ← `arrayof_jint_disjoint_arraycopy` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -3 |  0.2% → 0.0% |   3 → 0 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy` ← `addAll` (`java.util.ArrayList`) ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000008001186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `doubleValue` (`java.lang.Double`) ← `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  -40.0% |    -2 |  0.4% → 0.1% |   5 → 3 | `computeIfAbsent` (`java.util.HashMap`) ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                 |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `doubleValue` (`java.lang.Double`) ← `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -50.0% |    -2 |  0.3% → 0.1% |   4 → 2 | `doubleValue` (`java.lang.Double`) ← `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `_platform_memset` ← `MemAllocator::allocate` ← `CollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x0000008001186d88`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `elementData` (`java.util.ArrayList`) ← `get` ← `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  -50.0% |    -2 |  0.3% → 0.1% |   4 → 2 | `elementData` (`java.util.ArrayList`) ← `get` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -66.7% |    -2 | 0.2% → <0.1% |   3 → 1 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -2 |  0.2% → 0.0% |   2 → 0 | `compareAndSet` (`java.util.concurrent.atomic.AtomicLong`) ← `next` (`java.util.Random`) ← `nextDouble` ← `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `accept` (`java.util.stream.IntPipeline$1$1`) ← `forEachRemaining` (`java.util.stream.Streams$RangeIntSpliterator`) ← `forEachRemaining` (`java.util.Spliterator$OfInt`) ← `copyInto` (`java.util.stream.AbstractPipeline`) ← `wrapAndCopyInto` ← `evaluate` ← `evaluateToArrayNode` ← `toArray` (`java.util.stream.ReferencePipeline`) ← `lambda$generateData$5` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `accept` (`java.util.stream.IntPipeline$1$1`) ← `forEachRemaining` (`java.util.stream.Streams$RangeIntSpliterator`) ← `forEachRemaining` (`java.util.Spliterator$OfInt`) ← `copyInto` (`java.util.stream.AbstractPipeline`) ← `wrapAndCopyInto` ← `evaluateSequential` (`java.util.stream.ReduceOps$ReduceOp`) ← `evaluate` (`java.util.stream.AbstractPipeline`) ← `collect` (`java.util.stream.ReferencePipeline`) ← `generateData` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `setUpBeforeAll` (`org.renaissance.jdk.concurrent.FjKmeans`) ← `executeBenchmark` (`org.renaissance.harness.ExecutionDriver`) ← `runBenchmarks$$anonfun$1` (`org.renaissance.harness.RenaissanceSuite$`) ← `applyVoid` (`org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000800111efe0`) ← `apply` (`scala.runtime.function.JProcedure1`) ← `apply` ← `foreach` (`scala.collection.immutable.List`) ← `runBenchmarks` (`org.renaissance.harness.RenaissanceSuite$`) ← `main` ← `main` (`org.renaissance.harness.RenaissanceSuite`) ← `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x0000008001004800`) ← `invoke` (`java.lang.invoke.LambdaForm$MH.0x0000008001009800`) ← `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`) ← `invoke` ← `invoke` (`java.lang.reflect.Method`) ← `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`) ← `launchHarnessClass` ← `main`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
