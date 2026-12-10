# Sampling profile

Collected 3,879 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Native            | 60.1% |   2,330 |
| Ours              | 26.8% |   1,041 |
| Standard library  | 10.3% |     398 |
| Compiler          |  1.8% |      70 |
| JIT               |  0.5% |      19 |
| Garbage collector |  0.4% |      17 |
| Unknown           |  0.1% |       4 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 3,588 samples (92.5%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 3,588 samples (92.5%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 2,901 samples (74.8%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   ├── 1,852 samples (47.7%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │   ├── … 1,343 samples (34.6%, self 2.4%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │   │   ├── 1,165 samples (30.0%, self 2.0%) computeIfAbsent at java.util.HashMap
│       │   │   │   │   └── 1,080 samples (27.8%) hash
│       │   │   │   │       └── 1,068 samples (27.5%, self 0.9%) hashCode at java.lang.Object
│       │   │   │   │           ├── 992 samples (25.6%, self 1.3%) JVM_IHashCode
│       │   │   │   │           │   ├── 800 samples (20.6%) pthread_jit_write_protect_np
│       │   │   │   │           │   ├── … 49 samples (1.3%, self 2.7% globally) semaphore_wait_trap
│       │   │   │   │           │   ├── 38 samples (1.0%, self 0.6%) ObjectSynchronizer::FastHashCode
│       │   │   │   │           │   │   └── 16 samples (0.4%) read_stable_mark
│       │   │   │   │           │   └── 36 samples (0.9%) stub:pthread_jit_write_protect_np
│       │   │   │   │           └── 41 samples (1.1%) 4 more callees, led by (0.5%) JavaThread::check_special_condition_for_native_trans
│       │   │   │   ├── 54 samples (1.4%) add at java.util.ArrayList
│       │   │   │   │   └── … 40 samples (1.0%) grow at java.util.ArrayList
│       │   │   │   │       └── … 22 samples (0.6%) copyOf at java.util.Arrays
│       │   │   │   └── 30 samples (0.8%) 4 more callees, led by (0.6%) get at java.util.ArrayList
│       │   │   └── … 509 samples (13.1%, self 6.7%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       ├── 223 samples (5.7%, self 5.7%) distance
│       │   │       └── 27 samples (0.7%) 3 more callees, led by (0.6%) get at java.util.ArrayList
│       │   ├── 558 samples (14.4%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │   └── … 556 samples (14.3%, self 4.3%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       ├── 343 samples (8.8%, self 7.2%) accumulate
│       │   │       │   └── 62 samples (1.6%) doubleValue at java.lang.Double
│       │   │       └── 48 samples (1.2%) get at java.util.ArrayList
│       │   │           └── 48 samples (1.2%, self 2.2% globally) elementData
│       │   ├── … 111 samples (2.9%) merge at java.util.HashMap
│       │   │   └── 100 samples (2.6%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a3ab0
│       │   │       └── 100 samples (2.6%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │           ├── 71 samples (1.8%) addAll at java.util.ArrayList
│       │   │           │   ├── … 17 samples (0.4%, self 1.4% globally) forward_copy_longs
│       │   │           │   └── 40 samples (1.0%) 2 more callees, led by (0.7%) toArray
│       │   │           └── … 18 samples (0.5%) arrayof_jint_disjoint_arraycopy
│       │   └── 366 samples (9.4%) 9 more callees, led by (8.7%) join at java.util.concurrent.ForkJoinTask
│       └── 665 samples (17.1%) awaitWork
│           ├── … 533 samples (13.7%, self 26.1% globally) __psynch_cvwait
│           └── 115 samples (3.0%) parkUntil at java.util.concurrent.locks.LockSupport …
└── 291 samples (7.5%) 8 more root frames, led by (4.2%) thread_start
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                            | Location                                                   |
| ----: | ------: | ----------------------------------- | ---------------------------------------------------------- |
| 26.1% |   1,013 | `__psynch_cvwait`                   | `<unknown>`                                                |
| 21.1% |     818 | `pthread_jit_write_protect_np`      | `<unknown>`                                                |
|  7.2% |     281 | `accumulate`                        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  6.7% |     259 | `findNearestCentroid`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  5.7% |     220 | `distance`                          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  4.3% |     165 | `vectorSum`                         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  2.7% |     103 | `semaphore_wait_trap`               | `<unknown>`                                                |
|  2.4% |      94 | `collectClusters`                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  2.2% |      85 | `elementData`                       | `java.util.ArrayList`                                      |
|  2.0% |      79 | `computeIfAbsent`                   | `java.util.HashMap`                                        |
|  1.7% |      65 | `doubleValue`                       | `java.lang.Double`                                         |
|  1.4% |      55 | `forward_copy_longs`                | `<unknown>`                                                |
|  1.3% |      52 | `JVM_IHashCode`                     | `<unknown>`                                                |
|  1.0% |      37 | `hashCode`                          | `java.lang.Object`                                         |
|  1.0% |      37 | `stub:pthread_jit_write_protect_np` | `<unknown>`                                                |
|  0.9% |      34 | `ObjectSynchronizer::FastHashCode`  | `<unknown>`                                                |
|  0.7% |      29 | `__psynch_mutexwait`                | `<unknown>`                                                |
|  0.5% |      20 | `read_stable_mark`                  | `<unknown>`                                                |
|  0.4% |      17 | `grow`                              | `java.util.ArrayList`                                      |
|  0.4% |      17 | `__psynch_cvsignal`                 | `<unknown>`                                                |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                            | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 26.1% |   1,013 | `__psynch_cvwait`                   | `<unknown>` |
| 21.1% |     818 | `pthread_jit_write_protect_np`      | `<unknown>` |
|  2.7% |     103 | `semaphore_wait_trap`               | `<unknown>` |
|  1.4% |      55 | `forward_copy_longs`                | `<unknown>` |
|  1.3% |      52 | `JVM_IHashCode`                     | `<unknown>` |
|  1.0% |      37 | `stub:pthread_jit_write_protect_np` | `<unknown>` |
|  0.9% |      34 | `ObjectSynchronizer::FastHashCode`  | `<unknown>` |
|  0.7% |      29 | `__psynch_mutexwait`                | `<unknown>` |
|  0.5% |      20 | `read_stable_mark`                  | `<unknown>` |
|  0.4% |      17 | `__psynch_cvsignal`                 | `<unknown>` |
|  0.4% |      15 | `JavaFrameAnchor::make_walkable`    | `<unknown>` |
|  0.3% |      12 | `inflate_fast`                      | `<unknown>` |
|  0.2% |       8 | `_platform_memset`                  | `<unknown>` |
|  0.2% |       6 | `InstanceKlass::find_method_index`  | `<unknown>` |
|  0.1% |       5 | `arrayof_jint_disjoint_arraycopy`   | `<unknown>` |
|  0.1% |       5 | `__semwait_signal`                  | `<unknown>` |
|  0.1% |       4 | `_tlv_get_addr`                     | `<unknown>` |
|  0.1% |       4 | `arrayof_oop_disjoint_arraycopy`    | `<unknown>` |
|  0.1% |       3 | `ClassFileParser::parse_method`     | `<unknown>` |
|  0.1% |       3 | `_platform_memmove`                 | `<unknown>` |

##### Ours

|     % | Samples | Function                   | Location                                                               |
| ----: | ------: | -------------------------- | ---------------------------------------------------------------------- |
|  7.2% |     281 | `accumulate`               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  6.7% |     259 | `findNearestCentroid`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  5.7% |     220 | `distance`                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  4.3% |     165 | `vectorSum`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  2.4% |      94 | `collectClusters`          | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  0.2% |       6 | `lambda$generateData$3`    | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  0.1% |       2 | `compute`                  | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
|  0.1% |       2 | `forkThreshold`            | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  0.1% |       2 | `add`                      | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  0.1% |       2 | `createSubtask`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| <0.1% |       1 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| <0.1% |       1 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
| <0.1% |       1 | `accept`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8` |
| <0.1% |       1 | `combineResults`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| <0.1% |       1 | `combineResults`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| <0.1% |       1 | `<init>`                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| <0.1% |       1 | `apply`                    | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a1980` |
| <0.1% |       1 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |

##### Standard library

|     % | Samples | Function           | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
|  2.2% |      85 | `elementData`      | `java.util.ArrayList`                         |
|  2.0% |      79 | `computeIfAbsent`  | `java.util.HashMap`                           |
|  1.7% |      65 | `doubleValue`      | `java.lang.Double`                            |
|  1.0% |      37 | `hashCode`         | `java.lang.Object`                            |
|  0.4% |      17 | `grow`             | `java.util.ArrayList`                         |
|  0.4% |      14 | `copyOf`           | `java.util.Arrays`                            |
|  0.4% |      14 | `add`              | `java.util.ArrayList`                         |
|  0.3% |      13 | `hash`             | `java.util.HashMap`                           |
|  0.2% |       9 | `checkIndex`       | `java.util.Objects`                           |
|  0.1% |       4 | `runWorker`        | `java.util.concurrent.ForkJoinPool`           |
|  0.1% |       4 | `merge`            | `java.util.HashMap`                           |
|  0.1% |       4 | `putVal`           | `java.util.HashMap`                           |
|  0.1% |       3 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.1% |       3 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.1% |       3 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`           |
|  0.1% |       2 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|  0.1% |       2 | `forEach`          | `java.util.HashMap`                           |
|  0.1% |       2 | `SH`               | `java.util.zip.ZipUtils`                      |
| <0.1% |       1 | `park`             | `jdk.internal.misc.Unsafe`                    |
| <0.1% |       1 | `load0`            | `java.util.Properties`                        |

##### Compiler

|     % | Samples | Function                                                           | Location    |
| ----: | ------: | ------------------------------------------------------------------ | ----------- |
|  0.1% |       4 | `PhaseLive::compute`                                               | `<unknown>` |
|  0.1% |       3 | `PhaseChaitin::elide_copy`                                         | `<unknown>` |
|  0.1% |       2 | `GraphBuilder::iterate_bytecodes_for_block`                        | `<unknown>` |
|  0.1% |       2 | `ciObjectFactory::get_metadata`                                    | `<unknown>` |
|  0.1% |       2 | `RootNode::Ideal`                                                  | `<unknown>` |
|  0.1% |       2 | `LIR_OpVisitState::visit`                                          | `<unknown>` |
|  0.1% |       2 | `LinearScanWalker::alloc_locked_reg`                               | `<unknown>` |
|  0.1% |       2 | `Scheduling::ComputeRegisterAntidependencies`                      | `<unknown>` |
| <0.1% |       1 | `LIRGenerator::do_Return`                                          | `<unknown>` |
| <0.1% |       1 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` | `<unknown>` |
| <0.1% |       1 | `PhaseChaitin::build_ifg_physical`                                 | `<unknown>` |
| <0.1% |       1 | `ciEnv::get_klass_by_index`                                        | `<unknown>` |
| <0.1% |       1 | `PhaseCFG::partial_latency_of_defs`                                | `<unknown>` |
| <0.1% |       1 | `GraphBuilder::invoke`                                             | `<unknown>` |
| <0.1% |       1 | `Node::unique_ctrl_out_or_null`                                    | `<unknown>` |
| <0.1% |       1 | `PhaseIdealLoop::build_loop_late_post_work`                        | `<unknown>` |
| <0.1% |       1 | `PhaseIdealLoop::build_loop_late`                                  | `<unknown>` |
| <0.1% |       1 | `ciInstanceKlass::get_field_by_offset`                             | `<unknown>` |
| <0.1% |       1 | `TypeOopPtr::TypeOopPtr`                                           | `<unknown>` |
| <0.1% |       1 | `PhaseChaitin::split_DEF`                                          | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 95.0% |     962 | `Parker::park`          | `<unknown>` |
|  5.0% |      51 | `PlatformMonitor::wait` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                     | Location           |
| ----: | ------: | -------------------------- | ------------------ |
| 97.8% |     800 | `JVM_IHashCode`            | `<unknown>`        |
|  1.0% |       8 | `hashCode`                 | `java.lang.Object` |
|  0.4% |       3 | `OptoRuntime::new_array_C` | `<unknown>`        |
|  0.4% |       3 | `Unsafe_Park`              | `<unknown>`        |
|  0.1% |       1 | `JVM_IsArrayClass`         | `<unknown>`        |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     281 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     259 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     220 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     165 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `semaphore_wait_trap` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     103 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      94 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `elementData` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      85 | `get`  | `java.util.ArrayList` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |      79 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `doubleValue` (`java.lang.Double`)

|     % | Samples | Caller       | Location                                                   |
| ----: | ------: | ------------ | ---------------------------------------------------------- |
| 95.4% |      62 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  4.6% |       3 | `distance`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 81.8% |      45 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| 18.2% |      10 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

|     % | Samples | Caller                | Location           |
| ----: | ------: | --------------------- | ------------------ |
| 94.2% |      49 | `hashCode`            | `java.lang.Object` |
|  5.8% |       3 | `[break_stack_range]` | `<unknown>`        |

##### `hashCode` (`java.lang.Object`)

|     % | Samples | Caller      | Location            |
| ----: | ------: | ----------- | ------------------- |
| 94.6% |      35 | `hash`      | `java.util.HashMap` |
|  2.7% |       1 | `[unknown]` | `<unknown>`         |
|  2.7% |       1 | `hashCode`  | `java.lang.Object`  |

##### `stub:pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 97.3% |      36 | `JVM_IHashCode`            | `<unknown>` |
|  2.7% |       1 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

|     % | Samples | Caller          | Location           |
| ----: | ------: | --------------- | ------------------ |
| 64.7% |      22 | `JVM_IHashCode` | `<unknown>`        |
| 35.3% |      12 | `hashCode`      | `java.lang.Object` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      29 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `read_stable_mark` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 80.0% |      16 | `ObjectSynchronizer::FastHashCode` | `<unknown>` |
| 20.0% |       4 | `JVM_IHashCode`                    | `<unknown>` |

##### `grow` (`java.util.ArrayList`)

|     % | Samples | Caller | Location              |
| ----: | ------: | ------ | --------------------- |
| 64.7% |      11 | `add`  | `java.util.ArrayList` |
| 35.3% |       6 | `grow` | `java.util.ArrayList` |

##### `__psynch_cvsignal` (`<unknown>`)

|      % | Samples | Caller          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      17 | `Unsafe_Unpark` | `<unknown>` |

##### `JavaFrameAnchor::make_walkable` (`<unknown>`)

|     % | Samples | Caller          | Location           |
| ----: | ------: | --------------- | ------------------ |
| 86.7% |      13 | `JVM_IHashCode` | `<unknown>`        |
| 13.3% |       2 | `hashCode`      | `java.lang.Object` |

##### `copyOf` (`java.util.Arrays`)

|     % | Samples | Caller    | Location              |
| ----: | ------: | --------- | --------------------- |
| 92.9% |      13 | `grow`    | `java.util.ArrayList` |
|  7.1% |       1 | `toArray` | `java.util.ArrayList` |

##### `add` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |      14 | `add`  | `java.util.ArrayList` |

##### `hash` (`java.util.HashMap`)

|     % | Samples | Caller            | Location            |
| ----: | ------: | ----------------- | ------------------- |
| 92.3% |      12 | `computeIfAbsent` | `java.util.HashMap` |
|  7.7% |       1 | `putMapEntries`   | `java.util.HashMap` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      12 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       9 | `get`  | `java.util.ArrayList` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 75.0% |       6 | `MemAllocator::allocate`        | `<unknown>` |
| 12.5% |       1 | `Matcher::Label_Root`           | `<unknown>` |
| 12.5% |       1 | `ClassFileParser::parse_method` | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 50.0% |       3 | `InstanceKlass::find_method`            | `<unknown>` |
| 16.7% |       1 | `JVM_LookupDefineClass`                 | `<unknown>` |
| 16.7% |       1 | `InstanceKlass::uncached_lookup_method` | `<unknown>` |
| 16.7% |       1 | `InstanceKlass::find_local_method`      | `<unknown>` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |       6 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a1980` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       5 | `copyOf` | `java.util.Arrays` |

##### `__semwait_signal` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |       5 | `os::naked_short_nanosleep` | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|     % | Samples | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 25.0% |       1 | `CollectedHeap::array_allocate`             | `<unknown>` |
| 25.0% |       1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| 25.0% |       1 | `State::MachNodeGenerator`                  | `<unknown>` |
| 25.0% |       1 | `TypeInstPtr::xmeet_helper`                 | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location              |
| -----: | ------: | -------- | --------------------- |
| 100.0% |       4 | `addAll` | `java.util.ArrayList` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |       4 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `merge` (`java.util.HashMap`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |       4 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `putVal` (`java.util.HashMap`)

|      % | Samples | Caller          | Location            |
| -----: | ------: | --------------- | ------------------- |
| 100.0% |       4 | `putMapEntries` | `java.util.HashMap` |

##### `PhaseLive::compute` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       4 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `ClassFileParser::parse_method` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       3 | `ClassFileParser::parse_methods` | `<unknown>` |

##### `_platform_memmove` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                                                                                                                   | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 33.3% |       1 | `bool ConcurrentHashTable<SymbolTableConfig, (MEMFLAGS)11>::internal_insert_get<SymbolTableLookup, bool ConcurrentHashTable<SymbolTableConfig, (MEMFLAGS)11>::insert<SymbolTableLookup>(Thread*, SymbolTableLookup&, Symbol const&, bool*, bool*)::NOP>` | `<unknown>` |
| 33.3% |       1 | `PhaseOutput::Output`                                                                                                                                                                                                                                    | `<unknown>` |
| 33.3% |       1 | `ClassFileParser::parse_methods`                                                                                                                                                                                                                         | `<unknown>` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       3 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       3 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       3 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       3 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |       2 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller           | Location                                                  |
| -----: | ------: | ---------------- | --------------------------------------------------------- |
| 100.0% |       2 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       2 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |       2 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |       2 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `SH` (`java.util.zip.ZipUtils`)

|     % | Samples | Caller   | Location                 |
| ----: | ------: | -------- | ------------------------ |
| 50.0% |       1 | `CENNAM` | `java.util.zip.ZipUtils` |
| 50.0% |       1 | `LG`     | `java.util.zip.ZipUtils` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       2 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 50.0% |       1 | `ciBytecodeStream::get_method`         | `<unknown>` |
| 50.0% |       1 | `ciObjectFactory::create_new_metadata` | `<unknown>` |

##### `RootNode::Ideal` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       2 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `LIR_OpVisitState::visit` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       2 | `LinearScan::build_intervals` | `<unknown>` |

##### `LinearScanWalker::alloc_locked_reg` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       2 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `Scheduling::ComputeRegisterAntidependencies` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       2 | `Scheduling::DoScheduling` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |       1 | `forEach` | `java.util.HashMap` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |       1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller          | Location                                                   |
| -----: | ------: | --------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a1980`)

|      % | Samples | Caller   | Location                           |
| -----: | ------: | -------- | ---------------------------------- |
| 100.0% |       1 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller  | Location                                                                              |
| -----: | ------: | ------- | ------------------------------------------------------------------------------------- |
| 100.0% |       1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000c0011a3188` |

##### `park` (`jdk.internal.misc.Unsafe`)

|      % | Samples | Caller | Location                                 |
| -----: | ------: | ------ | ---------------------------------------- |
| 100.0% |       1 | `park` | `java.util.concurrent.locks.LockSupport` |

##### `load0` (`java.util.Properties`)

|      % | Samples | Caller | Location               |
| -----: | ------: | ------ | ---------------------- |
| 100.0% |       1 | `load` | `java.util.Properties` |

##### `LIRGenerator::do_Return` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `LIRGenerator::block_do` | `<unknown>` |

##### `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `ciEnv::get_klass_by_index` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `ciBytecodeStream::get_klass` | `<unknown>` |

##### `PhaseCFG::partial_latency_of_defs` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       1 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       1 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `Node::unique_ctrl_out_or_null` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `ProjNode::is_uncommon_trap_proj` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `ciInstanceKlass::get_field_by_offset` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |       1 | `TypeOopPtr::TypeOopPtr` | `<unknown>` |

##### `TypeOopPtr::TypeOopPtr` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `TypeInstPtr::cast_to_ptr_type` | `<unknown>` |

##### `PhaseChaitin::split_DEF` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `PhaseChaitin::Split` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function           | Location                                                   |
| ----: | ------: | ------------------ | ---------------------------------------------------------- |
| 92.5% |   3,588 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                        |
| 92.5% |   3,588 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`                |
| 75.3% |   2,919 | `scan`             | `java.util.concurrent.ForkJoinPool`                        |
| 75.1% |   2,914 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 75.0% |   2,911 | `doExec`           | `java.util.concurrent.ForkJoinTask`                        |
| 74.8% |   2,903 | `compute`          | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| 74.8% |   2,903 | `exec`             | `java.util.concurrent.RecursiveTask`                       |
| 73.5% |   2,851 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                        |
| 73.5% |   2,851 | `join`             | `java.util.concurrent.ForkJoinTask`                        |
| 70.3% |   2,725 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`              |
| 47.7% |   1,852 | `computeDirectly`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 34.6% |   1,343 | `collectClusters`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 30.0% |   1,165 | `computeIfAbsent`  | `java.util.HashMap`                                        |
| 27.9% |   1,081 | `hash`             | `java.util.HashMap`                                        |
| 27.6% |   1,070 | `hashCode`         | `java.lang.Object`                                         |
| 26.1% |   1,013 | `__psynch_cvwait`  | `<unknown>`                                                |
| 25.7% |     995 | `JVM_IHashCode`    | `<unknown>`                                                |
| 25.5% |     990 | `park`             | `jdk.internal.misc.Unsafe`                                 |
| 25.5% |     988 | `Unsafe_Park`      | `<unknown>`                                                |
| 25.4% |     986 | `Parker::park`     | `<unknown>`                                                |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                           | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 26.1% |   1,013 | `__psynch_cvwait`                  | `<unknown>` |
| 25.7% |     995 | `JVM_IHashCode`                    | `<unknown>` |
| 25.5% |     988 | `Unsafe_Park`                      | `<unknown>` |
| 25.4% |     986 | `Parker::park`                     | `<unknown>` |
| 21.1% |     818 | `pthread_jit_write_protect_np`     | `<unknown>` |
|  4.2% |     164 | `thread_native_entry`              | `<unknown>` |
|  4.2% |     164 | `_pthread_start`                   | `<unknown>` |
|  4.2% |     164 | `thread_start`                     | `<unknown>` |
|  4.2% |     163 | `Thread::call_run`                 | `<unknown>` |
|  3.4% |     133 | `JavaThread::thread_main_inner`    | `<unknown>` |
|  2.7% |     105 | `SafepointSynchronize::block`      | `<unknown>` |
|  2.7% |     105 | `SafepointMechanism::process`      | `<unknown>` |
|  2.7% |     103 | `semaphore_wait_trap`              | `<unknown>` |
|  2.7% |     103 | `GenericWaitBarrier::Cell::wait`   | `<unknown>` |
|  2.7% |     103 | `GenericWaitBarrier::wait`         | `<unknown>` |
|  1.4% |      55 | `forward_copy_longs`               | `<unknown>` |
|  1.3% |      51 | `PlatformMonitor::wait`            | `<unknown>` |
|  1.3% |      50 | `ObjectSynchronizer::FastHashCode` | `<unknown>` |
|  1.3% |      50 | `arrayof_jint_disjoint_arraycopy`  | `<unknown>` |
|  1.2% |      46 | `Monitor::wait`                    | `<unknown>` |

##### Ours

|     % | Samples | Function                 | Location                                                               |
| ----: | ------: | ------------------------ | ---------------------------------------------------------------------- |
| 74.8% |   2,903 | `compute`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| 47.7% |   1,852 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 34.6% |   1,343 | `collectClusters`        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 14.4% |     558 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 14.3% |     556 | `vectorSum`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| 13.1% |     509 | `findNearestCentroid`    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| 11.5% |     447 | `lambda$run$0`           | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| 11.5% |     447 | `call`                   | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8` |
|  9.8% |     380 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  9.8% |     379 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  9.6% |     374 | `average`                | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|  8.8% |     343 | `accumulate`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  5.7% |     223 | `distance`               | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  3.2% |     123 | `merge`                  | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  3.2% |     123 | `combineResults`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|  3.0% |     115 | `accept`                 | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8` |
|  2.9% |     114 | `lambda$merge$7`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
|  2.8% |     107 | `launchHarnessClass`     | `org.renaissance.core.Launcher`                                        |
|  2.8% |     107 | `main`                   | `org.renaissance.core.Launcher`                                        |
|  2.6% |     100 | `lambda$merge$6`         | `org.renaissance.jdk.concurrent.JavaKMeans`                            |

##### Standard library

|     % | Samples | Function           | Location                                            |
| ----: | ------: | ------------------ | --------------------------------------------------- |
| 92.5% |   3,588 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| 92.5% |   3,588 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| 75.3% |   2,919 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| 75.1% |   2,914 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 75.0% |   2,911 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| 74.8% |   2,903 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| 73.5% |   2,851 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| 73.5% |   2,851 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| 70.3% |   2,725 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| 30.0% |   1,165 | `computeIfAbsent`  | `java.util.HashMap`                                 |
| 27.9% |   1,081 | `hash`             | `java.util.HashMap`                                 |
| 27.6% |   1,070 | `hashCode`         | `java.lang.Object`                                  |
| 25.5% |     990 | `park`             | `jdk.internal.misc.Unsafe`                          |
| 22.6% |     875 | `park`             | `java.util.concurrent.locks.LockSupport`            |
| 17.9% |     695 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |
| 17.1% |     665 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                 |
| 13.0% |     504 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| 11.5% |     447 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  3.0% |     117 | `forEach`          | `java.util.HashMap`                                 |
|  3.0% |     115 | `parkUntil`        | `java.util.concurrent.locks.LockSupport`            |

##### Compiler

|    % | Samples | Function                                    | Location    |
| ---: | ------: | ------------------------------------------- | ----------- |
| 3.4% |     132 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
| 2.6% |     100 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
| 1.8% |      68 | `Compile::Compile`                          | `<unknown>` |
| 1.8% |      68 | `C2Compiler::compile_method`                | `<unknown>` |
| 0.9% |      33 | `Compile::Code_Gen`                         | `<unknown>` |
| 0.7% |      29 | `CompileQueue::get`                         | `<unknown>` |
| 0.7% |      27 | `Compilation::compile_method`               | `<unknown>` |
| 0.7% |      27 | `Compilation::Compilation`                  | `<unknown>` |
| 0.6% |      25 | `Compilation::compile_java_method`          | `<unknown>` |
| 0.6% |      25 | `Compile::Optimize`                         | `<unknown>` |
| 0.5% |      20 | `PhaseIdealLoop::optimize`                  | `<unknown>` |
| 0.4% |      15 | `PhaseChaitin::Register_Allocate`           | `<unknown>` |
| 0.4% |      15 | `PhaseIdealLoop::build_and_optimize`        | `<unknown>` |
| 0.4% |      15 | `PhaseIdealLoop::PhaseIdealLoop`            | `<unknown>` |
| 0.3% |      13 | `Compilation::build_hir`                    | `<unknown>` |
| 0.3% |      11 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
| 0.3% |      10 | `Compilation::emit_lir`                     | `<unknown>` |
| 0.3% |      10 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
| 0.2% |       9 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| 0.2% |       9 | `Matcher::match`                            | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   3,588 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,919 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   2,914 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller             | Location                                      |
| -----: | ------: | ------------------ | --------------------------------------------- |
| 100.0% |   2,911 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  93.6% |   2,724 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  23.9% |     695 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |
|  17.1% |     499 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|      % | Samples | Caller | Location                             |
| -----: | ------: | ------ | ------------------------------------ |
| 100.0% |   2,903 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   2,903 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |   2,851 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Caller    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   2,851 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   2,725 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |   1,852 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 100.0% |   1,852 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |   1,343 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `computeIfAbsent` (`java.util.HashMap`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |   1,165 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hash` (`java.util.HashMap`)

|     % | Samples | Caller            | Location            |
| ----: | ------: | ----------------- | ------------------- |
| 99.9% |   1,080 | `computeIfAbsent` | `java.util.HashMap` |
|  0.1% |       1 | `putMapEntries`   | `java.util.HashMap` |

##### `hashCode` (`java.lang.Object`)

|     % | Samples | Caller      | Location            |
| ----: | ------: | ----------- | ------------------- |
| 99.8% |   1,068 | `hash`      | `java.util.HashMap` |
|  0.2% |       2 | `[unknown]` | `<unknown>`         |
|  0.1% |       1 | `hashCode`  | `java.lang.Object`  |

##### `__psynch_cvwait` (`<unknown>`)

|     % | Samples | Caller                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 95.0% |     962 | `Parker::park`          | `<unknown>` |
|  5.0% |      51 | `PlatformMonitor::wait` | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

|     % | Samples | Caller                | Location           |
| ----: | ------: | --------------------- | ------------------ |
| 99.7% |     992 | `hashCode`            | `java.lang.Object` |
|  0.3% |       3 | `[break_stack_range]` | `<unknown>`        |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Caller      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 88.4% |     875 | `park`      | `java.util.concurrent.locks.LockSupport` |
| 11.6% |     115 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `Unsafe_Park` (`<unknown>`)

|      % | Samples | Caller | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     988 | `park` | `jdk.internal.misc.Unsafe` |

##### `Parker::park` (`<unknown>`)

|     % | Samples | Caller        | Location                   |
| ----: | ------: | ------------- | -------------------------- |
| 99.9% |     985 | `Unsafe_Park` | `<unknown>`                |
|  0.1% |       1 | `park`        | `jdk.internal.misc.Unsafe` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|     % | Samples | Caller      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 62.5% |     547 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |
| 37.5% |     328 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                     | Location           |
| ----: | ------: | -------------------------- | ------------------ |
| 97.8% |     800 | `JVM_IHashCode`            | `<unknown>`        |
|  1.0% |       8 | `hashCode`                 | `java.lang.Object` |
|  0.4% |       3 | `OptoRuntime::new_array_C` | `<unknown>`        |
|  0.4% |       3 | `Unsafe_Park`              | `<unknown>`        |
|  0.1% |       1 | `JVM_IsArrayClass`         | `<unknown>`        |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Caller         | Location                                               |
| ----: | ------: | -------------- | ------------------------------------------------------ |
| 64.2% |     446 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |
| 53.8% |     374 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     665 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     558 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
|  99.8% |     557 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller            | Location                                                  |
| -----: | ------: | ----------------- | --------------------------------------------------------- |
| 100.0% |     556 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller            | Location                                                   |
| -----: | ------: | ----------------- | ---------------------------------------------------------- |
| 100.0% |     509 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     504 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     447 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |     447 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Caller   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     447 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     380 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
|  99.7% |     379 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |     379 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |     374 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|      % | Samples | Caller      | Location                                                  |
| -----: | ------: | ----------- | --------------------------------------------------------- |
| 100.0% |     343 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |     223 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     164 | `_pthread_start` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     164 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     163 | `thread_native_entry` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     133 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     132 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Caller           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.2% |     122 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  0.8% |       1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Caller           | Location                                                   |
| -----: | ------: | ---------------- | ---------------------------------------------------------- |
| 100.0% |     123 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|  99.2% |     122 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forEach` (`java.util.HashMap`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     117 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |     115 | `forEach` | `java.util.HashMap` |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Caller      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |     115 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller   | Location                                                               |
| -----: | ------: | -------- | ---------------------------------------------------------------------- |
| 100.0% |     114 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|      % | Samples | Caller | Location                        |
| -----: | ------: | ------ | ------------------------------- |
| 100.0% |     107 | `main` | `org.renaissance.core.Launcher` |

##### `SafepointSynchronize::block` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |     105 | `SafepointMechanism::process` | `<unknown>` |

##### `SafepointMechanism::process` (`<unknown>`)

|     % | Samples | Caller                                                                        | Location    |
| ----: | ------: | ----------------------------------------------------------------------------- | ----------- |
| 48.6% |      51 | `JVM_IHashCode`                                                               | `<unknown>` |
| 20.0% |      21 | `Parker::park`                                                                | `<unknown>` |
| 18.1% |      19 | `JavaThread::check_special_condition_for_native_trans`                        | `<unknown>` |
| 11.4% |      12 | `ThreadSafepointState::handle_polling_page_exception`                         | `<unknown>` |
|  1.0% |       1 | `ThreadBlockInVMPreprocess<InFlightMutexRelease>::~ThreadBlockInVMPreprocess` | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     103 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `GenericWaitBarrier::Cell::wait` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     103 | `GenericWaitBarrier::wait` | `<unknown>` |

##### `GenericWaitBarrier::wait` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |     103 | `SafepointSynchronize::block` | `<unknown>` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|      % | Samples | Caller  | Location                                                               |
| -----: | ------: | ------- | ---------------------------------------------------------------------- |
| 100.0% |     100 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a3ab0` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     100 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      68 | `C2Compiler::compile_method` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      68 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|     % | Samples | Caller                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 81.8% |      45 | `arrayof_jint_disjoint_arraycopy` | `<unknown>` |
| 18.2% |      10 | `arrayof_oop_disjoint_arraycopy`  | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 88.2% |      45 | `Monitor::wait`                         | `<unknown>` |
| 11.8% |       6 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

|     % | Samples | Caller          | Location           |
| ----: | ------: | --------------- | ------------------ |
| 76.0% |      38 | `JVM_IHashCode` | `<unknown>`        |
| 24.0% |      12 | `hashCode`      | `java.lang.Object` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |      50 | `copyOf` | `java.util.Arrays` |

##### `Monitor::wait` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 63.0% |      29 | `CompileQueue::get`             | `<unknown>` |
| 37.0% |      17 | `VMThread::wait_until_executed` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      33 | `Compile::Compile` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      29 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      27 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      27 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      25 | `Compilation::compile_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      25 | `Compile::Compile` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 65.0% |      13 | `Compile::Optimize`       | `<unknown>` |
| 35.0% |       7 | `Compile::optimize_loops` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      15 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      15 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      15 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      13 | `Compilation::compile_java_method` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      11 | `IRScope::IRScope` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      10 | `Compilation::compile_java_method` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      10 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
|  20.0% |       2 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       9 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |       9 | `Compile::Code_Gen` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                            |
| ----: | ------: | ----------- | ----------------------------------- |
| 81.4% |   2,919 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| 18.5% |     665 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

|      % | Samples | Callee      | Location                            |
| -----: | ------: | ----------- | ----------------------------------- |
| 100.0% |   3,588 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee         | Location                                      |
| ----: | ------: | -------------- | --------------------------------------------- |
| 99.8% |   2,914 | `topLevelExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  0.2% |       5 | `signalWork`   | `java.util.concurrent.ForkJoinPool`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|     % | Samples | Callee   | Location                            |
| ----: | ------: | -------- | ----------------------------------- |
| 99.9% |   2,911 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee                 | Location                                            |
| ----: | ------: | ---------------------- | --------------------------------------------------- |
| 99.7% |   2,903 | `exec`                 | `java.util.concurrent.RecursiveTask`                |
| 15.4% |     447 | `exec`                 | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
|  0.3% |       8 | `setDone`              | `java.util.concurrent.ForkJoinTask`                 |
| <0.1% |       1 | `resolve_virtual_call` | `<unknown>`                                         |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

|     % | Samples | Callee            | Location                                                   |
| ----: | ------: | ----------------- | ---------------------------------------------------------- |
| 98.2% |   2,851 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| 63.8% |   1,852 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| 19.2% |     558 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| 13.1% |     380 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
|  4.2% |     123 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

|      % | Samples | Callee    | Location                                               |
| -----: | ------: | --------- | ------------------------------------------------------ |
| 100.0% |   2,903 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|     % | Samples | Callee             | Location                                      |
| ----: | ------: | ------------------ | --------------------------------------------- |
| 95.6% |   2,725 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| 17.7% |     504 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| 11.5% |     328 | `park`             | `java.util.concurrent.locks.LockSupport`      |
| <0.1% |       1 | `signalWaiters`    | `java.util.concurrent.ForkJoinTask`           |

##### `join` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee         | Location                             |
| -----: | ------: | -------------- | ------------------------------------ |
| 100.0% |   2,851 | `awaitDone`    | `java.util.concurrent.ForkJoinTask`  |
|  <0.1% |       1 | `getRawResult` | `java.util.concurrent.RecursiveTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |   2,724 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|      % | Samples | Callee                | Location                                                   |
| -----: | ------: | --------------------- | ---------------------------------------------------------- |
| 100.0% |   1,852 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  72.5% |   1,343 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  27.5% |     509 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee               | Location              |
| ----: | ------: | -------------------- | --------------------- |
| 86.7% |   1,165 | `computeIfAbsent`    | `java.util.HashMap`   |
|  4.0% |      54 | `add`                | `java.util.ArrayList` |
|  1.6% |      22 | `get`                | `java.util.ArrayList` |
|  0.4% |       6 | `SafepointBlob`      | `<unknown>`           |
|  0.1% |       1 | `_new_instance_Java` | `<unknown>`           |

##### `computeIfAbsent` (`java.util.HashMap`)

|     % | Samples | Callee              | Location                                                                              |
| ----: | ------: | ------------------- | ------------------------------------------------------------------------------------- |
| 92.7% |   1,080 | `hash`              | `java.util.HashMap`                                                                   |
|  0.2% |       2 | `SafepointBlob`     | `<unknown>`                                                                           |
|  0.2% |       2 | `resize`            | `java.util.HashMap`                                                                   |
|  0.1% |       1 | `wrong_method_stub` | `<unknown>`                                                                           |
|  0.1% |       1 | `apply`             | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000c0011a3188` |

##### `hash` (`java.util.HashMap`)

|     % | Samples | Callee     | Location           |
| ----: | ------: | ---------- | ------------------ |
| 98.8% |   1,068 | `hashCode` | `java.lang.Object` |

##### `hashCode` (`java.lang.Object`)

|     % | Samples | Callee                                                 | Location    |
| ----: | ------: | ------------------------------------------------------ | ----------- |
| 92.7% |     992 | `JVM_IHashCode`                                        | `<unknown>` |
|  1.8% |      19 | `JavaThread::check_special_condition_for_native_trans` | `<unknown>` |
|  1.1% |      12 | `ObjectSynchronizer::FastHashCode`                     | `<unknown>` |
|  0.7% |       8 | `pthread_jit_write_protect_np`                         | `<unknown>` |
|  0.2% |       2 | `JavaFrameAnchor::make_walkable`                       | `<unknown>` |

##### `JVM_IHashCode` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 80.4% |     800 | `pthread_jit_write_protect_np`      | `<unknown>` |
|  5.1% |      51 | `SafepointMechanism::process`       | `<unknown>` |
|  3.8% |      38 | `ObjectSynchronizer::FastHashCode`  | `<unknown>` |
|  3.6% |      36 | `stub:pthread_jit_write_protect_np` | `<unknown>` |
|  1.3% |      13 | `JavaFrameAnchor::make_walkable`    | `<unknown>` |

##### `park` (`jdk.internal.misc.Unsafe`)

|     % | Samples | Callee         | Location    |
| ----: | ------: | -------------- | ----------- |
| 99.8% |     988 | `Unsafe_Park`  | `<unknown>` |
|  0.1% |       1 | `Parker::park` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 99.7% |     985 | `Parker::park`                 | `<unknown>` |
|  0.3% |       3 | `pthread_jit_write_protect_np` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 97.6% |     962 | `__psynch_cvwait`                                                                                                                                                        | `<unknown>` |
|  2.1% |      21 | `SafepointMechanism::process`                                                                                                                                            | `<unknown>` |
|  0.1% |       1 | `AccessInternal::PostRuntimeDispatch<CardTableBarrierSet::AccessBarrier<544868ull, CardTableBarrierSet>, (AccessInternal::BarrierType)2, 544868ull>::oop_access_barrier` | `<unknown>` |
|  0.1% |       1 | `_pthread_cond_wait`                                                                                                                                                     | `<unknown>` |

##### `park` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     875 | `park` | `jdk.internal.misc.Unsafe` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     695 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee      | Location                                 |
| ----: | ------: | ----------- | ---------------------------------------- |
| 82.3% |     547 | `park`      | `java.util.concurrent.locks.LockSupport` |
| 17.3% |     115 | `parkUntil` | `java.util.concurrent.locks.LockSupport` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee                     | Location                                                  |
| ----: | ------: | -------------------------- | --------------------------------------------------------- |
| 99.8% |     557 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| 99.6% |     556 | `vectorSum`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  0.2% |       1 | `resolve_opt_virtual_call` | `<unknown>`                                               |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee       | Location                                                  |
| ----: | ------: | ------------ | --------------------------------------------------------- |
| 61.7% |     343 | `accumulate` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  8.6% |      48 | `get`        | `java.util.ArrayList`                                     |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee               | Location                                                   |
| ----: | ------: | -------------------- | ---------------------------------------------------------- |
| 43.8% |     223 | `distance`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  4.7% |      24 | `get`                | `java.util.ArrayList`                                      |
|  0.4% |       2 | `_new_array_Java`    | `<unknown>`                                                |
|  0.2% |       1 | `DeoptimizationBlob` | `<unknown>`                                                |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|     % | Samples | Callee                           | Location                            |
| ----: | ------: | -------------------------------- | ----------------------------------- |
| 99.0% |     499 | `doExec`                         | `java.util.concurrent.ForkJoinTask` |
|  0.4% |       2 | `counter_overflow Runtime1 stub` | `<unknown>`                         |
|  0.2% |       1 | `tryCompensate`                  | `java.util.concurrent.ForkJoinPool` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee         | Location                                    |
| ----: | ------: | -------------- | ------------------------------------------- |
| 99.8% |     446 | `invoke`       | `java.util.concurrent.ForkJoinTask`         |
|  0.2% |       1 | `randomSample` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8`)

|      % | Samples | Callee         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |     447 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

|      % | Samples | Callee | Location                                                               |
| -----: | ------: | ------ | ---------------------------------------------------------------------- |
| 100.0% |     447 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 99.7% |     379 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| 99.7% |     379 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|     % | Samples | Callee    | Location                                               |
| ----: | ------: | --------- | ------------------------------------------------------ |
| 98.7% |     374 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|  1.3% |       5 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|      % | Samples | Callee   | Location                            |
| -----: | ------: | -------- | ----------------------------------- |
| 100.0% |     374 | `invoke` | `java.util.concurrent.ForkJoinTask` |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|     % | Samples | Callee        | Location           |
| ----: | ------: | ------------- | ------------------ |
| 18.1% |      62 | `doubleValue` | `java.lang.Double` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|    % | Samples | Callee        | Location           |
| ---: | ------: | ------------- | ------------------ |
| 1.3% |       3 | `doubleValue` | `java.lang.Double` |

##### `thread_native_entry` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 99.4% |     163 | `Thread::call_run`                      | `<unknown>` |
|  0.6% |       1 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     164 | `thread_native_entry` | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     164 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 81.6% |     133 | `JavaThread::thread_main_inner` | `<unknown>` |
| 17.2% |      28 | `VMThread::run`                 | `<unknown>` |
|  1.2% |       2 | `WatcherThread::run`            | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|     % | Samples | Callee                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 99.2% |     132 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|  0.8% |       1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 75.8% |     100 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
| 22.0% |      29 | `CompileQueue::get`                            | `<unknown>` |
|  1.5% |       2 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |
|  0.8% |       1 | `CompileTaskWrapper::~CompileTaskWrapper`      | `<unknown>` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee    | Location            |
| ----: | ------: | --------- | ------------------- |
| 95.1% |     117 | `forEach` | `java.util.HashMap` |
|  4.9% |       6 | `<init>`  | `java.util.HashMap` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|     % | Samples | Callee           | Location                                                   |
| ----: | ------: | ---------------- | ---------------------------------------------------------- |
| 99.2% |     122 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| 99.2% |     122 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `forEach` (`java.util.HashMap`)

|     % | Samples | Callee   | Location                                                               |
| ----: | ------: | -------- | ---------------------------------------------------------------------- |
| 98.3% |     115 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a33d8`)

|     % | Samples | Callee           | Location                                    |
| ----: | ------: | ---------------- | ------------------------------------------- |
| 99.1% |     114 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

|      % | Samples | Callee | Location                   |
| -----: | ------: | ------ | -------------------------- |
| 100.0% |     115 | `park` | `jdk.internal.misc.Unsafe` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee          | Location            |
| ----: | ------: | --------------- | ------------------- |
| 98.2% |     112 | `merge`         | `java.util.HashMap` |
|  1.8% |       2 | `SafepointBlob` | `<unknown>`         |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|     % | Samples | Callee                      | Location                            |
| ----: | ------: | --------------------------- | ----------------------------------- |
| 92.5% |      99 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`     |
|  3.7% |       4 | `create`                    | `org.renaissance.core.ModuleLoader` |
|  3.7% |       4 | `createScratchRoot`         | `org.renaissance.core.Launcher`     |

##### `main` (`org.renaissance.core.Launcher`)

|      % | Samples | Callee               | Location                        |
| -----: | ------: | -------------------- | ------------------------------- |
| 100.0% |     107 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `SafepointSynchronize::block` (`<unknown>`)

|     % | Samples | Callee                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 98.1% |     103 | `GenericWaitBarrier::wait` | `<unknown>` |
|  1.9% |       2 | `thread_self_trap`         | `<unknown>` |

##### `SafepointMechanism::process` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |     105 | `SafepointSynchronize::block` | `<unknown>` |

##### `GenericWaitBarrier::Cell::wait` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     103 | `semaphore_wait_trap` | `<unknown>` |

##### `GenericWaitBarrier::wait` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     103 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|     % | Samples | Callee   | Location              |
| ----: | ------: | -------- | --------------------- |
| 71.0% |      71 | `addAll` | `java.util.ArrayList` |
| 29.0% |      29 | `<init>` | `java.util.ArrayList` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 68.0% |      68 | `C2Compiler::compile_method`    | `<unknown>` |
| 28.0% |      28 | `Compiler::compile_method`      | `<unknown>` |
|  1.0% |       1 | `ciEnv::~ciEnv`                 | `<unknown>` |
|  1.0% |       1 | `CompilationLog::log_compile`   | `<unknown>` |
|  1.0% |       1 | `ciEnv::get_method_from_handle` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 48.5% |      33 | `Compile::Code_Gen`            | `<unknown>` |
| 36.8% |      25 | `Compile::Optimize`            | `<unknown>` |
|  8.8% |       6 | `ParseGenerator::generate`     | `<unknown>` |
|  4.4% |       3 | `CallGenerator::for_inline`    | `<unknown>` |
|  1.5% |       1 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      68 | `Compile::Compile` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|      % | Samples | Callee            | Location    |
| -----: | ------: | ----------------- | ----------- |
| 100.0% |      51 | `__psynch_cvwait` | `<unknown>` |

##### `ObjectSynchronizer::FastHashCode` (`<unknown>`)

|     % | Samples | Callee             | Location    |
| ----: | ------: | ------------------ | ----------- |
| 32.0% |      16 | `read_stable_mark` | `<unknown>` |

##### `arrayof_jint_disjoint_arraycopy` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 90.0% |      45 | `forward_copy_longs` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|     % | Samples | Callee                                                                        | Location    |
| ----: | ------: | ----------------------------------------------------------------------------- | ----------- |
| 97.8% |      45 | `PlatformMonitor::wait`                                                       | `<unknown>` |
|  2.2% |       1 | `ThreadBlockInVMPreprocess<InFlightMutexRelease>::~ThreadBlockInVMPreprocess` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 45.5% |      15 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| 27.3% |       9 | `Matcher::match`                  | `<unknown>` |
| 12.1% |       4 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
| 12.1% |       4 | `PhaseOutput::Output`             | `<unknown>` |
|  3.0% |       1 | `PhaseOutput::install_code`       | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|      % | Samples | Callee          | Location    |
| -----: | ------: | --------------- | ----------- |
| 100.0% |      29 | `Monitor::wait` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 92.6% |      25 | `Compilation::compile_java_method` | `<unknown>` |
|  3.7% |       1 | `Compilation::emit_code_body`      | `<unknown>` |
|  3.7% |       1 | `ciEnv::register_method`           | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |      27 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 52.0% |      13 | `Compilation::build_hir`       | `<unknown>` |
| 40.0% |      10 | `Compilation::emit_lir`        | `<unknown>` |
|  4.0% |       1 | `IR::IR`                       | `<unknown>` |
|  4.0% |       1 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 52.0% |      13 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
| 28.0% |       7 | `Compile::optimize_loops`                  | `<unknown>` |
|  8.0% |       2 | `PhaseIterGVN::optimize`                   | `<unknown>` |
|  4.0% |       1 | `CallGenerator::do_late_inline_helper`     | `<unknown>` |
|  4.0% |       1 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 75.0% |      15 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| 25.0% |       5 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 26.7% |       4 | `PhaseLive::compute`                       | `<unknown>` |
| 20.0% |       3 | `PhaseChaitin::build_ifg_physical`         | `<unknown>` |
| 20.0% |       3 | `PhaseChaitin::Split`                      | `<unknown>` |
| 20.0% |       3 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
|  6.7% |       1 | `branchNode::is_block_proj`                | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 40.0% |       6 | `PhaseIdealLoop::build_loop_late`  | `<unknown>` |
| 13.3% |       2 | `PhaseIdealLoop::Dominators`       | `<unknown>` |
|  6.7% |       1 | `IdealLoopTree::counted_loop`      | `<unknown>` |
|  6.7% |       1 | `PhaseIdealLoop::build_loop_early` | `<unknown>` |
|  6.7% |       1 | `IdealLoopTree::iteration_split`   | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      15 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 84.6% |      11 | `IR::IR`                 | `<unknown>` |
|  7.7% |       1 | `Convert::hash`          | `<unknown>` |
|  7.7% |       1 | `IR::compute_use_counts` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 90.9% |      10 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
|  9.1% |       1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 80.0% |       8 | `LinearScan::do_linear_scan` | `<unknown>` |
| 20.0% |       2 | `BlockList::iterate_forward` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|     % | Samples | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 90.0% |       9 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| 10.0% |       1 | `GraphBuilder::invoke`                      | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|     % | Samples | Callee                  | Location    |
| ----: | ------: | ----------------------- | ----------- |
| 55.6% |       5 | `GraphBuilder::invoke`  | `<unknown>` |
| 11.1% |       1 | `_tlv_get_addr`         | `<unknown>` |
| 11.1% |       1 | `GraphBuilder::if_node` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 55.6% |       5 | `Matcher::xform`                              | `<unknown>` |
| 11.1% |       1 | `Arena::move_contents`                        | `<unknown>` |
| 11.1% |       1 | `IfTrueNode::Opcode`                          | `<unknown>` |
| 11.1% |       1 | `Matcher::specialize_generic_vector_operands` | `<unknown>` |
| 11.1% |       1 | `ConNode::Opcode`                             | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 13.7% |     533 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  3.8% |     148 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  2.9% |     112 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.9% |     111 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.9% |     111 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  2.5% |      96 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  2.3% |      89 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  2.1% |      83 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.6% |      61 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.1% |      43 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  1.1% |      42 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  1.1% |      42 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.1% |      41 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.9% |      34 | `pthread_jit_write_protect_np` ← `JVM_IHashCode` ← `hashCode` (`java.lang.Object`) ← `hash` (`java.util.HashMap`) ← `computeIfAbsent` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.9% |      33 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.8% |      32 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.7% |      29 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.7% |      28 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.7% |      27 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.7% |      27 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000c0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                     |
