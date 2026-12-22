# Sampling profile diff

Collected 4,013 → 2,940 samples (-1,073 samples, -26.7%).

| Category          |  Change | Delta |             % |       Samples |
| ----------------- | ------: | ----: | ------------: | ------------: |
| Native            |  -29.0% |  -526 | 45.2% → 43.7% | 1,812 → 1,286 |
| Ours              |   -5.7% |   -57 | 24.8% → 31.9% |     996 → 939 |
| JIT               |  -65.8% |  -302 |  11.4% → 5.3% |     459 → 157 |
| Garbage collector |  -23.7% |   -82 |   8.6% → 9.0% |     346 → 264 |
| Standard library  |  -28.4% |   -95 |   8.3% → 8.2% |     335 → 240 |
| Compiler          |  -11.5% |    -7 |   1.5% → 1.8% |       61 → 54 |
| Unknown           | removed |    -4 |   0.1% → 0.0% |         4 → 0 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 3,539 → 2,630 samples (88.2% → 89.5%) run at java.util.concurrent.ForkJoinWorkerThread
│   └── 3,539 → 2,630 samples (88.2% → 89.5%) runWorker at java.util.concurrent.ForkJoinPool
│       ├── … 3,139 → 2,181 samples (78.2% → 74.2%) doExec at java.util.concurrent.ForkJoinTask
│       │   ├── … 3,103 → 2,160 samples (77.3% → 73.5%) exec at java.util.concurrent.RecursiveTask
│       │   │   └── 3,102 → 2,160 samples (77.3% → 73.5%) compute at org.renaissance.jdk.concurrent.JavaKMeans$RangedTask
│       │   │       ├── 1,102 → 767 samples (27.5% → 26.1%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   ├── … 633 → 496 samples (15.8% → 16.9%, self 4.3% → 5.2%) findNearestCentroid at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask
│       │   │       │   │   ├── 393 → 303 samples (9.8% → 10.3%, self 9.7% → 10.2%) distance
│       │   │       │   │   └── 67 → 41 samples (1.7% → 1.4%) 7 more callees, led by (0.9% → 1.1%) get at java.util.ArrayList
│       │   │       │   └── … 468 → 270 samples (11.7% → 9.2%) collectClusters at org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask …
│       │   │       ├── … 1,213 → 606 samples (30.2% → 20.6%) merge at java.util.HashMap
│       │   │       │   ├── 941 → 502 samples (23.4% → 17.1%) apply at org.renaissance.jdk.concurrent.JavaKMeans$$Lambda
│       │   │       │   │   └── 941 → 502 samples (23.4% → 17.1%) lambda$merge$6 at org.renaissance.jdk.concurrent.JavaKMeans
│       │   │       │   │       ├── 640 → 371 samples (15.9% → 12.6%) addAll at java.util.ArrayList
│       │   │       │   │       │   ├── 279 → 158 samples (7.0% → 5.4%) grow
│       │   │       │   │       │   │   └── 279 → 158 samples (7.0% → 5.4%, self 1.2% → 0.6% globally) copyOf at java.util.Arrays
│       │   │       │   │       │   │       ├── … 211 → 98 samples (5.3% → 3.3%) MemAllocator::allocate
│       │   │       │   │       │   │       │   ├── 144 → 71 samples (3.6% → 2.4%, self 5.9% → 3.9% globally) __bzero
│       │   │       │   │       │   │       │   ├── 28 → 10 samples (0.7% → 0.3%, self 2.4% → 0.9% globally) ObjArrayAllocator::initialize
│       │   │       │   │       │   │       │   ├── 7 → 2 samples (0.2% → 0.1%) _platform_memset
│       │   │       │   │       │   │       │   └── … 5 → 0 samples (0.1% → 0.0%, self 0.9% → 0.8% globally) __psynch_mutexwait
│       │   │       │   │       │   │       └── 63 → 57 samples (1.6% → 1.9%) arrayof_oop_disjoint_arraycopy_uninit …
│       │   │       │   │       │   └── 361 → 212 samples (9.0% → 7.2%) 2 more callees, led by (7.8% → 5.7%) toArray
│       │   │       │   │       └── … 293 → 130 samples (7.3% → 4.4%) copyOf at java.util.Arrays
│       │   │       │   │           ├── 211 → 99 samples (5.3% → 3.4%) arrayof_oop_disjoint_arraycopy_uninit
│       │   │       │   │           │   ├── 171 → 62 samples (4.3% → 2.1%, self 9.8% → 6.0% globally) forward_copy_longs
│       │   │       │   │           │   └── 40 → 35 samples (1.0% → 1.2%, self 4.1% → 5.3% globally) XBarrierSetRuntime::load_barrier_on_oop_array
│       │   │       │   │           └── 79 → 31 samples (2.0% → 1.1%) _new_array_Java …
│       │   │       │   └── 265 → 98 samples (6.6% → 3.3%, self 11.3% → 5.3% globally) zero_blocks
│       │   │       ├── 364 → 428 samples (9.1% → 14.6%) computeDirectly at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │   └── … 362 → 428 samples (9.0% → 14.6%, self 2.7% → 4.4%) vectorSum at org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask
│       │   │       │       ├── 225 → 270 samples (5.6% → 9.2%) accumulate
│       │   │       │       └── 29 → 30 samples (0.7% → 1.0%) 3 more callees, led by (0.7% → 1.0%) get at java.util.ArrayList
│       │   │       ├── 373 → 320 samples (9.3% → 10.9%) join at java.util.concurrent.ForkJoinTask
│       │   │       │   └── … 354 → 302 samples (8.8% → 10.3%) park at jdk.internal.misc.Unsafe
│       │   │       │       └── … 348 → 296 samples (8.7% → 10.1%, self 19.7% → 25.9% globally) __psynch_cvwait
│       │   │       └── 32 → 28 samples (0.8% → 1.0%) 9 more callees, led by (0.3% → 0.4%) fork at java.util.concurrent.ForkJoinTask
│       │   └── … 28 → 11 samples (0.7% → 0.4%, self 1.1% → 1.2% globally) __psynch_cvsignal
│       └── 390 → 435 samples (9.7% → 14.8%) awaitWork …
└── 474 → 310 samples (11.8% → 10.5%) 8 more root frames, led by (7.7% → 7.3%) thread_start
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % |   Samples | Function                                                     | Location                                                   |
| ------: | ----: | -----------: | --------: | ------------------------------------------------------------ | ---------------------------------------------------------- |
|  +20.0% |   +45 |  5.6% → 9.2% | 225 → 270 | `accumulate`                                                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +18.5% |   +20 |  2.7% → 4.4% | 108 → 128 | `vectorSum`                                                  | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  +80.0% |    +4 |  0.1% → 0.3% |     5 → 9 | `XMark::follow_small_array`                                  | `<unknown>`                                                |
|     new |    +3 |  0.0% → 0.1% |     0 → 3 | `<init>`                                                     | `java.util.stream.AbstractPipeline`                        |
|   +5.3% |    +3 |  1.4% → 2.0% |   57 → 60 | `collectClusters`                                            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +3 |  0.0% → 0.1% |     0 → 3 | `grow`                                                       | `java.util.ArrayList`                                      |
|     new |    +3 |  0.0% → 0.1% |     0 → 3 | `signalWaiters`                                              | `java.util.concurrent.ForkJoinTask`                        |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `Dict::Insert`                                               | `<unknown>`                                                |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `IndexSet::IndexSet`                                         | `<unknown>`                                                |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `PhaseChaitin::build_ifg_physical`                           | `<unknown>`                                                |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `PhaseIdealLoop::split_if_with_blocks_post`                  | `<unknown>`                                                |
| +200.0% |    +2 | <0.1% → 0.1% |     1 → 3 | `Unsafe_Park`                                                | `<unknown>`                                                |
|  +40.0% |    +2 |  0.1% → 0.2% |     5 → 7 | `XRelocateClosure<XRelocateSmallAllocator>::relocate_object` | `<unknown>`                                                |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `add`                                                        | `java.util.ArrayDeque`                                     |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `arrayof_oop_disjoint_arraycopy`                             | `<unknown>`                                                |
| +200.0% |    +2 | <0.1% → 0.1% |     1 → 3 | `doExec`                                                     | `java.util.concurrent.ForkJoinTask`                        |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `inflate_table`                                              | `<unknown>`                                                |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `newLength`                                                  | `jdk.internal.util.ArraysSupport`                          |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `<init>`                                                     | `java.util.Spliterators$DoubleArraySpliterator`            |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `<init>`                                                     | `java.util.zip.ZipEntry`                                   |

##### Native

|  Change | Delta |            % | Samples | Function                                                                                                                                                 | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `Dict::Insert`                                                                                                                                           | `<unknown>` |
| +200.0% |    +2 | <0.1% → 0.1% |   1 → 3 | `Unsafe_Park`                                                                                                                                            | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `arrayof_oop_disjoint_arraycopy`                                                                                                                         | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `inflate_table`                                                                                                                                          | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `AccessInternal::PostRuntimeDispatch<XBarrierSet::AccessBarrier<544836ull, XBarrierSet>, (AccessInternal::BarrierType)2, 544836ull>::oop_access_barrier` | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `AccessInternal::PostRuntimeDispatch<XBarrierSet::AccessBarrier<593988ull, XBarrierSet>, (AccessInternal::BarrierType)2, 593988ull>::oop_access_barrier` | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `AllocTracer::send_allocation_in_new_tlab`                                                                                                               | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ClassFileParser::skip_over_field_signature`                                                                                                             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ClassVerifier::verify_method`                                                                                                                           | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `CodeCache::reverse_free_ratio`                                                                                                                          | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ConstMethod::set_inlined_tables_length`                                                                                                                 | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ControlFlowOptimizer::delete_empty_blocks`                                                                                                              | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `FindMethodsByErasedSig::free_node_data`                                                                                                                 | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `GrowableArrayWithAllocator<Instruction*, GrowableArray<Instruction*>>::expand_to`                                                                       | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `HandleMark::~HandleMark`                                                                                                                                | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `ImmutableOopMapBuilder::build`                                                                                                                          | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `InstanceKlass::array_klass`                                                                                                                             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `InstanceKlass::check_valid_for_instantiation`                                                                                                           | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `JNIHandleBlock::oops_do`                                                                                                                                | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `LoaderConstraintTable::find_loader_constraint`                                                                                                          | `<unknown>` |

##### Ours

| Change | Delta |            % |   Samples | Function                | Location                                                               |
| -----: | ----: | -----------: | --------: | ----------------------- | ---------------------------------------------------------------------- |
| +20.0% |   +45 |  5.6% → 9.2% | 225 → 270 | `accumulate`            | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
| +18.5% |   +20 |  2.7% → 4.4% | 108 → 128 | `vectorSum`             | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`              |
|  +5.3% |    +3 |  1.4% → 2.0% |   57 → 60 | `collectClusters`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|    new |    +1 | 0.0% → <0.1% |     0 → 1 | `<init>`                | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
|    new |    +1 | 0.0% → <0.1% |     0 → 1 | `accept`                | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |
|    new |    +1 | 0.0% → <0.1% |     0 → 1 | `boxed`                 | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                 |
|    new |    +1 | 0.0% → <0.1% |     0 → 1 | `forkThreshold`         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
|    new |    +1 | 0.0% → <0.1% |     0 → 1 | `lambda$generateData$5` | `org.renaissance.jdk.concurrent.JavaKMeans`                            |

##### JIT

| Change | Delta |            % | Samples | Function                 | Location    |
| -----: | ----: | -----------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `I2C/C2I adapters(0xba)` | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                     | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------ | ----------- |
|  +80.0% |    +4 |  0.1% → 0.3% |   5 → 9 | `XMark::follow_small_array`                                  | `<unknown>` |
|  +40.0% |    +2 |  0.1% → 0.2% |   5 → 7 | `XRelocateClosure<XRelocateSmallAllocator>::relocate_object` | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `XBarrierSetNMethod::nmethod_entry_barrier`                  | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `XCollectedHeap::array_allocate`                             | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `XMark::follow_array_object`                                 | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `XMarkThreadLocalStacks::pop_slow`                           | `<unknown>` |
| +100.0% |    +1 | <0.1% → 0.1% |   1 → 2 | `XRelocateClosure<XRelocateSmallAllocator>::do_object`       | `<unknown>` |

##### Standard library

|  Change | Delta |            % | Samples | Function               | Location                                        |
| ------: | ----: | -----------: | ------: | ---------------------- | ----------------------------------------------- |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `<init>`               | `java.util.stream.AbstractPipeline`             |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `grow`                 | `java.util.ArrayList`                           |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `signalWaiters`        | `java.util.concurrent.ForkJoinTask`             |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `add`                  | `java.util.ArrayDeque`                          |
| +200.0% |    +2 | <0.1% → 0.1% |   1 → 3 | `doExec`               | `java.util.concurrent.ForkJoinTask`             |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `newLength`            | `jdk.internal.util.ArraysSupport`               |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `<init>`               | `java.util.Spliterators$DoubleArraySpliterator` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `<init>`               | `java.util.zip.ZipEntry`                        |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `add`                  | `java.util.Collections$SetFromMap`              |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `addAll`               | `java.util.ArrayList`                           |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `appendParameterTypes` | `java.lang.invoke.MethodType`                   |
|  +11.1% |    +1 |  0.2% → 0.3% |  9 → 10 | `checkIndex`           | `java.util.Objects`                             |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `findClass`            | `java.net.URLClassLoader`                       |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `floorMod`             | `java.lang.Math`                                |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `forEachRemaining`     | `java.util.Spliterators$DoubleArraySpliterator` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `forEachRemaining`     | `java.util.stream.Streams$RangeIntSpliterator`  |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `getAndClearInterrupt` | `java.lang.Thread`                              |
| +100.0% |    +1 | <0.1% → 0.1% |   1 → 2 | `getAndSetAccess`      | `java.util.concurrent.ForkJoinPool$WorkQueue`   |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `getRawResult`         | `java.util.concurrent.RecursiveTask`            |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `getStreamAndOpFlags`  | `java.util.stream.AbstractPipeline`             |

##### Compiler

| Change | Delta |            % | Samples | Function                                        | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------------------- | ----------- |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `IndexSet::IndexSet`                            | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `PhaseChaitin::build_ifg_physical`              | `<unknown>` |
|    new |    +2 |  0.0% → 0.1% |   0 → 2 | `PhaseIdealLoop::split_if_with_blocks_post`     | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Compilation::generate_exception_handler_table` | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `DecodeNKlassNode::Identity`                    | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphBuilder::ScopeData::add_to_work_list`     | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `GraphBuilder::try_inline_full`                 | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `IfFalseNode::Opcode`                           | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `IfNode::Opcode`                                | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `JVMState::JVMState`                            | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `LinearScan::build_intervals`                   | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `MachProjNode::bottom_type`                     | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `MachSpillCopyNode::implementation`             | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `MacroAssembler::legitimize_address`            | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `MacroAssembler::pd_patch_instruction_size`     | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `MemNode::Ideal_common`                         | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Node::Node`                                    | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `NodeHash::hash_delete`                         | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `Node_Array::operator[]`                        | `<unknown>` |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `PhaseCFG::build_dominator_tree`                | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                                                                                     | Location                                                   |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
|  -65.9% |  -300 |  11.3% → 5.3% | 455 → 155 | `zero_blocks`                                                                                                | `<unknown>`                                                |
|  -55.1% |  -217 |   9.8% → 6.0% | 394 → 177 | `forward_copy_longs`                                                                                         | `<unknown>`                                                |
|  -51.7% |  -122 |   5.9% → 3.9% | 236 → 114 | `__bzero`                                                                                                    | `<unknown>`                                                |
|  -22.9% |   -89 |  9.7% → 10.2% | 389 → 300 | `distance`                                                                                                   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -71.6% |   -68 |   2.4% → 0.9% |   95 → 27 | `ObjArrayAllocator::initialize`                                                                              | `<unknown>`                                                |
|  -64.6% |   -31 |   1.2% → 0.6% |   48 → 17 | `copyOf`                                                                                                     | `java.util.Arrays`                                         |
|   -3.4% |   -27 | 19.7% → 25.9% | 789 → 762 | `__psynch_cvwait`                                                                                            | `<unknown>`                                                |
|  -32.9% |   -24 |   1.8% → 1.7% |   73 → 49 | `computeIfAbsent`                                                                                            | `java.util.HashMap`                                        |
|  -11.8% |   -21 |   4.4% → 5.3% | 178 → 157 | `findNearestCentroid`                                                                                        | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -75.0% |   -18 |   0.6% → 0.2% |    24 → 6 | `void XMark::mark_object<true, true, false, false>`                                                          | `<unknown>`                                                |
|  -24.4% |   -11 |   1.1% → 1.2% |   45 → 34 | `__psynch_cvsignal`                                                                                          | `<unknown>`                                                |
|  -31.4% |   -11 |   0.9% → 0.8% |   35 → 24 | `__psynch_mutexwait`                                                                                         | `<unknown>`                                                |
|  -57.9% |   -11 |   0.5% → 0.3% |    19 → 8 | `_platform_memset`                                                                                           | `<unknown>`                                                |
| removed |   -11 |   0.3% → 0.0% |    11 → 0 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>`                                                |
|   -6.0% |   -10 |   4.1% → 5.3% | 166 → 156 | `XBarrierSetRuntime::load_barrier_on_oop_array`                                                              | `<unknown>`                                                |
|  -37.0% |   -10 |   0.7% → 0.6% |   27 → 17 | `add`                                                                                                        | `java.util.ArrayList`                                      |
|  -52.9% |    -9 |   0.4% → 0.3% |    17 → 8 | `XObjArrayAllocator::initialize`                                                                             | `<unknown>`                                                |
|  -58.3% |    -7 |   0.3% → 0.2% |    12 → 5 | `void XMark::mark_object<false, true, false, true>`                                                          | `<unknown>`                                                |
|   -7.0% |    -6 |   2.1% → 2.7% |   86 → 80 | `elementData`                                                                                                | `java.util.ArrayList`                                      |
|  -40.0% |    -6 |   0.4% → 0.3% |    15 → 9 | `inflate_fast`                                                                                               | `<unknown>`                                                |

##### Native

|  Change | Delta |             % |   Samples | Function                                                    | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------------- | ----------- |
|  -55.1% |  -217 |   9.8% → 6.0% | 394 → 177 | `forward_copy_longs`                                        | `<unknown>` |
|  -51.7% |  -122 |   5.9% → 3.9% | 236 → 114 | `__bzero`                                                   | `<unknown>` |
|  -71.6% |   -68 |   2.4% → 0.9% |   95 → 27 | `ObjArrayAllocator::initialize`                             | `<unknown>` |
|   -3.4% |   -27 | 19.7% → 25.9% | 789 → 762 | `__psynch_cvwait`                                           | `<unknown>` |
|  -24.4% |   -11 |   1.1% → 1.2% |   45 → 34 | `__psynch_cvsignal`                                         | `<unknown>` |
|  -31.4% |   -11 |   0.9% → 0.8% |   35 → 24 | `__psynch_mutexwait`                                        | `<unknown>` |
|  -57.9% |   -11 |   0.5% → 0.3% |    19 → 8 | `_platform_memset`                                          | `<unknown>` |
|  -40.0% |    -6 |   0.4% → 0.3% |    15 → 9 | `inflate_fast`                                              | `<unknown>` |
| removed |    -5 |   0.1% → 0.0% |     5 → 0 | `Parker::park`                                              | `<unknown>` |
|  -45.5% |    -5 |   0.3% → 0.2% |    11 → 6 | `_tlv_get_addr`                                             | `<unknown>` |
| removed |    -4 |   0.1% → 0.0% |     4 → 0 | `sys_icache_invalidate`                                     | `<unknown>` |
|  -50.0% |    -3 |          0.1% |     6 → 3 | `InstanceKlass::find_method_index`                          | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `MemAllocator::Allocation::notify_allocation_jvmti_sampler` | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `ObjAllocator::initialize`                                  | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `SymbolTable::lookup_only`                                  | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `nmethod::metadata_addr_at`                                 | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `pthread_mutex_lock`                                        | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `pthread_mutex_trylock`                                     | `<unknown>` |
|  -15.4% |    -2 |   0.3% → 0.4% |   13 → 11 | `semaphore_wait_trap`                                       | `<unknown>` |
| removed |    -2 |  <0.1% → 0.0% |     2 → 0 | `swtch_pri`                                                 | `<unknown>` |

##### Ours

|  Change | Delta |            % |   Samples | Function                   | Location                                                   |
| ------: | ----: | -----------: | --------: | -------------------------- | ---------------------------------------------------------- |
|  -22.9% |   -89 | 9.7% → 10.2% | 389 → 300 | `distance`                 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -11.8% |   -21 |  4.4% → 5.3% | 178 → 157 | `findNearestCentroid`      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -33.3% |    -4 |         0.3% |    12 → 8 | `computeDirectly`          | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  -50.0% |    -3 |         0.1% |     6 → 3 | `lambda$generateData$3`    | `org.renaissance.jdk.concurrent.JavaKMeans`                |
|  -66.7% |    -2 | 0.1% → <0.1% |     3 → 1 | `add`                      | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  -66.7% |    -2 | 0.1% → <0.1% |     3 → 1 | `createSubtask`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -2 | <0.1% → 0.0% |     2 → 0 | `lambda$collectClusters$0` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -66.7% |    -2 | 0.1% → <0.1% |     3 → 1 | `lambda$merge$6`           | `org.renaissance.jdk.concurrent.JavaKMeans`                |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `<init>`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `apply`                    | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`        |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `combineResults`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `div`                      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `lambda$run$0`             | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### JIT

|  Change | Delta |            % |   Samples | Function      | Location    |
| ------: | ----: | -----------: | --------: | ------------- | ----------- |
|  -65.9% |  -300 | 11.3% → 5.3% | 455 → 155 | `zero_blocks` | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |     2 → 0 | `vtable stub` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `itable stub` | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % |   Samples | Function                                                                                                     | Location    |
| ------: | ----: | -----------: | --------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
|  -75.0% |   -18 |  0.6% → 0.2% |    24 → 6 | `void XMark::mark_object<true, true, false, false>`                                                          | `<unknown>` |
| removed |   -11 |  0.3% → 0.0% |    11 → 0 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
|   -6.0% |   -10 |  4.1% → 5.3% | 166 → 156 | `XBarrierSetRuntime::load_barrier_on_oop_array`                                                              | `<unknown>` |
|  -52.9% |    -9 |  0.4% → 0.3% |    17 → 8 | `XObjArrayAllocator::initialize`                                                                             | `<unknown>` |
|  -58.3% |    -7 |  0.3% → 0.2% |    12 → 5 | `void XMark::mark_object<false, true, false, true>`                                                          | `<unknown>` |
|  -41.7% |    -5 |  0.3% → 0.2% |    12 → 7 | `XBarrier::relocate_or_mark`                                                                                 | `<unknown>` |
|  -62.5% |    -5 |  0.2% → 0.1% |     8 → 3 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                    | `<unknown>` |
|  -55.6% |    -5 |  0.2% → 0.1% |     9 → 4 | `XRelocate::relocate_object`                                                                                 | `<unknown>` |
|  -66.7% |    -4 |         0.1% |     6 → 2 | `XMark::work_without_timeout`                                                                                | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |     4 → 1 | `XLiveMap::iterate_segment`                                                                                  | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |     2 → 0 | `XMarkStackAllocator::alloc_magazine`                                                                        | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |     2 → 0 | `XObjectAllocator::alloc_object`                                                                             | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |     2 → 0 | `XObjectAllocator::alloc_object_in_shared_page`                                                              | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `XBarrier::load_barrier_on_oop_slow_path`                                                                    | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `XBarrier::weak_load_barrier_on_oop_slow_path`                                                               | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `XCollectedHeap::allocate_new_tlab`                                                                          | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `XCompiledICProtectionBehaviour::lock`                                                                       | `<unknown>` |
|  -50.0% |    -1 |        <0.1% |     2 → 1 | `XHeap::select_relocation_set`                                                                               | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `XMark::follow_large_array`                                                                                  | `<unknown>` |
|  -11.1% |    -1 |  0.2% → 0.3% |     9 → 8 | `XMark::follow_object`                                                                                       | `<unknown>` |

##### Standard library

|  Change | Delta |            % | Samples | Function           | Location                                           |
| ------: | ----: | -----------: | ------: | ------------------ | -------------------------------------------------- |
|  -64.6% |   -31 |  1.2% → 0.6% | 48 → 17 | `copyOf`           | `java.util.Arrays`                                 |
|  -32.9% |   -24 |  1.8% → 1.7% | 73 → 49 | `computeIfAbsent`  | `java.util.HashMap`                                |
|  -37.0% |   -10 |  0.7% → 0.6% | 27 → 17 | `add`              | `java.util.ArrayList`                              |
|   -7.0% |    -6 |  2.1% → 2.7% | 86 → 80 | `elementData`      | `java.util.ArrayList`                              |
|  -75.0% |    -6 |  0.2% → 0.1% |   8 → 2 | `newNode`          | `java.util.HashMap`                                |
| removed |    -5 |  0.1% → 0.0% |   5 → 0 | `get`              | `java.util.ArrayList`                              |
|  -44.4% |    -4 |         0.2% |   9 → 5 | `hash`             | `java.util.HashMap`                                |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `toArray`          | `java.util.ArrayList`                              |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `compareAndSet`    | `java.util.concurrent.atomic.AtomicLong`           |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `resize`           | `java.util.HashMap`                                |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `scan`             | `java.util.concurrent.ForkJoinPool`                |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`      |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `<init>`           | `java.lang.String`                                 |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `<init>`           | `java.lang.invoke.InnerClassLambdaMetafactory`     |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `<init>`           | `java.lang.invoke.MemberName`                      |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `<init>`           | `java.util.ArrayList`                              |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `<init>`           | `java.util.zip.ZipFile$ZipFileInflaterInputStream` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `SH`               | `java.util.zip.ZipUtils`                           |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `accept`           | `java.util.stream.IntPipeline$1$1`                 |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `allocateInstance` | `java.lang.invoke.DirectMethodHandle`              |

##### Compiler

|  Change | Delta |            % | Samples | Function                                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------ | ----------- |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `LinearScan::assign_reg_num`                     | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `PhaseAggressiveCoalesce::insert_copies`         | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `PhaseCFG::schedule_early`                       | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `PhaseChaitin::post_allocate_copy_removal`       | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `TypeOopPtr::TypeOopPtr`                         | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `AddNode::hash`                                  | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ArrayCopyNode::connect_outputs`                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Compile::Init`                                  | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Compile::find_alias_type`                       | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `GraphBuilder::iterate_bytecodes_for_block`      | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `GraphBuilder::state_at_entry`                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `IfNode::pinned`                                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `LIRGenerator::do_CheckCast`                     | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `LIRGenerator::load_immediate`                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `LIR_Assembler::record_non_safepoint_debug_info` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `LIR_OpVisitState::do_input`                     | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `LinearScan::create_interval`                    | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `MachNode::alignment_required`                   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `MachNode::ideal_reg`                            | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Matcher::find_shared`                           | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
| +20.0% |   +45 | 100.0% | 225 → 270 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                  |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------------------- |
| +18.5% |   +20 | 100.0% | 108 → 128 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `XMark::follow_small_array` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                        | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------- | ----------- |
|    new |    +4 | 0.0% → 44.4% |   0 → 4 | `XMark::work_without_timeout` | `<unknown>` |

##### `<init>` (`java.util.stream.AbstractPipeline`)

| Change | Delta |            % | Samples | Caller   | Location                             |
| -----: | ----: | -----------: | ------: | -------- | ------------------------------------ |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `<init>` | `java.util.stream.ReferencePipeline` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `<init>` | `java.util.stream.IntPipeline`       |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % | Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
|  +5.3% |    +3 | 100.0% | 57 → 60 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `grow` (`java.util.ArrayList`)

| Change | Delta |            % | Samples | Caller | Location              |
| -----: | ----: | -----------: | ------: | ------ | --------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `grow` | `java.util.ArrayList` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `add`  | `java.util.ArrayList` |

##### `signalWaiters` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |            % | Samples | Caller      | Location                            |
| -----: | ----: | -----------: | ------: | ----------- | ----------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `setDone`   | `java.util.concurrent.ForkJoinTask` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `Dict::Insert` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Type::hashcons` | `<unknown>` |

##### `IndexSet::IndexSet` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks_post` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `Unsafe_Park` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller | Location                   |
| ------: | ----: | -----: | ------: | ------ | -------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `park` | `jdk.internal.misc.Unsafe` |

##### `XRelocateClosure<XRelocateSmallAllocator>::relocate_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                 | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ | ----------- |
| +50.0% |    +2 | 80.0% → 85.7% |   4 → 6 | `XRelocateClosure<XRelocateSmallAllocator>::do_object` | `<unknown>` |

##### `add` (`java.util.ArrayDeque`)

| Change | Delta |             % | Samples | Caller            | Location                                  |
| -----: | ----: | ------------: | ------: | ----------------- | ----------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `releaseInflater` | `java.util.zip.ZipFile$CleanableResource` |

##### `arrayof_oop_disjoint_arraycopy` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location              |
| -----: | ----: | ------------: | ------: | -------- | --------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `addAll` | `java.util.ArrayList` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |              % | Samples | Caller             | Location                                      |
| ------: | ----: | -------------: | ------: | ------------------ | --------------------------------------------- |
|     new |    +1 |   0.0% → 33.3% |   0 → 1 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| +100.0% |    +1 | 100.0% → 66.7% |   1 → 2 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `inflate_table` (`<unknown>`)

| Change | Delta |             % | Samples | Caller    | Location    |
| -----: | ----: | ------------: | ------: | --------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `inflate` | `<unknown>` |

##### `newLength` (`jdk.internal.util.ArraysSupport`)

| Change | Delta |             % | Samples | Caller | Location              |
| -----: | ----: | ------------: | ------: | ------ | --------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `grow` | `java.util.ArrayList` |

##### `<init>` (`java.util.Spliterators$DoubleArraySpliterator`)

| Change | Delta |             % | Samples | Caller        | Location                 |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `spliterator` | `java.util.Spliterators` |

##### `<init>` (`java.util.zip.ZipEntry`)

| Change | Delta |             % | Samples | Caller   | Location                 |
| -----: | ----: | ------------: | ------: | -------- | ------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `java.util.jar.JarEntry` |

##### `AccessInternal::PostRuntimeDispatch<XBarrierSet::AccessBarrier<544836ull, XBarrierSet>, (AccessInternal::BarrierType)2, 544836ull>::oop_access_barrier` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `JavaThread::is_interrupted` | `<unknown>` |

##### `AccessInternal::PostRuntimeDispatch<XBarrierSet::AccessBarrier<593988ull, XBarrierSet>, (AccessInternal::BarrierType)2, 593988ull>::oop_access_barrier` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                             | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void OopStorageSetWeakParState<true, false>::oops_do<OopClosure>` | `<unknown>` |

##### `AllocTracer::send_allocation_in_new_tlab` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `MemAllocator::allocate` | `<unknown>` |

##### `ClassFileParser::skip_over_field_signature` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                           | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ClassFileParser::verify_legal_method_signature` | `<unknown>` |

##### `ClassVerifier::verify_method` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ClassVerifier::verify_class` | `<unknown>` |

##### `CodeCache::reverse_free_ratio` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                 | Location    |
| -----: | ----: | ------------: | ------: | ---------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LoopPredicate::apply` | `<unknown>` |

##### `ConstMethod::set_inlined_tables_length` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                  | Location    |
| -----: | ----: | ------------: | ------: | ----------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ConstMethod::allocate` | `<unknown>` |

##### `ControlFlowOptimizer::delete_empty_blocks` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ControlFlowOptimizer::optimize` | `<unknown>` |

##### `FindMethodsByErasedSig::free_node_data` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `HierarchyVisitor<FindMethodsByErasedSig>::run` | `<unknown>` |

##### `GrowableArrayWithAllocator<Instruction*, GrowableArray<Instruction*>>::expand_to` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                  | Location    |
| -----: | ----: | ------------: | ------: | ----------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LIRGenerator::do_Base` | `<unknown>` |

##### `HandleMark::~HandleMark` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CollectedHeap::fill_with_object` | `<unknown>` |

##### `ImmutableOopMapBuilder::build` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ImmutableOopMapSet::build_from` | `<unknown>` |

##### `InstanceKlass::array_klass` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `InterpreterRuntime::anewarray` | `<unknown>` |

##### `InstanceKlass::check_valid_for_instantiation` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Unsafe_AllocateInstance` | `<unknown>` |

##### `JNIHandleBlock::oops_do` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `JavaThread::oops_do_no_frames` | `<unknown>` |

##### `LoaderConstraintTable::find_loader_constraint` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LoaderConstraintTable::add_entry` | `<unknown>` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |             % | Samples | Caller   | Location                                                   |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`)

| Change | Delta |             % | Samples | Caller    | Location            |
| -----: | ----: | ------------: | ------: | --------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `forEach` | `java.util.HashMap` |

##### `boxed` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |             % | Samples | Caller                   | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$generateData$5` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % | Samples | Caller  | Location                                            |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller     | Location                                 |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `hashCode` | `jdk.internal.jimage.ImageStringsReader` |

##### `XBarrierSetNMethod::nmethod_entry_barrier` (`<unknown>`)

| Change | Delta |             % | Samples | Caller    | Location         |
| -----: | ----: | ------------: | ------: | --------- | ---------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ordinal` | `java.lang.Enum` |

##### `XCollectedHeap::array_allocate` (`<unknown>`)

| Change | Delta |             % | Samples | Caller            | Location    |
| -----: | ----: | ------------: | ------: | ----------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_new_array_Java` | `<unknown>` |

##### `XMark::follow_array_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `XMark::work_without_timeout` | `<unknown>` |

##### `XMarkThreadLocalStacks::pop_slow` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `XMark::work_without_timeout` | `<unknown>` |

##### `XRelocateClosure<XRelocateSmallAllocator>::do_object` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                      | Location    |
| -----: | ----: | -----------: | ------: | --------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `XLiveMap::iterate_segment` | `<unknown>` |

##### `add` (`java.util.Collections$SetFromMap`)

| Change | Delta |             % | Samples | Caller           | Location                |
| -----: | ----: | ------------: | ------: | ---------------- | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getInputStream` | `java.util.zip.ZipFile` |

##### `addAll` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller           | Location                                    |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `appendParameterTypes` (`java.lang.invoke.MethodType`)

| Change | Delta |             % | Samples | Caller                   | Location                              |
| -----: | ----: | ------------: | ------: | ------------------------ | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `makePreparedLambdaForm` | `java.lang.invoke.DirectMethodHandle` |

##### `checkIndex` (`java.util.Objects`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
| +11.1% |    +1 | 100.0% |  9 → 10 | `get`  | `java.util.ArrayList` |

##### `findClass` (`java.net.URLClassLoader`)

| Change | Delta |             % | Samples | Caller      | Location                |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `loadClass` | `java.lang.ClassLoader` |

##### `floorMod` (`java.lang.Math`)

| Change | Delta |             % | Samples | Caller   | Location                                                  |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `adjust` | `sun.util.calendar.ZoneInfoFile$ZoneOffsetTransitionRule` |

##### `forEachRemaining` (`java.util.Spliterators$DoubleArraySpliterator`)

| Change | Delta |             % | Samples | Caller             | Location                         |
| -----: | ----: | ------------: | ------: | ------------------ | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `forEachRemaining` | `java.util.Spliterator$OfDouble` |

##### `forEachRemaining` (`java.util.stream.Streams$RangeIntSpliterator`)

| Change | Delta |             % | Samples | Caller             | Location                      |
| -----: | ----: | ------------: | ------: | ------------------ | ----------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `forEachRemaining` | `java.util.Spliterator$OfInt` |

##### `getAndClearInterrupt` (`java.lang.Thread`)

| Change | Delta |             % | Samples | Caller        | Location           |
| -----: | ----: | ------------: | ------: | ------------- | ------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `interrupted` | `java.lang.Thread` |

##### `getAndSetAccess` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |      % | Samples | Caller | Location                                      |
| ------: | ----: | -----: | ------: | ------ | --------------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `push` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `getRawResult` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |             % | Samples | Caller | Location                            |
| -----: | ----: | ------------: | ------: | ------ | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `getStreamAndOpFlags` (`java.util.stream.AbstractPipeline`)

| Change | Delta |             % | Samples | Caller                   | Location                            |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `exactOutputSizeIfKnown` | `java.util.stream.AbstractPipeline` |

##### `Compilation::generate_exception_handler_table` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Compilation::emit_code_body` | `<unknown>` |

##### `DecodeNKlassNode::Identity` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Parse::catch_inline_exceptions` | `<unknown>` |

##### `GraphBuilder::ScopeData::add_to_work_list` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `GraphBuilder::try_inline_full` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `GraphBuilder::try_inline` | `<unknown>` |

##### `IfFalseNode::Opcode` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `IfNode::Opcode` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `JVMState::JVMState` (`<unknown>`)

| Change | Delta |             % | Samples | Caller             | Location    |
| -----: | ----: | ------------: | ------: | ------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `Compile::Compile` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `MachProjNode::bottom_type` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseCFG::schedule_late` | `<unknown>` |

##### `MachSpillCopyNode::implementation` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseOutput::scratch_emit_size` | `<unknown>` |

##### `MacroAssembler::legitimize_address` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LIR_Assembler::reg2stack` | `<unknown>` |

##### `MacroAssembler::pd_patch_instruction_size` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `AbstractAssembler::bind` | `<unknown>` |

##### `MemNode::Ideal_common` (`<unknown>`)

| Change | Delta |             % | Samples | Caller            | Location    |
| -----: | ----: | ------------: | ------: | ----------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `LoadNode::Ideal` | `<unknown>` |

##### `Node::Node` (`<unknown>`)

| Change | Delta |             % | Samples | Caller               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `NodeHash::NodeHash` | `<unknown>` |

##### `NodeHash::hash_delete` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseIterGVN::rehash_node_delayed` | `<unknown>` |

##### `Node_Array::operator[]` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `IdealLoopTree::policy_range_check` | `<unknown>` |

##### `PhaseCFG::build_dominator_tree` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseCFG::do_global_code_motion` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % |  Samples | Caller                | Location                                                   |
| ------: | ----: | ------------: | -------: | --------------------- | ---------------------------------------------------------- |
|  -63.0% |  -167 | 58.2% → 63.2% | 265 → 98 | `merge`               | `java.util.HashMap`                                        |
|  -65.6% |   -99 | 33.2% → 33.5% | 151 → 52 | `copyOf`              | `java.util.Arrays`                                         |
|  -85.2% |   -23 |   5.9% → 2.6% |   27 → 4 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -88.9% |    -8 |   2.0% → 0.6% |    9 → 1 | `grow`                | `java.util.ArrayList`                                      |
| removed |    -3 |   0.7% → 0.0% |    3 → 0 | `resize`              | `java.util.HashMap`                                        |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------------- | ----------- |
| -57.3% |  -217 | 96.2% → 91.5% | 379 → 162 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |

##### `__bzero` (`<unknown>`)

| Change | Delta |              % |   Samples | Caller                                  | Location    |
| -----: | ----: | -------------: | --------: | --------------------------------------- | ----------- |
| -52.1% |  -123 | 100.0% → 99.1% | 236 → 113 | `MemAllocator::allocate`                | `<unknown>` |
|    new |    +1 |    0.0% → 0.9% |     0 → 1 | `ComputeLinearScanOrder::compute_order` | `<unknown>` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller                | Location                                                   |
| -----: | ----: | -----: | --------: | --------------------- | ---------------------------------------------------------- |
| -22.9% |   -89 | 100.0% | 389 → 300 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                            | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------- | ----------- |
|  -71.0% |   -66 | 97.9% → 100.0% | 93 → 27 | `MemAllocator::allocate`          | `<unknown>` |
| removed |    -2 |    2.1% → 0.0% |   2 → 0 | `CollectedHeap::fill_with_object` | `<unknown>` |

##### `copyOf` (`java.util.Arrays`)

|  Change | Delta |              % | Samples | Caller    | Location              |
| ------: | ----: | -------------: | ------: | --------- | --------------------- |
|  -60.5% |   -26 | 89.6% → 100.0% | 43 → 17 | `grow`    | `java.util.ArrayList` |
| removed |    -5 |   10.4% → 0.0% |   5 → 0 | `toArray` | `java.util.ArrayList` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |           % | Samples | Caller                      | Location    |
| -----: | ----: | ----------: | ------: | --------------------------- | ----------- |
| -41.8% |   -28 | 8.5% → 5.1% | 67 → 39 | `PlatformMonitor::wait`     | `<unknown>` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `PlatformEvent::park_nanos` | `<unknown>` |

##### `computeIfAbsent` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------------------- |
| -32.9% |   -24 | 100.0% | 73 → 49 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |   Samples | Caller            | Location                                                   |
| -----: | ----: | ------------: | --------: | ----------------- | ---------------------------------------------------------- |
| -12.1% |   -21 | 97.2% → 96.8% | 173 → 152 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `void XMark::mark_object<true, true, false, false>` (`<unknown>`)

| Change | Delta |     % | Samples | Caller                                    | Location    |
| -----: | ----: | ----: | ------: | ----------------------------------------- | ----------- |
| -75.0% |   -15 | 83.3% |  20 → 5 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |
| -75.0% |    -3 | 16.7% |   4 → 1 | `XMark::follow_small_array`               | `<unknown>` |

##### `__psynch_cvsignal` (`<unknown>`)

| Change | Delta |      % | Samples | Caller          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| -24.4% |   -11 | 100.0% | 45 → 34 | `Unsafe_Unpark` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -31.4% |   -11 | 100.0% | 35 → 24 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|  -66.7% |   -10 | 78.9% → 62.5% |  15 → 5 | `MemAllocator::allocate`          | `<unknown>` |
| removed |    -1 |   5.3% → 0.0% |   1 → 0 | `GraphBuilder::append_with_bci`   | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `InstanceKlass::link_class_impl`  | `<unknown>` |
|  -50.0% |    -1 | 10.5% → 12.5% |   2 → 1 | `Matcher::Label_Root`             | `<unknown>` |
| removed |    -1 |   5.3% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                   | Location    |
| ------: | ----: | -----------: | ------: | ------------------------ | ----------- |
| removed |    -7 | 63.6% → 0.0% |   7 → 0 | `XMark::follow_object`   | `<unknown>` |
| removed |    -4 | 36.4% → 0.0% |   4 → 0 | `XMark::mark_and_follow` | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_array` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------------- | ----------- |
| -15.6% |    -5 | 19.3% → 17.3% |   32 → 27 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|  -3.7% |    -5 | 80.7% → 82.7% | 134 → 129 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |

##### `add` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller | Location              |
| -----: | ----: | ------------: | ------: | ------ | --------------------- |
| -43.5% |   -10 | 85.2% → 76.5% | 23 → 13 | `add`  | `java.util.ArrayList` |

##### `XObjArrayAllocator::initialize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -52.9% |    -9 | 100.0% |  17 → 8 | `MemAllocator::allocate` | `<unknown>` |

##### `void XMark::mark_object<false, true, false, true>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| -58.3% |    -7 | 100.0% |  12 → 5 | `XBarrier::relocate_or_mark` | `<unknown>` |

##### `elementData` (`java.util.ArrayList`)

| Change | Delta |      % | Samples | Caller | Location              |
| -----: | ----: | -----: | ------: | ------ | --------------------- |
|  -7.0% |    -6 | 100.0% | 86 → 80 | `get`  | `java.util.ArrayList` |

##### `inflate_fast` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -40.0% |    -6 | 100.0% |  15 → 9 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `Parker::park` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location    |
| ------: | ----: | ------------: | ------: | ------------- | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `Unsafe_Park` | `<unknown>` |

##### `_tlv_get_addr` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                      | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
| removed |    -2 | 18.2% → 0.0% |   2 → 0 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `LIRGenerator::do_Invoke`                   | `<unknown>` |
| removed |    -1 |  9.1% → 0.0% |   1 → 0 | `Optimizer::eliminate_null_checks`          | `<unknown>` |
| removed |    -1 |  9.1% → 0.0% |   1 → 0 | `TypeAryPtr::add_offset`                    | `<unknown>` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `TypeInterfaces::intersection_with`         | `<unknown>` |

##### `sys_icache_invalidate` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `CodeBuffer::copy_code_to`            | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `XIsUnloadingBehaviour::has_dead_oop` | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `XNMethodUnlinkClosure::do_nmethod`   | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                  | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------- | ----------- |
| removed |    -4 |   66.7% → 0.0% |   4 → 0 | `InstanceKlass::uncached_lookup_method` | `<unknown>` |
|  +50.0% |    +1 | 33.3% → 100.0% |   2 → 3 | `InstanceKlass::find_method`            | `<unknown>` |

##### `MemAllocator::Allocation::notify_allocation_jvmti_sampler` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `MemAllocator::allocate` | `<unknown>` |

##### `ObjAllocator::initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `MemAllocator::allocate` | `<unknown>` |

##### `SymbolTable::lookup_only` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `nmethod::metadata_addr_at` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `vframeStreamCommon::fill_from_compiled_frame` | `<unknown>` |

##### `pthread_mutex_lock` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Mutex::lock_without_safepoint_check` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `_pthread_cond_wait`                  | `<unknown>` |

##### `pthread_mutex_trylock` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                    | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Unsafe_Park`                             | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ciMethodData::load_remaining_extra_data` | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                           | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------- | ----------- |
| removed |    -6 |   46.2% → 0.0% |   6 → 0 | `WorkerThread::run`              | `<unknown>` |
|  +57.1% |    +4 | 53.8% → 100.0% |  7 → 11 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `swtch_pri` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `CompileBroker::make_thread` | `<unknown>` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |              % | Samples | Caller      | Location                                               |
| ------: | ----: | -------------: | ------: | ----------- | ------------------------------------------------------ |
|  -20.0% |    -2 | 83.3% → 100.0% |  10 → 8 | `[unknown]` | `<unknown>`                                            |
| removed |    -2 |   16.7% → 0.0% |   2 → 0 | `compute`   | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$generateData$3` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -50.0% |    -3 | 100.0% |   6 → 3 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `add` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % | Samples | Caller           | Location                                                  |
| -----: | ----: | -----: | ------: | ---------------- | --------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `createSubtask` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % | Samples | Caller    | Location                                               |
| -----: | ----: | -----: | ------: | --------- | ------------------------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `lambda$collectClusters$0` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller  | Location                                                                              |
| ------: | ----: | ------------: | ------: | ------- | ------------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask$$Lambda.0x000000d801186b38` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % | Samples | Caller  | Location                                            |
| -----: | ----: | -----: | ------: | ------- | --------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller         | Location                                    |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

|  Change | Delta |             % | Samples | Caller   | Location                           |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `div` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |             % | Samples | Caller | Location                                                               |
| ------: | ----: | ------------: | ------: | ------ | ---------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8` |

##### `vtable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `itable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                           |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `XBarrier::relocate_or_mark` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                    | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- | ----------- |
| -45.5% |    -5 | 91.7% → 85.7% |  11 → 6 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location                                                   |
| ------: | ----: | ------------: | ------: | --------------------- | ---------------------------------------------------------- |
|  -66.7% |    -2 | 37.5% → 33.3% |   3 → 1 | `computeDirectly`     | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|  -50.0% |    -1 | 25.0% → 33.3% |   2 → 1 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `vectorSum`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |

##### `XRelocate::relocate_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                    | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- | ----------- |
| -62.5% |    -5 | 88.9% → 75.0% |   8 → 3 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>` |

##### `XMark::work_without_timeout` (`<unknown>`)

| Change | Delta |      % | Samples | Caller        | Location    |
| -----: | ----: | -----: | ------: | ------------- | ----------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `XMark::work` | `<unknown>` |

##### `XLiveMap::iterate_segment` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                  | Location    |
| -----: | ----: | -----: | ------: | ----------------------- | ----------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `XPage::object_iterate` | `<unknown>` |

##### `XMarkStackAllocator::alloc_magazine` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `XMarkThreadLocalStacks::push_slow` | `<unknown>` |

##### `XObjectAllocator::alloc_object` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `XObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `XCollectedHeap::allocate_new_tlab` | `<unknown>` |

##### `XBarrier::load_barrier_on_oop_slow_path` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller            | Location                                                  |
| ------: | ----: | ------------: | ------: | ----------------- | --------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `XBarrier::weak_load_barrier_on_oop_slow_path` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                   | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `AccessInternal::PostRuntimeDispatch<XBarrierSet::AccessBarrier<282694ull, XBarrierSet>, (AccessInternal::BarrierType)3, 282694ull>::oop_access_barrier` | `<unknown>` |

##### `XCollectedHeap::allocate_new_tlab` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `XCompiledICProtectionBehaviour::lock` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SharedRuntime::reresolve_call_site` | `<unknown>` |

##### `XHeap::select_relocation_set` (`<unknown>`)

| Change | Delta |      % | Samples | Caller        | Location    |
| -----: | ----: | -----: | ------: | ------------- | ----------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `XDriver::gc` | `<unknown>` |

##### `XMark::follow_large_array` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `XMark::work_without_timeout` | `<unknown>` |

##### `XMark::follow_object` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -11.1% |    -1 | 100.0% |   9 → 8 | `XMark::mark_and_follow` | `<unknown>` |

##### `newNode` (`java.util.HashMap`)

|  Change | Delta |              % | Samples | Caller            | Location            |
| ------: | ----: | -------------: | ------: | ----------------- | ------------------- |
|  -60.0% |    -3 | 62.5% → 100.0% |   5 → 2 | `computeIfAbsent` | `java.util.HashMap` |
| removed |    -2 |   25.0% → 0.0% |   2 → 0 | `putVal`          | `java.util.HashMap` |
| removed |    -1 |   12.5% → 0.0% |   1 → 0 | `merge`           | `java.util.HashMap` |

##### `get` (`java.util.ArrayList`)

|  Change | Delta |            % | Samples | Caller                | Location                                                   |
| ------: | ----: | -----------: | ------: | --------------------- | ---------------------------------------------------------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -2 | 40.0% → 0.0% |   2 → 0 | `collectClusters`     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `hash` (`java.util.HashMap`)

|  Change | Delta |              % | Samples | Caller            | Location            |
| ------: | ----: | -------------: | ------: | ----------------- | ------------------- |
|  -37.5% |    -3 | 88.9% → 100.0% |   8 → 5 | `computeIfAbsent` | `java.util.HashMap` |
| removed |    -1 |   11.1% → 0.0% |   1 → 0 | `merge`           | `java.util.HashMap` |

##### `toArray` (`java.util.ArrayList`)

|  Change | Delta |            % | Samples | Caller   | Location              |
| ------: | ----: | -----------: | ------: | -------- | --------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `<init>` | `java.util.ArrayList` |

##### `compareAndSet` (`java.util.concurrent.atomic.AtomicLong`)

|  Change | Delta |             % | Samples | Caller | Location           |
| ------: | ----: | ------------: | ------: | ------ | ------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `next` | `java.util.Random` |

##### `resize` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Caller            | Location            |
| ------: | ----: | -----------: | ------: | ----------------- | ------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `computeIfAbsent` | `java.util.HashMap` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `putVal`          | `java.util.HashMap` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % | Samples | Caller      | Location                            |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

|  Change | Delta |             % | Samples | Caller      | Location                            |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `<init>` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller   | Location           |
| ------: | ----: | ------------: | ------: | -------- | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `java.lang.String` |

##### `<init>` (`java.lang.invoke.InnerClassLambdaMetafactory`)

|  Change | Delta |             % | Samples | Caller        | Location                             |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `metafactory` | `java.lang.invoke.LambdaMetafactory` |

##### `<init>` (`java.lang.invoke.MemberName`)

|  Change | Delta |             % | Samples | Caller        | Location                                    |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `resolveFrom` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `<init>` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller           | Location                                    |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `<init>` (`java.util.zip.ZipFile$ZipFileInflaterInputStream`)

|  Change | Delta |             % | Samples | Caller   | Location                                           |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `java.util.zip.ZipFile$ZipFileInflaterInputStream` |

##### `SH` (`java.util.zip.ZipUtils`)

|  Change | Delta |             % | Samples | Caller   | Location                 |
| ------: | ----: | ------------: | ------: | -------- | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `CENNAM` | `java.util.zip.ZipUtils` |

##### `accept` (`java.util.stream.IntPipeline$1$1`)

|  Change | Delta |             % | Samples | Caller             | Location                                       |
| ------: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `forEachRemaining` | `java.util.stream.Streams$RangeIntSpliterator` |

##### `allocateInstance` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |             % | Samples | Caller             | Location                                             |
| ------: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `newInvokeSpecial` | `java.lang.invoke.LambdaForm$DMH.0x000000d801126400` |

##### `LinearScan::assign_reg_num` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseCFG::schedule_early` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `TypeOopPtr::TypeOopPtr` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                   | Location    |
| ------: | ----: | -----------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `TypeAryPtr::TypeAryPtr` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `TypeInstPtr::make`      | `<unknown>` |

##### `AddNode::hash` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `ArrayCopyNode::connect_outputs` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LibraryCallKit::inline_arraycopy` | `<unknown>` |

##### `Compile::Init` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location    |
| ------: | ----: | ------------: | ------: | ------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Compile::Compile` | `<unknown>` |

##### `Compile::find_alias_type` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                  | Location    |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MemNode::Ideal_common` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `GraphBuilder::state_at_entry` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `GraphBuilder::GraphBuilder` | `<unknown>` |

##### `IfNode::pinned` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `LIRGenerator::do_CheckCast` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIRGenerator::block_do` | `<unknown>` |

##### `LIRGenerator::load_immediate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIRGenerator::increment_event_counter_impl` | `<unknown>` |

##### `LIR_Assembler::record_non_safepoint_debug_info` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_Assembler::process_debug_info` | `<unknown>` |

##### `LIR_OpVisitState::do_input` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LIR_OpVisitState::visit` | `<unknown>` |

##### `LinearScan::create_interval` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScan::build_intervals` | `<unknown>` |

##### `MachNode::alignment_required` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseOutput::Output` | `<unknown>` |

##### `MachNode::ideal_reg` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MachNode::rematerialize` | `<unknown>` |

##### `Matcher::find_shared` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::match` | `<unknown>` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % |   Samples | Function                           | Location                                                                                      |
| ------: | ----: | -----------: | --------: | ---------------------------------- | --------------------------------------------------------------------------------------------- |
|  +16.6% |   +61 | 9.1% → 14.6% | 367 → 428 | `vectorSum`                        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|  +20.0% |   +45 |  5.6% → 9.2% | 225 → 270 | `accumulate`                       | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|  +11.5% |   +45 | 9.7% → 14.8% | 390 → 435 | `awaitWork`                        | `java.util.concurrent.ForkJoinPool`                                                           |
|  +11.3% |   +45 | 9.9% → 15.1% | 399 → 444 | `computeDirectly`                  | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|  +14.8% |   +39 | 6.6% → 10.3% | 263 → 302 | `computeClusterAverages`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|  +14.8% |   +39 | 6.6% → 10.3% | 263 → 302 | `computeDirectly`                  | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|  +13.8% |   +36 | 6.5% → 10.1% | 260 → 296 | `average`                          | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|  +59.4% |   +19 |  0.8% → 1.7% |   32 → 51 | `parkUntil`                        | `java.util.concurrent.locks.LockSupport`                                                      |
| +400.0% |    +8 | <0.1% → 0.3% |    2 → 10 | `PredictedCallGenerator::generate` | `<unknown>`                                                                                   |
| +800.0% |    +8 | <0.1% → 0.3% |     1 → 9 | `XPhysicalMemoryBacking::map`      | `<unknown>`                                                                                   |
| +800.0% |    +8 | <0.1% → 0.3% |     1 → 9 | `_kernelrpc_mach_vm_remap`         | `<unknown>`                                                                                   |
| +800.0% |    +8 | <0.1% → 0.3% |     1 → 9 | `mach_vm_remap`                    | `<unknown>`                                                                                   |
| +350.0% |    +7 | <0.1% → 0.3% |     2 → 9 | `XPhysicalMemoryManager::map`      | `<unknown>`                                                                                   |
| +120.0% |    +6 |  0.1% → 0.4% |    5 → 11 | `Parse::do_call`                   | `<unknown>`                                                                                   |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `apply`                            | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000e0011239e8` |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `apply`                            | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000e001126908`                          |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `forEachRemaining`                 | `java.util.Spliterators$ArraySpliterator`                                                     |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `lambda$toCsvRows$2`               | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`                            |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `rowToArray$1`                     | `org.renaissance.jdk.concurrent.FjKmeans`                                                     |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `setUpBeforeAll$$anonfun$1`        | `org.renaissance.jdk.concurrent.FjKmeans`                                                     |

##### Native

|  Change | Delta |            % | Samples | Function                                        | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------- | ----------- |
| +400.0% |    +8 | <0.1% → 0.3% |  2 → 10 | `PredictedCallGenerator::generate`              | `<unknown>` |
| +800.0% |    +8 | <0.1% → 0.3% |   1 → 9 | `_kernelrpc_mach_vm_remap`                      | `<unknown>` |
| +800.0% |    +8 | <0.1% → 0.3% |   1 → 9 | `mach_vm_remap`                                 | `<unknown>` |
| +120.0% |    +6 |  0.1% → 0.4% |  5 → 11 | `Parse::do_call`                                | `<unknown>` |
|  +71.4% |    +5 |  0.2% → 0.4% |  7 → 12 | `Parse::Parse`                                  | `<unknown>` |
|  +83.3% |    +5 |  0.1% → 0.4% |  6 → 11 | `Parse::do_all_blocks`                          | `<unknown>` |
|  +83.3% |    +5 |  0.1% → 0.4% |  6 → 11 | `Parse::do_one_block`                           | `<unknown>` |
|  +71.4% |    +5 |  0.2% → 0.4% |  7 → 12 | `ParseGenerator::generate`                      | `<unknown>` |
| +166.7% |    +5 |  0.1% → 0.3% |   3 → 8 | `SharedRuntime::resolve_opt_virtual_call_C`     | `<unknown>` |
| +166.7% |    +5 |  0.1% → 0.3% |   3 → 8 | `resolve_opt_virtual_call`                      | `<unknown>` |
|  +57.1% |    +4 |  0.2% → 0.4% |  7 → 11 | `GenericWaitBarrier::Cell::wait`                | `<unknown>` |
|  +57.1% |    +4 |  0.2% → 0.4% |  7 → 11 | `GenericWaitBarrier::wait`                      | `<unknown>` |
|  +44.4% |    +4 |  0.2% → 0.4% |  9 → 13 | `SafepointMechanism::process`                   | `<unknown>` |
|  +57.1% |    +4 |  0.2% → 0.4% |  7 → 11 | `SafepointSynchronize::block`                   | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>` |
| +100.0% |    +3 |  0.1% → 0.2% |   3 → 6 | `CompiledICLocker::CompiledICLocker`            | `<unknown>` |
| +150.0% |    +3 | <0.1% → 0.2% |   2 → 5 | `HierarchyVisitor<FindMethodsByErasedSig>::run` | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `JVM_LookupDefineClass`                         | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `Java_java_lang_ClassLoader_defineClass0`       | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `LinkResolver::resolve_interface_method`        | `<unknown>` |

##### Ours

|  Change | Delta |            % |   Samples | Function                    | Location                                                                                      |
| ------: | ----: | -----------: | --------: | --------------------------- | --------------------------------------------------------------------------------------------- |
|  +16.6% |   +61 | 9.1% → 14.6% | 367 → 428 | `vectorSum`                 | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|  +20.0% |   +45 |  5.6% → 9.2% | 225 → 270 | `accumulate`                | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|  +11.3% |   +45 | 9.9% → 15.1% | 399 → 444 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|  +14.8% |   +39 | 6.6% → 10.3% | 263 → 302 | `computeClusterAverages`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|  +14.8% |   +39 | 6.6% → 10.3% | 263 → 302 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|  +13.8% |   +36 | 6.5% → 10.1% | 260 → 296 | `average`                   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `apply`                     | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000e0011239e8` |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `apply`                     | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000e001126908`                          |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `lambda$toCsvRows$2`        | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`                            |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `rowToArray$1`              | `org.renaissance.jdk.concurrent.FjKmeans`                                                     |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `setUpBeforeAll$$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans`                                                     |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `toCsvRows`                 | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`                            |
| +150.0% |    +3 | <0.1% → 0.2% |     2 → 5 | `boxed`                     | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`                                        |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `opt`                       | `scopt.OptionParser`                                                                          |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `<init>`                    | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                    |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `<init>`                    | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                                        |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `<init>`                    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`                                     |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `applyVoid`                 | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000e0011abe68`                          |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `forkThreshold`             | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                    |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `loadExternalPlugins`       | `org.renaissance.harness.RenaissanceSuite$`                                                   |

##### JIT

| Change | Delta |            % | Samples | Function                 | Location    |
| -----: | ----: | -----------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → <0.1% |   0 → 1 | `I2C/C2I adapters(0xba)` | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % | Samples | Function                                                     | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------ | ----------- |
| +800.0% |    +8 | <0.1% → 0.3% |   1 → 9 | `XPhysicalMemoryBacking::map`                                | `<unknown>` |
| +350.0% |    +7 | <0.1% → 0.3% |   2 → 9 | `XPhysicalMemoryManager::map`                                | `<unknown>` |
|     new |    +5 |  0.0% → 0.2% |   0 → 5 | `XBarrierSetNMethod::nmethod_entry_barrier`                  | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `XPageAllocator::free_page`                                  | `<unknown>` |
|  +50.0% |    +2 |  0.1% → 0.2% |   4 → 6 | `XCompiledICProtectionBehaviour::lock`                       | `<unknown>` |
|  +33.3% |    +2 |  0.1% → 0.3% |   6 → 8 | `XRelocateClosure<XRelocateSmallAllocator>::do_object`       | `<unknown>` |
|  +40.0% |    +2 |  0.1% → 0.2% |   5 → 7 | `XRelocateClosure<XRelocateSmallAllocator>::relocate_object` | `<unknown>` |
|  +12.5% |    +1 |  0.2% → 0.3% |   8 → 9 | `XCollectedHeap::mem_allocate`                               | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `XLiveMap::reset_segment`                                    | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `XMarkThreadLocalStacks::pop_slow`                           | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `XPhysicalMemory::split`                                     | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `XProcessWeakRootsTask::work`                                | `<unknown>` |
|     new |    +1 | 0.0% → <0.1% |   0 → 1 | `XWeakRootsIterator::apply`                                  | `<unknown>` |

##### Standard library

|  Change | Delta |            % |   Samples | Function           | Location                                             |
| ------: | ----: | -----------: | --------: | ------------------ | ---------------------------------------------------- |
|  +11.5% |   +45 | 9.7% → 14.8% | 390 → 435 | `awaitWork`        | `java.util.concurrent.ForkJoinPool`                  |
|  +59.4% |   +19 |  0.8% → 1.7% |   32 → 51 | `parkUntil`        | `java.util.concurrent.locks.LockSupport`             |
|     new |    +6 |  0.0% → 0.2% |     0 → 6 | `forEachRemaining` | `java.util.Spliterators$ArraySpliterator`            |
| +500.0% |    +5 | <0.1% → 0.2% |     1 → 6 | `accept`           | `java.util.stream.ReferencePipeline$3$1`             |
|  +33.3% |    +5 |  0.4% → 0.7% |   15 → 20 | `signalWork`       | `java.util.concurrent.ForkJoinPool`                  |
|     new |    +3 |  0.0% → 0.1% |     0 → 3 | `<init>`           | `java.util.stream.AbstractPipeline`                  |
|     new |    +3 |  0.0% → 0.1% |     0 → 3 | `defineClass`      | `java.lang.System$2`                                 |
|     new |    +3 |  0.0% → 0.1% |     0 → 3 | `defineClass`      | `java.lang.invoke.MethodHandles$Lookup$ClassDefiner` |
|     new |    +3 |  0.0% → 0.1% |     0 → 3 | `defineClass0`     | `java.lang.ClassLoader`                              |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `<init>`           | `java.util.stream.IntPipeline$1`                     |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `<init>`           | `java.util.stream.ReferencePipeline`                 |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `<init>`           | `java.util.stream.ReferencePipeline$StatelessOp`     |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `add`              | `java.util.ArrayDeque`                               |
| +100.0% |    +2 | <0.1% → 0.1% |     2 → 4 | `altMetafactory`   | `java.lang.invoke.LambdaMetafactory`                 |
| +100.0% |    +2 | <0.1% → 0.1% |     2 → 4 | `delegate`         | `java.lang.invoke.DelegatingMethodHandle$Holder`     |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `interrupted`      | `java.lang.Thread`                                   |
| +100.0% |    +2 | <0.1% → 0.1% |     2 → 4 | `invokeExact_MT`   | `java.lang.invoke.LambdaForm$MH.0x000000e001098000`  |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `mapToObj`         | `java.util.stream.IntPipeline`                       |
|     new |    +2 |  0.0% → 0.1% |     0 → 2 | `newLength`        | `jdk.internal.util.ArraysSupport`                    |
|     new |    +1 | 0.0% → <0.1% |     0 → 1 | `<clinit>`         | `java.lang.invoke.BoundMethodHandle`                 |

##### Compiler

|  Change | Delta |            % | Samples | Function                                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------- | ----------- |
| +133.3% |    +4 |  0.1% → 0.2% |   3 → 7 | `PhaseCFG::do_global_code_motion`                     | `<unknown>` |
| +400.0% |    +4 | <0.1% → 0.2% |   1 → 5 | `PhaseChaitin::build_ifg_physical`                    | `<unknown>` |
| +200.0% |    +4 | <0.1% → 0.2% |   2 → 6 | `PhaseIdealLoop::split_if_with_blocks`                | `<unknown>` |
| +100.0% |    +3 |  0.1% → 0.2% |   3 → 6 | `PhaseCFG::global_code_motion`                        | `<unknown>` |
|     new |    +3 |  0.0% → 0.1% |   0 → 3 | `PhaseCFG::schedule_late`                             | `<unknown>` |
|  +33.3% |    +3 |  0.2% → 0.4% |  9 → 12 | `PhaseIdealLoop::PhaseIdealLoop`                      | `<unknown>` |
|  +33.3% |    +3 |  0.2% → 0.4% |  9 → 12 | `PhaseIdealLoop::build_and_optimize`                  | `<unknown>` |
| +300.0% |    +3 | <0.1% → 0.1% |   1 → 4 | `Type::hashcons`                                      | `<unknown>` |
| +100.0% |    +3 |  0.1% → 0.2% |   3 → 6 | `ciMethod::ciMethod`                                  | `<unknown>` |
| +100.0% |    +3 |  0.1% → 0.2% |   3 → 6 | `ciObjectFactory::create_new_metadata`                | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `BlockListBuilder::set_leaders`                       | `<unknown>` |
| +100.0% |    +2 | <0.1% → 0.1% |   2 → 4 | `Compile::optimize_loops`                             | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `GraphKit::record_profiled_arguments_for_speculation` | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `IndexSet::IndexSet`                                  | `<unknown>` |
|  +18.2% |    +2 |  0.3% → 0.4% | 11 → 13 | `PhaseIdealLoop::optimize`                            | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `PhaseIdealLoop::split_if_with_blocks_post`           | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `TypeFunc::make`                                      | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `ciEnv::get_klass_by_name_impl`                       | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `ciMethod::bci_block_start`                           | `<unknown>` |
|     new |    +2 |  0.0% → 0.1% |   0 → 2 | `ciSignature::ciSignature`                            | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |       Samples | Function           | Location                                                               |
| -----: | ----: | ------------: | ------------: | ------------------ | ---------------------------------------------------------------------- |
| -30.5% |  -958 | 78.2% → 74.2% | 3,139 → 2,181 | `doExec`           | `java.util.concurrent.ForkJoinTask`                                    |
| -30.5% |  -958 | 78.2% → 74.2% | 3,139 → 2,181 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
| -30.4% |  -955 | 78.4% → 74.5% | 3,146 → 2,191 | `scan`             | `java.util.concurrent.ForkJoinPool`                                    |
| -30.3% |  -945 | 77.7% → 73.9% | 3,117 → 2,172 | `compute`          | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| -30.3% |  -945 | 77.7% → 73.9% | 3,117 → 2,172 | `exec`             | `java.util.concurrent.RecursiveTask`                                   |
| -25.7% |  -909 | 88.2% → 89.5% | 3,539 → 2,630 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`                            |
| -25.7% |  -909 | 88.2% → 89.5% | 3,539 → 2,630 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                                    |
| -29.5% |  -823 | 69.5% → 66.9% | 2,790 → 1,967 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                                    |
| -29.5% |  -823 | 69.5% → 66.9% | 2,790 → 1,967 | `join`             | `java.util.concurrent.ForkJoinTask`                                    |
| -30.0% |  -785 | 65.3% → 62.4% | 2,619 → 1,834 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`                          |
| -49.9% |  -614 | 30.7% → 21.0% |   1,230 → 616 | `combineResults`   | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -49.9% |  -614 | 30.7% → 21.0% |   1,231 → 617 | `merge`            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -50.1% |  -608 | 30.3% → 20.6% |   1,214 → 606 | `merge`            | `java.util.HashMap`                                                    |
| -49.9% |  -607 | 30.3% → 20.7% |   1,217 → 610 | `forEach`          | `java.util.HashMap`                                                    |
| -50.0% |  -607 | 30.3% → 20.6% |   1,214 → 607 | `lambda$merge$7`   | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -49.9% |  -606 | 30.3% → 20.7% |   1,214 → 608 | `accept`           | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |
| -51.5% |  -585 | 28.3% → 18.7% |   1,135 → 550 | `copyOf`           | `java.util.Arrays`                                                     |
| -46.4% |  -444 | 23.8% → 17.4% |     956 → 512 | `apply`            | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`                    |
| -46.7% |  -439 | 23.4% → 17.1% |     941 → 502 | `lambda$merge$6`   | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -30.3% |  -334 | 27.5% → 26.1% |   1,102 → 768 | `computeDirectly`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |

##### Native

| Change | Delta |             % |   Samples | Function                                      | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------------------- | ----------- |
| -56.2% |  -235 |  10.4% → 6.2% | 418 → 183 | `MemAllocator::allocate`                      | `<unknown>` |
| -55.9% |  -231 |  10.3% → 6.2% | 413 → 182 | `InstanceKlass::allocate_objArray`            | `<unknown>` |
| -54.9% |  -230 |  10.4% → 6.4% | 419 → 189 | `_new_array_Java`                             | `<unknown>` |
| -55.0% |  -229 |  10.4% → 6.4% | 416 → 187 | `OptoRuntime::new_array_C`                    | `<unknown>` |
| -43.0% |  -223 | 12.9% → 10.1% | 519 → 296 | `arrayof_oop_disjoint_arraycopy_uninit`       | `<unknown>` |
| -55.1% |  -217 |   9.8% → 6.0% | 394 → 177 | `forward_copy_longs`                          | `<unknown>` |
| -51.7% |  -122 |   5.9% → 3.9% | 236 → 114 | `__bzero`                                     | `<unknown>` |
| -31.2% |   -96 |   7.7% → 7.2% | 308 → 212 | `Thread::call_run`                            | `<unknown>` |
| -31.2% |   -96 |   7.7% → 7.2% | 308 → 212 | `thread_native_entry`                         | `<unknown>` |
| -30.5% |   -94 |   7.7% → 7.3% | 308 → 214 | `_pthread_start`                              | `<unknown>` |
| -30.5% |   -94 |   7.7% → 7.3% | 308 → 214 | `thread_start`                                | `<unknown>` |
| -71.6% |   -68 |   2.4% → 0.9% |   95 → 27 | `ObjArrayAllocator::initialize`               | `<unknown>` |
| -26.5% |   -39 |          3.7% | 147 → 108 | `JavaThread::thread_main_inner`               | `<unknown>` |
| -30.5% |   -39 |   3.2% → 3.0% |  128 → 89 | `WorkerThread::run`                           | `<unknown>` |
| -42.0% |   -29 |   1.7% → 1.4% |   69 → 40 | `PlatformMonitor::wait`                       | `<unknown>` |
|  -3.4% |   -27 | 19.7% → 25.9% | 789 → 762 | `__psynch_cvwait`                             | `<unknown>` |
| -51.3% |   -20 |   1.0% → 0.6% |   39 → 19 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |
| -60.0% |   -18 |   0.7% → 0.4% |   30 → 12 | `Monitor::wait_without_safepoint_check`       | `<unknown>` |
| -42.4% |   -14 |   0.8% → 0.6% |   33 → 19 | `Compiler::compile_method`                    | `<unknown>` |
| -27.5% |   -14 |          1.3% |   51 → 37 | `Unsafe_Unpark`                               | `<unknown>` |

##### Ours

| Change | Delta |             % |       Samples | Function                    | Location                                                               |
| -----: | ----: | ------------: | ------------: | --------------------------- | ---------------------------------------------------------------------- |
| -30.3% |  -945 | 77.7% → 73.9% | 3,117 → 2,172 | `compute`                   | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`                 |
| -49.9% |  -614 | 30.7% → 21.0% |   1,230 → 616 | `combineResults`            | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -49.9% |  -614 | 30.7% → 21.0% |   1,231 → 617 | `merge`                     | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -50.0% |  -607 | 30.3% → 20.6% |   1,214 → 607 | `lambda$merge$7`            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -49.9% |  -606 | 30.3% → 20.7% |   1,214 → 608 | `accept`                    | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |
| -46.4% |  -444 | 23.8% → 17.4% |     956 → 512 | `apply`                     | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`                    |
| -46.7% |  -439 | 23.4% → 17.1% |     941 → 502 | `lambda$merge$6`            | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -30.3% |  -334 | 27.5% → 26.1% |   1,102 → 768 | `computeDirectly`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -42.3% |  -198 |  11.7% → 9.2% |     468 → 270 | `collectClusters`           | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -30.3% |  -161 | 13.3% → 12.6% |     532 → 371 | `call`                      | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8` |
| -30.3% |  -161 | 13.3% → 12.6% |     532 → 371 | `lambda$run$0`              | `org.renaissance.jdk.concurrent.JavaKMeans`                            |
| -21.1% |  -137 | 16.2% → 17.4% |     649 → 512 | `findNearestCentroid`       | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -23.9% |   -95 |  9.9% → 10.3% |     398 → 303 | `distance`                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`             |
| -40.4% |   -38 |   2.3% → 1.9% |       94 → 56 | `launchHarnessClass`        | `org.renaissance.core.Launcher`                                        |
| -40.4% |   -38 |   2.3% → 1.9% |       94 → 56 | `main`                      | `org.renaissance.core.Launcher`                                        |
| -38.2% |   -34 |   2.2% → 1.9% |       89 → 55 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`                                        |
| -38.8% |   -31 |   2.0% → 1.7% |       80 → 49 | `main`                      | `org.renaissance.harness.RenaissanceSuite`                             |
| -36.1% |   -26 |   1.8% → 1.6% |       72 → 46 | `main`                      | `org.renaissance.harness.RenaissanceSuite$`                            |
| -31.4% |   -11 |   0.9% → 0.8% |       35 → 24 | `applyVoid`                 | `org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000e00111ebb8` |
| -31.4% |   -11 |   0.9% → 0.8% |       35 → 24 | `runBenchmarks$$anonfun$1`  | `org.renaissance.harness.RenaissanceSuite$`                            |

##### JIT

|  Change | Delta |            % |   Samples | Function      | Location    |
| ------: | ----: | -----------: | --------: | ------------- | ----------- |
|  -65.9% |  -300 | 11.3% → 5.3% | 455 → 155 | `zero_blocks` | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |     2 → 0 | `vtable stub` | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |     1 → 0 | `itable stub` | `<unknown>` |

##### Garbage collector

|  Change | Delta |            % |   Samples | Function                                                                                                     | Location    |
| ------: | ----: | -----------: | --------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
|  -55.6% |  -230 | 10.3% → 6.3% | 414 → 184 | `XCollectedHeap::array_allocate`                                                                             | `<unknown>` |
|  -27.0% |   -33 |         3.0% |  122 → 89 | `XTask::Task::work`                                                                                          | `<unknown>` |
|  -28.6% |   -30 |         2.6% |  105 → 75 | `XMark::work`                                                                                                | `<unknown>` |
|  -26.0% |   -26 |         2.5% |  100 → 74 | `XMark::work_without_timeout`                                                                                | `<unknown>` |
|  -56.8% |   -25 |  1.1% → 0.6% |   44 → 19 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                    | `<unknown>` |
|  -55.6% |   -20 |  0.9% → 0.5% |   36 → 16 | `XCollectedHeap::allocate_new_tlab`                                                                          | `<unknown>` |
|  -47.5% |   -19 |  1.0% → 0.7% |   40 → 21 | `XPageAllocator::alloc_page`                                                                                 | `<unknown>` |
|  -45.0% |   -18 |  1.0% → 0.7% |   40 → 22 | `XHeap::alloc_page`                                                                                          | `<unknown>` |
|  -75.0% |   -18 |  0.6% → 0.2% |    24 → 6 | `void XMark::mark_object<true, true, false, false>`                                                          | `<unknown>` |
|  -40.5% |   -17 |  1.0% → 0.9% |   42 → 25 | `XObjectAllocator::alloc_object_in_shared_page`                                                              | `<unknown>` |
|  -53.3% |   -16 |  0.7% → 0.5% |   30 → 14 | `XBarrier::relocate_or_mark`                                                                                 | `<unknown>` |
|  -50.0% |   -15 |  0.7% → 0.5% |   30 → 15 | `XBarrier::mark_barrier_on_oop_slow_path`                                                                    | `<unknown>` |
|  -41.7% |   -15 |  0.9% → 0.7% |   36 → 21 | `XMark::follow_small_array`                                                                                  | `<unknown>` |
|  -41.9% |   -13 |  0.8% → 0.6% |   31 → 18 | `XMark::follow_array_object`                                                                                 | `<unknown>` |
|  -57.9% |   -11 |  0.5% → 0.3% |    19 → 8 | `XObjArrayAllocator::initialize`                                                                             | `<unknown>` |
|  -91.7% |   -11 | 0.3% → <0.1% |    12 → 1 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
|   -6.0% |   -10 |  4.1% → 5.3% | 166 → 156 | `XBarrierSetRuntime::load_barrier_on_oop_array`                                                              | `<unknown>` |
|  -18.5% |   -10 |  1.3% → 1.5% |   54 → 44 | `XMark::mark_and_follow`                                                                                     | `<unknown>` |
| removed |    -9 |  0.2% → 0.0% |     9 → 0 | `XPageAllocator::alloc_page_create`                                                                          | `<unknown>` |
| removed |    -8 |  0.2% → 0.0% |     8 → 0 | `XUnmapper::try_enqueue`                                                                                     | `<unknown>` |

##### Standard library

| Change | Delta |             % |       Samples | Function           | Location                                            |
| -----: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------------- |
| -30.5% |  -958 | 78.2% → 74.2% | 3,139 → 2,181 | `doExec`           | `java.util.concurrent.ForkJoinTask`                 |
| -30.5% |  -958 | 78.2% → 74.2% | 3,139 → 2,181 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| -30.4% |  -955 | 78.4% → 74.5% | 3,146 → 2,191 | `scan`             | `java.util.concurrent.ForkJoinPool`                 |
| -30.3% |  -945 | 77.7% → 73.9% | 3,117 → 2,172 | `exec`             | `java.util.concurrent.RecursiveTask`                |
| -25.7% |  -909 | 88.2% → 89.5% | 3,539 → 2,630 | `run`              | `java.util.concurrent.ForkJoinWorkerThread`         |
| -25.7% |  -909 | 88.2% → 89.5% | 3,539 → 2,630 | `runWorker`        | `java.util.concurrent.ForkJoinPool`                 |
| -29.5% |  -823 | 69.5% → 66.9% | 2,790 → 1,967 | `awaitDone`        | `java.util.concurrent.ForkJoinTask`                 |
| -29.5% |  -823 | 69.5% → 66.9% | 2,790 → 1,967 | `join`             | `java.util.concurrent.ForkJoinTask`                 |
| -30.0% |  -785 | 65.3% → 62.4% | 2,619 → 1,834 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
| -50.1% |  -608 | 30.3% → 20.6% |   1,214 → 606 | `merge`            | `java.util.HashMap`                                 |
| -49.9% |  -607 | 30.3% → 20.7% |   1,217 → 610 | `forEach`          | `java.util.HashMap`                                 |
| -51.5% |  -585 | 28.3% → 18.7% |   1,135 → 550 | `copyOf`           | `java.util.Arrays`                                  |
| -51.2% |  -313 | 15.2% → 10.1% |     611 → 298 | `toArray`          | `java.util.ArrayList`                               |
| -51.6% |  -277 |  13.4% → 8.8% |     537 → 260 | `grow`             | `java.util.ArrayList`                               |
| -42.0% |  -269 | 15.9% → 12.6% |     640 → 371 | `addAll`           | `java.util.ArrayList`                               |
| -32.0% |  -211 | 16.4% → 15.3% |     660 → 449 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`                 |
| -56.2% |  -168 |   7.5% → 4.5% |     299 → 131 | `<init>`           | `java.util.ArrayList`                               |
| -58.2% |  -166 |   7.1% → 4.0% |     285 → 119 | `add`              | `java.util.ArrayList`                               |
| -30.3% |  -161 | 13.3% → 12.6% |     532 → 371 | `exec`             | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
| -18.8% |  -133 | 17.6% → 19.5% |     707 → 574 | `invoke`           | `java.util.concurrent.ForkJoinTask`                 |

##### Compiler

|  Change | Delta |            % |   Samples | Function                                    | Location    |
| ------: | ----: | -----------: | --------: | ------------------------------------------- | ----------- |
|  -25.7% |   -37 |         3.6% | 144 → 107 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
|  -25.0% |   -26 |  2.6% → 2.7% |  104 → 78 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
|  -42.4% |   -14 |  0.8% → 0.6% |   33 → 19 | `Compilation::Compilation`                  | `<unknown>` |
|  -42.4% |   -14 |  0.8% → 0.6% |   33 → 19 | `Compilation::compile_method`               | `<unknown>` |
|  -41.4% |   -12 |  0.7% → 0.6% |   29 → 17 | `Compilation::compile_java_method`          | `<unknown>` |
|  -14.1% |    -9 |  1.6% → 1.9% |   64 → 55 | `C2Compiler::compile_method`                | `<unknown>` |
|  -28.1% |    -9 |         0.8% |   32 → 23 | `Compile::Code_Gen`                         | `<unknown>` |
|  -14.1% |    -9 |  1.6% → 1.9% |   64 → 55 | `Compile::Compile`                          | `<unknown>` |
|  -21.6% |    -8 |  0.9% → 1.0% |   37 → 29 | `CompileQueue::get`                         | `<unknown>` |
|  -40.0% |    -6 |  0.4% → 0.3% |    15 → 9 | `Compilation::build_hir`                    | `<unknown>` |
|  -27.3% |    -6 |         0.5% |   22 → 16 | `Compile::Optimize`                         | `<unknown>` |
|  -46.2% |    -6 |  0.3% → 0.2% |    13 → 7 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
|  -50.0% |    -6 |  0.3% → 0.2% |    12 → 6 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
|  -50.0% |    -6 |  0.3% → 0.2% |    12 → 6 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|  -75.0% |    -6 |  0.2% → 0.1% |     8 → 2 | `PhaseIterGVN::optimize`                    | `<unknown>` |
|  -75.0% |    -6 |  0.2% → 0.1% |     8 → 2 | `PhaseIterGVN::transform_old`               | `<unknown>` |
| removed |    -5 |  0.1% → 0.0% |     5 → 0 | `CompileBroker::compile_method`             | `<unknown>` |
|  -83.3% |    -5 | 0.1% → <0.1% |     6 → 1 | `Matcher::Label_Root`                       | `<unknown>` |
|  -71.4% |    -5 |  0.2% → 0.1% |     7 → 2 | `Matcher::match`                            | `<unknown>` |
|  -83.3% |    -5 | 0.1% → <0.1% |     6 → 1 | `Matcher::match_tree`                       | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |              % |   Samples | Caller            | Location                                                  |
| ------: | ----: | -------------: | --------: | ----------------- | --------------------------------------------------------- |
|  +18.2% |   +66 | 98.6% → 100.0% | 362 → 428 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| removed |    -5 |    1.4% → 0.0% |     5 → 0 | `[unknown]`       | `<unknown>`                                               |

##### `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |      % |   Samples | Caller      | Location                                                  |
| -----: | ----: | -----: | --------: | ----------- | --------------------------------------------------------- |
| +20.0% |   +45 | 100.0% | 225 → 270 | `vectorSum` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |   Samples | Caller      | Location                            |
| -----: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| +11.5% |   +45 | 100.0% | 390 → 435 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % |   Samples | Caller            | Location                                                  |
| -----: | ----: | ------------: | --------: | ----------------- | --------------------------------------------------------- |
| +18.2% |   +66 | 90.7% → 96.4% | 362 → 428 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| +17.6% |   +64 | 91.2% → 96.4% | 364 → 428 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`    |
| -54.3% |   -19 |   8.8% → 3.6% |   35 → 16 | `[unknown]`       | `<unknown>`                                               |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                               |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------ |
| +14.8% |   +39 | 100.0% | 263 → 302 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                               |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------ |
| +14.8% |   +39 | 100.0% | 263 → 302 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |
| +14.8% |   +39 | 100.0% | 263 → 302 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | --------: | ------------------------ | ------------------------------------------------------ |
| +13.8% |   +36 | 100.0% | 260 → 296 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % | Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------- |
| +59.4% |   +19 | 100.0% | 32 → 51 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `PredictedCallGenerator::generate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +400.0% |    +8 |        100.0% |  2 → 10 | `Parse::do_call`                   | `<unknown>` |
| +200.0% |    +2 | 50.0% → 30.0% |   1 → 3 | `PredictedCallGenerator::generate` | `<unknown>` |

##### `XPhysicalMemoryBacking::map` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +800.0% |    +8 | 100.0% |   1 → 9 | `XPhysicalMemoryManager::map` | `<unknown>` |

##### `_kernelrpc_mach_vm_remap` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller          | Location    |
| ------: | ----: | -----: | ------: | --------------- | ----------- |
| +800.0% |    +8 | 100.0% |   1 → 9 | `mach_vm_remap` | `<unknown>` |

##### `mach_vm_remap` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +800.0% |    +8 | 100.0% |   1 → 9 | `XPhysicalMemoryBacking::map` | `<unknown>` |

##### `XPhysicalMemoryManager::map` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| +350.0% |    +7 | 100.0% |   2 → 9 | `XPageAllocator::alloc_page_finalize` | `<unknown>` |

##### `Parse::do_call` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                | Location    |
| ------: | ----: | -----: | ------: | --------------------- | ----------- |
| +120.0% |    +6 | 100.0% |  5 → 11 | `Parse::do_one_block` | `<unknown>` |

##### `apply` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000e0011239e8`)

| Change | Delta |             % | Samples | Caller   | Location                                 |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `accept` | `java.util.stream.ReferencePipeline$3$1` |

##### `apply` (`org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000e001126908`)

| Change | Delta |             % | Samples | Caller               | Location                                                           |
| -----: | ----: | ------------: | ------: | -------------------- | ------------------------------------------------------------------ |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `lambda$toCsvRows$2` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |

##### `forEachRemaining` (`java.util.Spliterators$ArraySpliterator`)

| Change | Delta |             % | Samples | Caller     | Location                            |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `copyInto` | `java.util.stream.AbstractPipeline` |

##### `lambda$toCsvRows$2` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |             % | Samples | Caller  | Location                                                                                      |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `apply` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000e0011239e8` |

##### `rowToArray$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |             % | Samples | Caller                      | Location                                  |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `setUpBeforeAll$$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `setUpBeforeAll$$anonfun$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |             % | Samples | Caller  | Location                                                             |
| -----: | ----: | ------------: | ------: | ------- | -------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `apply` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000e001126908` |

##### `Parse::Parse` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +71.4% |    +5 | 100.0% |  7 → 12 | `ParseGenerator::generate` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

| Change | Delta |      % | Samples | Caller         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| +83.3% |    +5 | 100.0% |  6 → 11 | `Parse::Parse` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location    |
| -----: | ----: | -----: | ------: | ---------------------- | ----------- |
| +83.3% |    +5 | 100.0% |  6 → 11 | `Parse::do_all_blocks` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +400.0% |    +8 | 28.6% → 83.3% |  2 → 10 | `PredictedCallGenerator::generate` | `<unknown>` |
| +600.0% |    +6 | 14.3% → 58.3% |   1 → 7 | `Parse::do_call`                   | `<unknown>` |
|  +71.4% |    +5 |        100.0% |  7 → 12 | `Compile::Compile`                 | `<unknown>` |

##### `SharedRuntime::resolve_opt_virtual_call_C` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `resolve_opt_virtual_call` | `<unknown>` |

##### `resolve_opt_virtual_call` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller            | Location                                                   |
| ------: | ----: | -----------: | ------: | ----------------- | ---------------------------------------------------------- |
|     new |    +3 | 0.0% → 37.5% |   0 → 3 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `<init>`          | `java.io.ByteArrayOutputStream`                            |
|     new |    +2 | 0.0% → 25.0% |   0 → 2 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `awaitDone`       | `java.util.concurrent.ForkJoinTask`                        |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `interrupted`     | `java.lang.Thread`                                         |

##### `GenericWaitBarrier::Cell::wait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `GenericWaitBarrier::wait` | `<unknown>` |

##### `GenericWaitBarrier::wait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `SafepointSynchronize::block` | `<unknown>` |

##### `SafepointMechanism::process` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------- | ----------- |
| +100.0% |    +3 | 33.3% → 46.2% |   3 → 6 | `ThreadSafepointState::handle_polling_page_exception`                         | `<unknown>` |
| removed |    -2 |  22.2% → 0.0% |   2 → 0 | `XObjArrayAllocator::initialize`                                              | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `JavaThread::check_special_condition_for_native_trans`                        | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `OptoRuntime::new_instance_C`                                                 | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `ThreadBlockInVMPreprocess<InFlightMutexRelease>::~ThreadBlockInVMPreprocess` | `<unknown>` |

##### `SafepointSynchronize::block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `SafepointMechanism::process` | `<unknown>` |

##### `BarrierSetNMethod::nmethod_stub_entry_barrier` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                | Location                                                   |
| -----: | ----: | -----------: | ------: | --------------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `<init>`              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `computeIfAbsent`     | `java.util.HashMap`                                        |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `CompiledICLocker::CompiledICLocker` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                          | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------- | ----------- |
| +100.0% |    +2 |        66.7% |   2 → 4 | `SharedRuntime::find_callee_info_helper`        | `<unknown>` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `SharedRuntime::handle_ic_miss_helper_internal` | `<unknown>` |

##### `HierarchyVisitor<FindMethodsByErasedSig>::run` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                     | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `DefaultMethods::generate_default_methods` | `<unknown>` |

##### `JVM_LookupDefineClass` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                    | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `Java_java_lang_ClassLoader_defineClass0` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass0` (`<unknown>`)

| Change | Delta |             % | Samples | Caller         | Location                |
| -----: | ----: | ------------: | ------: | -------------- | ----------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `defineClass0` | `java.lang.ClassLoader` |

##### `LinkResolver::resolve_interface_method` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                    | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `LinkResolver::linktime_resolve_interface_method_or_null` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `LinkResolver::resolve_interface_call`                    | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `LinkResolver::resolve_method_statically`                 | `<unknown>` |

##### `toCsvRows` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |             % | Samples | Caller           | Location                                  |
| -----: | ----: | ------------: | ------: | ---------------- | ----------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `setUpBeforeAll` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `boxed` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |      % | Samples | Caller                   | Location                                               |
| ------: | ----: | -----: | ------: | ------------------------ | ------------------------------------------------------ |
| +150.0% |    +3 | 100.0% |   2 → 5 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `opt` (`scopt.OptionParser`)

| Change | Delta |             % | Samples | Caller   | Location                                       |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<init>` | `org.renaissance.harness.ConfigParser$$anon$1` |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `opt`    | `scopt.OptionParser`                           |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Caller          | Location                                                   |
| -----: | ----: | ------------: | ------: | --------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `createSubtask` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |             % | Samples | Caller   | Location                                                   |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Caller    | Location                                                  |
| -----: | ----: | ------------: | ------: | --------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>`  | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`    |

##### `applyVoid` (`org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000e0011abe68`)

| Change | Delta |             % | Samples | Caller  | Location                             |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `apply` | `scala.runtime.function.JProcedure1` |

##### `forkThreshold` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Caller    | Location                                               |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `loadExternalPlugins` (`org.renaissance.harness.RenaissanceSuite$`)

| Change | Delta |             % | Samples | Caller | Location                                    |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `main` | `org.renaissance.harness.RenaissanceSuite$` |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller     | Location                                 |
| -----: | ----: | ------------: | ------: | ---------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `hashCode` | `jdk.internal.jimage.ImageStringsReader` |

##### `XBarrierSetNMethod::nmethod_entry_barrier` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                          | Location         |
| -----: | ----: | -----------: | ------: | ----------------------------------------------- | ---------------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>`      |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `frame::oops_code_blob_do`                      | `<unknown>`      |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `ordinal`                                       | `java.lang.Enum` |

##### `XPageAllocator::free_page` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `XObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `XCompiledICProtectionBehaviour::lock` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                               | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------ | ----------- |
| +100.0% |    +3 | 75.0% → 100.0% |   3 → 6 | `CompiledICLocker::CompiledICLocker` | `<unknown>` |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `SharedRuntime::reresolve_call_site` | `<unknown>` |

##### `XRelocateClosure<XRelocateSmallAllocator>::do_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
| +40.0% |    +2 | 83.3% → 87.5% |   5 → 7 | `XLiveMap::iterate_segment` | `<unknown>` |

##### `XRelocateClosure<XRelocateSmallAllocator>::relocate_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                 | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ | ----------- |
| +50.0% |    +2 | 80.0% → 85.7% |   4 → 6 | `XRelocateClosure<XRelocateSmallAllocator>::do_object` | `<unknown>` |

##### `XCollectedHeap::mem_allocate` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| +12.5% |    +1 | 100.0% |   8 → 9 | `MemAllocator::allocate` | `<unknown>` |

##### `XLiveMap::reset_segment` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `XMark::mark_and_follow` | `<unknown>` |

##### `XMarkThreadLocalStacks::pop_slow` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `XMark::work_without_timeout` | `<unknown>` |

##### `XPhysicalMemory::split` (`<unknown>`)

| Change | Delta |             % | Samples | Caller         | Location    |
| -----: | ----: | ------------: | ------: | -------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `XPage::split` | `<unknown>` |

##### `XProcessWeakRootsTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Caller              | Location    |
| -----: | ----: | ------------: | ------: | ------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `XTask::Task::work` | `<unknown>` |

##### `XWeakRootsIterator::apply` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `XProcessWeakRootsTask::work` | `<unknown>` |

##### `accept` (`java.util.stream.ReferencePipeline$3$1`)

|  Change | Delta |             % | Samples | Caller             | Location                                   |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------ |
|     new |    +6 | 0.0% → 100.0% |   0 → 6 | `forEachRemaining` | `java.util.Spliterators$ArraySpliterator`  |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `forEachRemaining` | `java.util.ArrayList$ArrayListSpliterator` |

##### `signalWork` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % | Samples | Caller | Location                                      |
| ------: | ----: | ------------: | ------: | ------ | --------------------------------------------- |
| +150.0% |    +6 | 26.7% → 50.0% |  4 → 10 | `scan` | `java.util.concurrent.ForkJoinPool`           |
|   -9.1% |    -1 | 73.3% → 50.0% | 11 → 10 | `push` | `java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `<init>` (`java.util.stream.AbstractPipeline`)

| Change | Delta |            % | Samples | Caller   | Location                             |
| -----: | ----: | -----------: | ------: | -------- | ------------------------------------ |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `<init>` | `java.util.stream.ReferencePipeline` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `<init>` | `java.util.stream.IntPipeline`       |

##### `defineClass` (`java.lang.System$2`)

| Change | Delta |             % | Samples | Caller        | Location                                             |
| -----: | ----: | ------------: | ------: | ------------- | ---------------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `defineClass` | `java.lang.invoke.MethodHandles$Lookup$ClassDefiner` |

##### `defineClass` (`java.lang.invoke.MethodHandles$Lookup$ClassDefiner`)

| Change | Delta |            % | Samples | Caller               | Location                                       |
| -----: | ----: | -----------: | ------: | -------------------- | ---------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `generateInnerClass` | `java.lang.invoke.InnerClassLambdaMetafactory` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `loadMethod`         | `java.lang.invoke.InvokerBytecodeGenerator`    |

##### `defineClass0` (`java.lang.ClassLoader`)

| Change | Delta |             % | Samples | Caller        | Location             |
| -----: | ----: | ------------: | ------: | ------------- | -------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `defineClass` | `java.lang.System$2` |

##### `<init>` (`java.util.stream.IntPipeline$1`)

| Change | Delta |             % | Samples | Caller     | Location                       |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `mapToObj` | `java.util.stream.IntPipeline` |

##### `<init>` (`java.util.stream.ReferencePipeline`)

| Change | Delta |             % | Samples | Caller   | Location                                         |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<init>` | `java.util.stream.ReferencePipeline$StatelessOp` |

##### `<init>` (`java.util.stream.ReferencePipeline$StatelessOp`)

| Change | Delta |             % | Samples | Caller   | Location                         |
| -----: | ----: | ------------: | ------: | -------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<init>` | `java.util.stream.IntPipeline$1` |

##### `add` (`java.util.ArrayDeque`)

| Change | Delta |             % | Samples | Caller            | Location                                  |
| -----: | ----: | ------------: | ------: | ----------------- | ----------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `releaseInflater` | `java.util.zip.ZipFile$CleanableResource` |

##### `altMetafactory` (`java.lang.invoke.LambdaMetafactory`)

|  Change | Delta |      % | Samples | Caller         | Location                                     |
| ------: | ----: | -----: | ------: | -------------- | -------------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `invokeStatic` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `delegate` (`java.lang.invoke.DelegatingMethodHandle$Holder`)

|  Change | Delta |      % | Samples | Caller           | Location                                            |
| ------: | ----: | -----: | ------: | ---------------- | --------------------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `invokeExact_MT` | `java.lang.invoke.LambdaForm$MH.0x000000e001098000` |

##### `interrupted` (`java.lang.Thread`)

| Change | Delta |            % | Samples | Caller      | Location                            |
| -----: | ----: | -----------: | ------: | ----------- | ----------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `invokeExact_MT` (`java.lang.invoke.LambdaForm$MH.0x000000e001098000`)

|  Change | Delta |      % | Samples | Caller   | Location                                  |
| ------: | ----: | -----: | ------: | -------- | ----------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `invoke` | `java.lang.invoke.BootstrapMethodInvoker` |

##### `mapToObj` (`java.util.stream.IntPipeline`)

| Change | Delta |             % | Samples | Caller                  | Location                                    |
| -----: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `lambda$generateData$5` | `org.renaissance.jdk.concurrent.JavaKMeans` |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `mapToObj`              | `java.util.stream.IntPipeline`              |

##### `newLength` (`jdk.internal.util.ArraysSupport`)

| Change | Delta |             % | Samples | Caller | Location              |
| -----: | ----: | ------------: | ------: | ------ | --------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `grow` | `java.util.ArrayList` |

##### `<clinit>` (`java.lang.invoke.BoundMethodHandle`)

| Change | Delta |             % | Samples | Caller                    | Location                   |
| -----: | ----: | ------------: | ------: | ------------------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ensureClassInitialized0` | `jdk.internal.misc.Unsafe` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller              | Location    |
| ------: | ----: | -----: | ------: | ------------------- | ----------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseCFG::global_code_motion` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `PhaseCFG::do_global_code_motion` | `<unknown>` |

##### `PhaseCFG::schedule_late` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +33.3% |    +3 | 100.0% |  9 → 12 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +33.3% |    +3 | 100.0% |  9 → 12 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `Type::hashcons` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|     new |    +2 |  0.0% → 50.0% |   0 → 2 | `TypeFunc::make`                  | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `AddPNode::Identity`              | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `OptoRuntime::uncommon_trap_Type` | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `TypeInstPtr::add_offset`         | `<unknown>` |

##### `ciMethod::ciMethod` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                 | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------- | ----------- |
| +200.0% |    +4 | 66.7% → 100.0% |   2 → 6 | `ciObjectFactory::create_new_metadata` | `<unknown>` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `ciObjectFactory::get_metadata`        | `<unknown>` |

##### `ciObjectFactory::create_new_metadata` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                          | Location    |
| ------: | ----: | -----: | ------: | ------------------------------- | ----------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `ciObjectFactory::get_metadata` | `<unknown>` |

##### `BlockListBuilder::set_leaders` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller              | Location    |
| ------: | ----: | -----: | ------: | ------------------- | ----------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `Compile::Optimize` | `<unknown>` |

##### `GraphKit::record_profiled_arguments_for_speculation` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Parse::do_call` | `<unknown>` |

##### `IndexSet::IndexSet` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| +100.0% |    +2 | 18.2% → 30.8% |   2 → 4 | `Compile::optimize_loops` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks_post` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |

##### `TypeFunc::make` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `GraphKit::record_profiled_arguments_for_speculation` | `<unknown>` |

##### `ciEnv::get_klass_by_name_impl` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ciSignature::ciSignature` | `<unknown>` |

##### `ciMethod::bci_block_start` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `BlockListBuilder::set_leaders` | `<unknown>` |

##### `ciSignature::ciSignature` (`<unknown>`)

| Change | Delta |             % | Samples | Caller               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ciMethod::ciMethod` | `<unknown>` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |       Samples | Caller             | Location                                      |
| -----: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------- |
| -30.5% |  -958 |        100.0% | 3,139 → 2,181 | `topLevelExec`     | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| -30.0% |  -785 | 83.4% → 84.1% | 2,619 → 1,834 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| -32.3% |  -210 | 20.7% → 20.2% |     650 → 440 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
| -18.7% |  -132 | 22.5% → 26.3% |     706 → 574 | `invoke`           | `java.util.concurrent.ForkJoinTask`           |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
| -30.5% |  -958 | 100.0% | 3,139 → 2,181 | `scan` | `java.util.concurrent.ForkJoinPool` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |       Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
| -30.4% |  -955 | 100.0% | 3,146 → 2,191 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |      % |       Samples | Caller | Location                             |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------ |
| -30.3% |  -945 | 100.0% | 3,117 → 2,172 | `exec` | `java.util.concurrent.RecursiveTask` |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |      % |       Samples | Caller   | Location                            |
| -----: | ----: | -----: | ------------: | -------- | ----------------------------------- |
| -30.3% |  -945 | 100.0% | 3,117 → 2,172 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |       Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------------- |
| -25.7% |  -909 | 100.0% | 3,539 → 2,630 | `run`  | `java.util.concurrent.ForkJoinWorkerThread` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ------ | ----------------------------------- |
| -29.5% |  -823 | 100.0% | 2,790 → 1,967 | `join` | `java.util.concurrent.ForkJoinTask` |

##### `join` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |      % |       Samples | Caller    | Location                                               |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------ |
| -29.5% |  -823 | 100.0% | 2,790 → 1,967 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
| -30.0% |  -785 | 100.0% | 2,619 → 1,834 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |     Samples | Caller           | Location                                                   |
| -----: | ----: | -------------: | ----------: | ---------------- | ---------------------------------------------------------- |
| -49.9% |  -614 |         100.0% | 1,230 → 616 | `compute`        | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
| -49.9% |  -613 | 99.9% → 100.0% | 1,229 → 616 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |     % |     Samples | Caller           | Location                                                   |
| -----: | ----: | ----: | ----------: | ---------------- | ---------------------------------------------------------- |
| -49.9% |  -613 | 99.8% | 1,229 → 616 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -50.0% |    -1 |  0.2% |       2 → 1 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `merge` (`java.util.HashMap`)

| Change | Delta |      % |     Samples | Caller           | Location                                    |
| -----: | ----: | -----: | ----------: | ---------------- | ------------------------------------------- |
| -50.1% |  -608 | 100.0% | 1,214 → 606 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |      % |     Samples | Caller  | Location                                    |
| -----: | ----: | -----: | ----------: | ------- | ------------------------------------------- |
| -49.9% |  -607 | 100.0% | 1,217 → 610 | `merge` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |     Samples | Caller   | Location                                                               |
| -----: | ----: | -----: | ----------: | -------- | ---------------------------------------------------------------------- |
| -50.0% |  -607 | 100.0% | 1,214 → 607 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`)

| Change | Delta |      % |     Samples | Caller    | Location            |
| -----: | ----: | -----: | ----------: | --------- | ------------------- |
| -49.9% |  -606 | 100.0% | 1,214 → 608 | `forEach` | `java.util.HashMap` |

##### `copyOf` (`java.util.Arrays`)

|  Change | Delta |             % |   Samples | Caller    | Location              |
| ------: | ----: | ------------: | --------: | --------- | --------------------- |
|  -51.1% |  -310 | 53.5% → 54.0% | 607 → 297 | `toArray` | `java.util.ArrayList` |
|  -52.1% |  -275 | 46.5% → 46.0% | 528 → 253 | `grow`    | `java.util.ArrayList` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `copyOf`  | `java.util.Arrays`    |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

| Change | Delta |             % |   Samples | Caller   | Location                           |
| -----: | ----: | ------------: | --------: | -------- | ---------------------------------- |
| -46.7% |  -439 | 98.4% → 98.0% | 941 → 502 | `merge`  | `java.util.HashMap`                |
| -33.3% |    -5 |   1.6% → 2.0% |   15 → 10 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller  | Location                                            |
| -----: | ----: | -----: | --------: | ------- | --------------------------------------------------- |
| -46.7% |  -439 | 100.0% | 941 → 502 | `apply` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |     Samples | Caller            | Location                                                   |
| -----: | ----: | -------------: | ----------: | ----------------- | ---------------------------------------------------------- |
| -30.5% |  -336 | 100.0% → 99.7% | 1,102 → 766 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -30.4% |  -335 | 100.0% → 99.9% | 1,102 → 767 | `compute`         | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`     |
|    new |    +1 |    0.0% → 0.1% |       0 → 1 | `[unknown]`       | `<unknown>`                                                |

##### `MemAllocator::allocate` (`<unknown>`)

|  Change | Delta |              % |   Samples | Caller                             | Location    |
| ------: | ----: | -------------: | --------: | ---------------------------------- | ----------- |
|  -55.8% |  -231 | 99.0% → 100.0% | 414 → 183 | `XCollectedHeap::array_allocate`   | `<unknown>` |
| removed |    -3 |    0.7% → 0.0% |     3 → 0 | `InstanceKlass::allocate_instance` | `<unknown>` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `InstanceKlass::allocate_objArray` | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                     | Location    |
| -----: | ----: | -----: | --------: | -------------------------- | ----------- |
| -55.9% |  -231 | 100.0% | 413 → 182 | `OptoRuntime::new_array_C` | `<unknown>` |

##### `_new_array_Java` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller   | Location              |
| -----: | ----: | ------------: | --------: | -------- | --------------------- |
| -55.6% |  -232 | 99.5% → 97.9% | 417 → 185 | `copyOf` | `java.util.Arrays`    |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `grow`   | `java.util.ArrayList` |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `resize` | `java.util.HashMap`   |

##### `OptoRuntime::new_array_C` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller            | Location    |
| -----: | ----: | -----: | --------: | ----------------- | ----------- |
| -55.0% |  -229 | 100.0% | 416 → 187 | `_new_array_Java` | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

|  Change | Delta |              % |   Samples | Caller   | Location              |
| ------: | ----: | -------------: | --------: | -------- | --------------------- |
|  -42.9% |  -222 | 99.8% → 100.0% | 518 → 296 | `copyOf` | `java.util.Arrays`    |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `<init>` | `java.util.ArrayList` |

##### `forward_copy_longs` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------------- | ----------- |
| -57.3% |  -217 | 96.2% → 91.5% | 379 → 162 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |

##### `__bzero` (`<unknown>`)

| Change | Delta |              % |   Samples | Caller                                  | Location    |
| -----: | ----: | -------------: | --------: | --------------------------------------- | ----------- |
| -52.1% |  -123 | 100.0% → 99.1% | 236 → 113 | `MemAllocator::allocate`                | `<unknown>` |
|    new |    +1 |    0.0% → 0.9% |     0 → 1 | `ComputeLinearScanOrder::compute_order` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
| -31.2% |   -96 | 100.0% | 308 → 212 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
| -31.2% |   -96 | 100.0% | 308 → 212 | `_pthread_start` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller         | Location    |
| -----: | ----: | -----: | --------: | -------------- | ----------- |
| -30.5% |   -94 | 100.0% | 308 → 214 | `thread_start` | `<unknown>` |

##### `ObjArrayAllocator::initialize` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                            | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------- | ----------- |
|  -71.0% |   -66 | 97.9% → 100.0% | 93 → 27 | `MemAllocator::allocate`          | `<unknown>` |
| removed |    -2 |    2.1% → 0.0% |   2 → 0 | `CollectedHeap::fill_with_object` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
| -26.5% |   -39 | 100.0% | 147 → 108 | `Thread::call_run` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller             | Location    |
| -----: | ----: | -----: | -------: | ------------------ | ----------- |
| -30.5% |   -39 | 100.0% | 128 → 89 | `Thread::call_run` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| -60.0% |   -18 | 43.5% → 30.0% | 30 → 12 | `Monitor::wait_without_safepoint_check` | `<unknown>` |
| -28.2% |   -11 | 56.5% → 70.0% | 39 → 28 | `Monitor::wait`                         | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |           % | Samples | Caller                      | Location    |
| -----: | ----: | ----------: | ------: | --------------------------- | ----------- |
| -41.8% |   -28 | 8.5% → 5.1% | 67 → 39 | `PlatformMonitor::wait`     | `<unknown>` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `PlatformEvent::park_nanos` | `<unknown>` |

##### `MemAllocator::mem_allocate_inside_tlab_slow` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -51.3% |   -20 | 100.0% | 39 → 19 | `MemAllocator::allocate` | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                   | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
| -60.0% |    -9 |         50.0% |  15 → 6 | `WatcherThread::sleep`                                   | `<unknown>` |
| -71.4% |    -5 | 23.3% → 16.7% |   7 → 2 | `XMetronome::wait_for_tick`                              | `<unknown>` |
| -66.7% |    -2 |  10.0% → 8.3% |   3 → 1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |
| -66.7% |    -2 |  10.0% → 8.3% |   3 → 1 | `VMThread::wait_until_executed`                          | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| -42.4% |   -14 | 100.0% | 33 → 19 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

| Change | Delta |      % | Samples | Caller   | Location                   |
| -----: | ----: | -----: | ------: | -------- | -------------------------- |
| -27.5% |   -14 | 100.0% | 51 → 37 | `unpark` | `jdk.internal.misc.Unsafe` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |      % |   Samples | Caller            | Location                                                   |
| -----: | ----: | -----: | --------: | ----------------- | ---------------------------------------------------------- |
| -42.3% |  -198 | 100.0% | 468 → 270 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`)

| Change | Delta |      % |   Samples | Caller | Location                                            |
| -----: | ----: | -----: | --------: | ------ | --------------------------------------------------- |
| -30.3% |  -161 | 100.0% | 532 → 371 | `exec` | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |      % |   Samples | Caller | Location                                                               |
| -----: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
| -30.3% |  -161 | 100.0% | 532 → 371 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8` |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |   Samples | Caller            | Location                                                   |
| -----: | ----: | ------------: | --------: | ----------------- | ---------------------------------------------------------- |
| -21.6% |  -137 | 97.5% → 96.9% | 633 → 496 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |              % |   Samples | Caller                | Location                                                   |
| ------: | ----: | -------------: | --------: | --------------------- | ---------------------------------------------------------- |
|  -22.9% |   -90 | 98.7% → 100.0% | 393 → 303 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -5 |    1.3% → 0.0% |     5 → 0 | `[unknown]`           | `<unknown>`                                                |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

| Change | Delta |      % | Samples | Caller | Location                        |
| -----: | ----: | -----: | ------: | ------ | ------------------------------- |
| -40.4% |   -38 | 100.0% | 94 → 56 | `main` | `org.renaissance.core.Launcher` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

| Change | Delta |      % | Samples | Caller               | Location                        |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------- |
| -38.2% |   -34 | 100.0% | 89 → 55 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

| Change | Delta |      % | Samples | Caller         | Location                                             |
| -----: | ----: | -----: | ------: | -------------- | ---------------------------------------------------- |
| -38.8% |   -31 | 100.0% | 80 → 49 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000e001004800` |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

| Change | Delta |      % | Samples | Caller | Location                                   |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------------ |
| -36.1% |   -26 | 100.0% | 72 → 46 | `main` | `org.renaissance.harness.RenaissanceSuite` |

##### `applyVoid` (`org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000e00111ebb8`)

| Change | Delta |      % | Samples | Caller  | Location                             |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------ |
| -31.4% |   -11 | 100.0% | 35 → 24 | `apply` | `scala.runtime.function.JProcedure1` |

##### `runBenchmarks$$anonfun$1` (`org.renaissance.harness.RenaissanceSuite$`)

| Change | Delta |      % | Samples | Caller      | Location                                                               |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------------------------------------- |
| -31.4% |   -11 | 100.0% | 35 → 24 | `applyVoid` | `org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000e00111ebb8` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % |  Samples | Caller                | Location                                                   |
| ------: | ----: | ------------: | -------: | --------------------- | ---------------------------------------------------------- |
|  -63.0% |  -167 | 58.2% → 63.2% | 265 → 98 | `merge`               | `java.util.HashMap`                                        |
|  -65.6% |   -99 | 33.2% → 33.5% | 151 → 52 | `copyOf`              | `java.util.Arrays`                                         |
|  -85.2% |   -23 |   5.9% → 2.6% |   27 → 4 | `findNearestCentroid` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  -88.9% |    -8 |   2.0% → 0.6% |    9 → 1 | `grow`                | `java.util.ArrayList`                                      |
| removed |    -3 |   0.7% → 0.0% |    3 → 0 | `resize`              | `java.util.HashMap`                                        |

##### `vtable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller    | Location                                               |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `itable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                           |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `accept` | `java.util.stream.IntPipeline$1$1` |

##### `XCollectedHeap::array_allocate` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                             | Location    |
| -----: | ----: | ------------: | --------: | ---------------------------------- | ----------- |
| -55.8% |  -230 | 99.5% → 98.9% | 412 → 182 | `InstanceKlass::allocate_objArray` | `<unknown>` |
| -50.0% |    -1 |          0.5% |     2 → 1 | `OptoRuntime::new_array_C`         | `<unknown>` |
|    new |    +1 |   0.0% → 0.5% |     0 → 1 | `_new_array_Java`                  | `<unknown>` |

##### `XTask::Task::work` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller              | Location    |
| -----: | ----: | -----: | -------: | ------------------- | ----------- |
| -27.0% |   -33 | 100.0% | 122 → 89 | `WorkerThread::run` | `<unknown>` |

##### `XMark::work` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller              | Location    |
| -----: | ----: | -----: | -------: | ------------------- | ----------- |
| -28.6% |   -30 | 100.0% | 105 → 75 | `XTask::Task::work` | `<unknown>` |

##### `XMark::work_without_timeout` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller        | Location    |
| -----: | ----: | -----: | -------: | ------------- | ----------- |
| -26.0% |   -26 | 100.0% | 100 → 74 | `XMark::work` | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location                                                   |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ---------------------------------------------------------- |
|  -66.7% |   -16 | 54.5% → 42.1% |  24 → 8 | `computeDirectly`                                  | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| removed |    -5 |  11.4% → 0.0% |   5 → 0 | `vectorSum`                                        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| removed |    -3 |   6.8% → 0.0% |   3 → 0 | `distance`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|     new |    +1 |   0.0% → 5.3% |   0 → 1 | `computeDirectly`                                  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed |    -1 |   2.3% → 0.0% |   1 → 0 | `load_barrier_on_oop_field_preloaded_runtime_stub` | `<unknown>`                                                |

##### `XCollectedHeap::allocate_new_tlab` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                        | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| -55.6% |   -20 | 100.0% | 36 → 16 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |

##### `XPageAllocator::alloc_page` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -47.5% |   -19 | 100.0% | 40 → 21 | `XHeap::alloc_page` | `<unknown>` |

##### `XHeap::alloc_page` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -45.0% |   -18 | 100.0% | 40 → 22 | `XObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `void XMark::mark_object<true, true, false, false>` (`<unknown>`)

| Change | Delta |     % | Samples | Caller                                    | Location    |
| -----: | ----: | ----: | ------: | ----------------------------------------- | ----------- |
| -75.0% |   -15 | 83.3% |  20 → 5 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |
| -75.0% |    -3 | 16.7% |   4 → 1 | `XMark::follow_small_array`               | `<unknown>` |

##### `XObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| -54.3% |   -19 | 83.3% → 64.0% | 35 → 16 | `XCollectedHeap::allocate_new_tlab` | `<unknown>` |
| +28.6% |    +2 | 16.7% → 36.0% |   7 → 9 | `XCollectedHeap::mem_allocate`      | `<unknown>` |

##### `XBarrier::relocate_or_mark` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                   | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -53.6% |   -15 | 93.3% → 92.9% | 28 → 13 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded`                                                                                                | `<unknown>` |
| removed |    -1 |   3.3% → 0.0% |   1 → 0 | `AccessInternal::PostRuntimeDispatch<XBarrierSet::AccessBarrier<286790ull, XBarrierSet>, (AccessInternal::BarrierType)3, 286790ull>::oop_access_barrier` | `<unknown>` |

##### `XBarrier::mark_barrier_on_oop_slow_path` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|  -59.3% |   -16 | 90.0% → 73.3% | 27 → 11 | `XMark::follow_small_array`   | `<unknown>` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `XMark::follow_object`        | `<unknown>` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `XMark::work_without_timeout` | `<unknown>` |
| removed |    -1 |   3.3% → 0.0% |   1 → 0 | `XMarkOopClosure::do_oop`     | `<unknown>` |

##### `XMark::follow_small_array` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| -44.8% |   -13 | 80.6% → 76.2% | 29 → 16 | `XMark::follow_array_object`  | `<unknown>` |
| -28.6% |    -2 | 19.4% → 23.8% |   7 → 5 | `XMark::work_without_timeout` | `<unknown>` |

##### `XMark::follow_array_object` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| -41.9% |   -13 | 100.0% | 31 → 18 | `XMark::work_without_timeout` | `<unknown>` |

##### `XObjArrayAllocator::initialize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -57.9% |   -11 | 100.0% |  19 → 8 | `MemAllocator::allocate` | `<unknown>` |

##### `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                   | Location    |
| ------: | ----: | -------------: | ------: | ------------------------ | ----------- |
|  -87.5% |    -7 | 66.7% → 100.0% |   8 → 1 | `XMark::follow_object`   | `<unknown>` |
| removed |    -4 |   33.3% → 0.0% |   4 → 0 | `XMark::mark_and_follow` | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_array` (`<unknown>`)

| Change | Delta |             % |   Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------------- | ----------- |
| -15.6% |    -5 | 19.3% → 17.3% |   32 → 27 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>` |
|  -3.7% |    -5 | 80.7% → 82.7% | 134 → 129 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>` |

##### `XMark::mark_and_follow` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| -12.2% |    -6 | 90.7% → 97.7% | 49 → 43 | `XMark::work_without_timeout` | `<unknown>` |
| -80.0% |    -4 |   9.3% → 2.3% |   5 → 1 | `XMark::work`                 | `<unknown>` |

##### `XPageAllocator::alloc_page_create` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `XPageAllocator::alloc_page_finalize` | `<unknown>` |

##### `XUnmapper::try_enqueue` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `XUnmapper::unmap_and_destroy_page` | `<unknown>` |

##### `toArray` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Caller   | Location              |
| -----: | ----: | ------------: | --------: | -------- | --------------------- |
| -56.1% |  -166 | 48.4% → 43.6% | 296 → 130 | `<init>` | `java.util.ArrayList` |
| -46.7% |  -147 | 51.6% → 56.4% | 315 → 168 | `addAll` | `java.util.ArrayList` |

##### `grow` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Caller   | Location              |
| -----: | ----: | ------------: | --------: | -------- | --------------------- |
| -60.9% |  -157 | 48.0% → 38.8% | 258 → 101 | `grow`   | `java.util.ArrayList` |
| -60.5% |  -156 | 48.0% → 39.2% | 258 → 102 | `add`    | `java.util.ArrayList` |
| -43.4% |  -121 | 52.0% → 60.8% | 279 → 158 | `addAll` | `java.util.ArrayList` |

##### `addAll` (`java.util.ArrayList`)

| Change | Delta |      % |   Samples | Caller           | Location                                    |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------- |
| -42.0% |  -269 | 100.0% | 640 → 371 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % |   Samples | Caller      | Location                            |
| -----: | ----: | -----: | --------: | ----------- | ----------------------------------- |
| -32.0% |  -211 | 100.0% | 660 → 449 | `awaitDone` | `java.util.concurrent.ForkJoinTask` |

##### `<init>` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Caller           | Location                                    |
| -----: | ----: | ------------: | --------: | ---------------- | ------------------------------------------- |
| -56.4% |  -168 | 99.7% → 99.2% | 298 → 130 | `lambda$merge$6` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `add` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Caller            | Location                                                   |
| -----: | ----: | ------------: | --------: | ----------------- | ---------------------------------------------------------- |
| -59.1% |  -166 | 98.6% → 96.6% | 281 → 115 | `add`             | `java.util.ArrayList`                                      |
| -58.2% |  -166 |        100.0% | 285 → 119 | `collectClusters` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

| Change | Delta |      % |   Samples | Caller   | Location                            |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------- |
| -30.3% |  -161 | 100.0% | 532 → 371 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |   Samples | Caller         | Location                                               |
| -----: | ----: | ------------: | --------: | -------------- | ------------------------------------------------------ |
| -30.3% |  -160 | 74.7% → 64.1% | 528 → 368 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans`            |
| +13.5% |   +35 | 36.6% → 51.2% | 259 → 294 | `average`      | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                          | Location    |
| -----: | ----: | -----: | --------: | ------------------------------- | ----------- |
| -25.7% |   -37 | 100.0% | 144 → 107 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                                | Location    |
| -----: | ----: | -----: | -------: | ------------------------------------- | ----------- |
| -25.0% |   -26 | 100.0% | 104 → 78 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -42.4% |   -14 | 100.0% | 33 → 19 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -42.4% |   -14 | 100.0% | 33 → 19 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| -41.4% |   -12 | 100.0% | 29 → 17 | `Compilation::compile_method` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| -14.1% |    -9 | 100.0% | 64 → 55 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -28.1% |    -9 | 100.0% | 32 → 23 | `Compile::Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| -14.1% |    -9 | 100.0% | 64 → 55 | `C2Compiler::compile_method` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| -21.6% |    -8 | 100.0% | 37 → 29 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -40.0% |    -6 | 100.0% |  15 → 9 | `Compilation::compile_java_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -27.3% |    -6 | 100.0% | 22 → 16 | `Compile::Compile` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -46.2% |    -6 | 100.0% |  13 → 7 | `IRScope::IRScope` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| -50.0% |    -6 |        100.0% |  12 → 6 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
| -33.3% |    -1 | 25.0% → 33.3% |   3 → 2 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -50.0% |    -6 | 100.0% |  12 → 6 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -5 |  62.5% → 0.0% |   5 → 0 | `Compile::Optimize`        | `<unknown>` |
|  -50.0% |    -1 | 25.0% → 50.0% |   2 → 1 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `PhaseIterGVN::optimize` | `<unknown>` |

##### `CompileBroker::compile_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `CompileBroker::compile_method`               | `<unknown>` |
| removed |    -4 |  80.0% → 0.0% |   4 → 0 | `CompilationPolicy::event`                    | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `CompilationPolicy::method_back_branch_event` | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                | Location    |
| ------: | ----: | -----------: | ------: | --------------------- | ----------- |
|  -83.3% |    -5 |       100.0% |   6 → 1 | `Matcher::match_tree` | `<unknown>` |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `Matcher::Label_Root` | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `Compile::Code_Gen` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

| Change | Delta |      % | Samples | Caller           | Location    |
| -----: | ----: | -----: | ------: | ---------------- | ----------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `Matcher::xform` | `<unknown>` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % |   Samples | Callee                                                    | Location                                                  |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------- | --------------------------------------------------------- |
|  +20.0% |   +45 | 61.3% → 63.1% | 225 → 270 | `accumulate`                                              | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| removed |    -5 |   1.4% → 0.0% |     5 → 0 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                               |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `DeoptimizationBlob`                                      | `<unknown>`                                               |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `InterpreterRuntime::frequency_counter_overflow`          | `<unknown>`                                               |
|   -3.4% |    -1 |   7.9% → 6.5% |   29 → 28 | `get`                                                     | `java.util.ArrayList`                                     |

##### `awaitWork` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |   Samples | Callee              | Location                                 |
| ------: | ----: | ------------: | --------: | ------------------- | ---------------------------------------- |
|   +7.3% |   +26 | 91.3% → 87.8% | 356 → 382 | `park`              | `java.util.concurrent.locks.LockSupport` |
|  +59.4% |   +19 |  8.2% → 11.7% |   32 → 51 | `parkUntil`         | `java.util.concurrent.locks.LockSupport` |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `interrupted`       | `java.lang.Thread`                       |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `setCurrentBlocker` | `java.util.concurrent.locks.LockSupport` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

|  Change | Delta |             % |   Samples | Callee                                                    | Location                                                  |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------- | --------------------------------------------------------- |
|  +18.2% |   +66 | 90.7% → 96.4% | 362 → 428 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  +18.2% |   +66 | 90.7% → 96.4% | 362 → 428 | `vectorSum`                                               | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|  -66.7% |   -16 |   6.0% → 1.8% |    24 → 8 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                               |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `XBarrier::load_barrier_on_oop_slow_path`                 | `<unknown>`                                               |

##### `computeClusterAverages` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % |   Samples | Callee    | Location                                               |
| ------: | ----: | ------------: | --------: | --------- | ------------------------------------------------------ |
|  +13.8% |   +36 | 98.9% → 98.0% | 260 → 296 | `average` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +150.0% |    +3 |   0.8% → 1.7% |     2 → 5 | `boxed`   | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |      % |   Samples | Callee                   | Location                                               |
| -----: | ----: | -----: | --------: | ------------------------ | ------------------------------------------------------ |
| +14.8% |   +39 | 100.0% | 263 → 302 | `computeClusterAverages` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
| +14.8% |   +39 | 100.0% | 263 → 302 | `computeDirectly`        | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |

##### `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

|  Change | Delta |             % |   Samples | Callee      | Location                                                  |
| ------: | ----: | ------------: | --------: | ----------- | --------------------------------------------------------- |
|  +13.5% |   +35 | 99.6% → 99.3% | 259 → 294 | `invoke`    | `java.util.concurrent.ForkJoinTask`                       |
|     new |    +1 |   0.0% → 0.3% |     0 → 1 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
| removed |    -1 |   0.4% → 0.0% |     1 → 0 | `div`       | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`    |
|     new |    +1 |   0.0% → 0.3% |     0 → 1 | `loadClass` | `java.lang.ClassLoader`                                   |

##### `parkUntil` (`java.util.concurrent.locks.LockSupport`)

| Change | Delta |      % | Samples | Callee | Location                   |
| -----: | ----: | -----: | ------: | ------ | -------------------------- |
| +59.4% |   +19 | 100.0% | 32 → 51 | `park` | `jdk.internal.misc.Unsafe` |

##### `PredictedCallGenerator::generate` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| +400.0% |    +8 |        100.0% |  2 → 10 | `ParseGenerator::generate`         | `<unknown>` |
| +200.0% |    +2 | 50.0% → 30.0% |   1 → 3 | `PredictedCallGenerator::generate` | `<unknown>` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `GraphKit::type_check_receiver`    | `<unknown>` |

##### `XPhysicalMemoryBacking::map` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee          | Location    |
| ------: | ----: | -----: | ------: | --------------- | ----------- |
| +800.0% |    +8 | 100.0% |   1 → 9 | `mach_vm_remap` | `<unknown>` |

##### `_kernelrpc_mach_vm_remap` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee           | Location    |
| ------: | ----: | -----: | ------: | ---------------- | ----------- |
| +800.0% |    +8 | 100.0% |   1 → 9 | `mach_msg2_trap` | `<unknown>` |

##### `mach_vm_remap` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +800.0% |    +8 | 100.0% |   1 → 9 | `_kernelrpc_mach_vm_remap` | `<unknown>` |

##### `XPhysicalMemoryManager::map` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------- |
| +800.0% |    +8 | 50.0% → 100.0% |   1 → 9 | `XPhysicalMemoryBacking::map` | `<unknown>` |

##### `Parse::do_call` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- | ----------- |
| +400.0% |    +8 | 40.0% → 90.9% |  2 → 10 | `PredictedCallGenerator::generate`                    | `<unknown>` |
| +600.0% |    +6 | 20.0% → 63.6% |   1 → 7 | `ParseGenerator::generate`                            | `<unknown>` |
|     new |    +2 |  0.0% → 18.2% |   0 → 2 | `GraphKit::record_profiled_arguments_for_speculation` | `<unknown>` |
|  +50.0% |    +1 | 40.0% → 27.3% |   2 → 3 | `Compile::call_generator`                             | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `LibraryIntrinsic::generate`                          | `<unknown>` |

##### `apply` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000e0011239e8`)

| Change | Delta |             % | Samples | Callee               | Location                                                           |
| -----: | ----: | ------------: | ------: | -------------------- | ------------------------------------------------------------------ |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `lambda$toCsvRows$2` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter` |

##### `apply` (`org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000e001126908`)

| Change | Delta |             % | Samples | Callee                      | Location                                  |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `setUpBeforeAll$$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `forEachRemaining` (`java.util.Spliterators$ArraySpliterator`)

| Change | Delta |             % | Samples | Callee   | Location                                 |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `accept` | `java.util.stream.ReferencePipeline$3$1` |

##### `lambda$toCsvRows$2` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |             % | Samples | Callee  | Location                                                             |
| -----: | ----: | ------------: | ------: | ------- | -------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `apply` | `org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000e001126908` |

##### `rowToArray$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |            % | Samples | Callee      | Location                            |
| -----: | ----: | -----------: | ------: | ----------- | ----------------------------------- |
|    new |    +3 | 0.0% → 50.0% |   0 → 3 | `<clinit>`  | `scala.Predef$`                     |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `loadClass` | `java.lang.ClassLoader`             |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `toArray`   | `scala.collection.AbstractIterable` |

##### `setUpBeforeAll$$anonfun$1` (`org.renaissance.jdk.concurrent.FjKmeans`)

| Change | Delta |             % | Samples | Callee         | Location                                  |
| -----: | ----: | ------------: | ------: | -------------- | ----------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `rowToArray$1` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `Parse::Parse` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|  +83.3% |    +5 | 85.7% → 91.7% |  6 → 11 | `Parse::do_all_blocks`            | `<unknown>` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `Parse::do_exits`                 | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `ResourceBitMap::ResourceBitMap`  | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `ciMethod::get_osr_flow_analysis` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

| Change | Delta |           % | Samples | Callee                    | Location    |
| -----: | ----: | ----------: | ------: | ------------------------- | ----------- |
| +83.3% |    +5 |      100.0% |  6 → 11 | `Parse::do_one_block`     | `<unknown>` |
|    new |    +1 | 0.0% → 9.1% |   0 → 1 | `GraphKit::uncommon_trap` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                   | Location    |
| ------: | ----: | -------------: | ------: | ------------------------ | ----------- |
| +120.0% |    +6 | 83.3% → 100.0% |  5 → 11 | `Parse::do_call`         | `<unknown>` |
|     new |    +1 |    0.0% → 9.1% |   0 → 1 | `Parse::do_exceptions`   | `<unknown>` |
| +100.0% |    +1 |  16.7% → 18.2% |   1 → 2 | `Parse::do_field_access` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

| Change | Delta |      % | Samples | Callee         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| +71.4% |    +5 | 100.0% |  7 → 12 | `Parse::Parse` | `<unknown>` |

##### `SharedRuntime::resolve_opt_virtual_call_C` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                          | Location    |
| ------: | ----: | -----: | ------: | ------------------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `SharedRuntime::resolve_helper` | `<unknown>` |

##### `resolve_opt_virtual_call` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                      | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `SharedRuntime::resolve_opt_virtual_call_C` | `<unknown>` |

##### `GenericWaitBarrier::Cell::wait` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `semaphore_wait_trap` | `<unknown>` |

##### `GenericWaitBarrier::wait` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |

##### `SafepointMechanism::process` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|  +57.1% |    +4 | 77.8% → 84.6% |  7 → 11 | `SafepointSynchronize::block`     | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `HandshakeState::process_by_self` | `<unknown>` |
| +100.0% |    +1 | 11.1% → 15.4% |   1 → 2 | `StackWatermark::on_safepoint`    | `<unknown>` |

##### `SafepointSynchronize::block` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `GenericWaitBarrier::wait` | `<unknown>` |

##### `BarrierSetNMethod::nmethod_stub_entry_barrier` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `XBarrierSetNMethod::nmethod_entry_barrier` | `<unknown>` |

##### `CompiledICLocker::CompiledICLocker` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                 | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `XCompiledICProtectionBehaviour::lock` | `<unknown>` |

##### `HierarchyVisitor<FindMethodsByErasedSig>::run` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                   | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------- | ----------- |
| +100.0% |    +2 | 100.0% → 80.0% |   2 → 4 | `FindMethodsByErasedSig::visit`          | `<unknown>` |
|     new |    +1 |   0.0% → 20.0% |   0 → 1 | `FindMethodsByErasedSig::free_node_data` | `<unknown>` |

##### `JVM_LookupDefineClass` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                               | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `SystemDictionary::resolve_hidden_class_from_stream` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass0` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                  | Location    |
| -----: | ----: | ------------: | ------: | ----------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `JVM_LookupDefineClass` | `<unknown>` |

##### `LinkResolver::resolve_interface_method` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                          | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `LinkResolver::check_method_loader_constraints` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `LinkResolver::check_method_accessability`      | `<unknown>` |

##### `toCsvRows` (`org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter`)

| Change | Delta |             % | Samples | Callee    | Location                             |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------ |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `collect` | `java.util.stream.ReferencePipeline` |

##### `boxed` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`)

| Change | Delta |            % | Samples | Callee   | Location                          |
| -----: | ----: | -----------: | ------: | -------- | --------------------------------- |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `boxed`  | `java.util.stream.DoublePipeline` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `stream` | `java.util.Arrays`                |

##### `opt` (`scopt.OptionParser`)

| Change | Delta |             % | Samples | Callee      | Location                |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `loadClass` | `java.lang.ClassLoader` |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `opt`       | `scopt.OptionParser`    |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % | Samples | Callee   | Location                                               |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `<init>` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`)

| Change | Delta |             % | Samples | Callee                                          | Location                                                  |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>`                                        | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask` |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>`                                               |

##### `applyVoid` (`org.renaissance.jdk.concurrent.FjKmeans$$Lambda.0x000000e0011abe68`)

| Change | Delta |             % | Samples | Callee                | Location                                  |
| -----: | ----: | ------------: | ------: | --------------------- | ----------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `validate$$anonfun$1` | `org.renaissance.jdk.concurrent.FjKmeans` |

##### `loadExternalPlugins` (`org.renaissance.harness.RenaissanceSuite$`)

| Change | Delta |             % | Samples | Callee     | Location                  |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<clinit>` | `scala.$less$colon$less$` |

##### `XBarrierSetNMethod::nmethod_entry_barrier` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `_pthread_mutex_firstfit_lock_slow`   | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `XPageAllocator::free_page` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `XCompiledICProtectionBehaviour::lock` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                              | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
| +100.0% |    +3 | 75.0% → 100.0% |   3 → 6 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `XRelocateClosure<XRelocateSmallAllocator>::do_object` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                       | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------ | ----------- |
|  +50.0% |    +2 | 66.7% → 75.0% |   4 → 6 | `XRelocateClosure<XRelocateSmallAllocator>::relocate_object` | `<unknown>` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `fwd_copy_again`                                             | `<unknown>` |

##### `XCollectedHeap::mem_allocate` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                          | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
|  +28.6% |    +2 | 87.5% → 100.0% |   7 → 9 | `XObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |
| removed |    -1 |   12.5% → 0.0% |   1 → 0 | `XObjectAllocator::alloc_object`                | `<unknown>` |

##### `XLiveMap::reset_segment` (`<unknown>`)

| Change | Delta |             % | Samples | Callee             | Location    |
| -----: | ----: | ------------: | ------: | ------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_platform_memset` | `<unknown>` |

##### `XPhysicalMemory::split` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `XPhysicalMemory::add_segment` | `<unknown>` |

##### `XProcessWeakRootsTask::work` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `XWeakRootsIterator::apply` | `<unknown>` |

##### `XWeakRootsIterator::apply` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                             | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void OopStorageSetWeakParState<true, false>::oops_do<OopClosure>` | `<unknown>` |

##### `accept` (`java.util.stream.ReferencePipeline$3$1`)

|  Change | Delta |             % | Samples | Callee  | Location                                                                                      |
| ------: | ----: | ------------: | ------: | ------- | --------------------------------------------------------------------------------------------- |
|     new |    +6 | 0.0% → 100.0% |   0 → 6 | `apply` | `org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter$$Lambda.0x000000e0011239e8` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `apply` | `org.renaissance.core.ModuleLoader$$Lambda.0x000000d8010076a8`                                |

##### `signalWork` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |      % | Samples | Callee   | Location                                 |
| -----: | ----: | -----: | ------: | -------- | ---------------------------------------- |
| +33.3% |    +5 | 100.0% | 15 → 20 | `unpark` | `java.util.concurrent.locks.LockSupport` |

##### `defineClass` (`java.lang.System$2`)

| Change | Delta |             % | Samples | Callee         | Location                |
| -----: | ----: | ------------: | ------: | -------------- | ----------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `defineClass0` | `java.lang.ClassLoader` |

##### `defineClass` (`java.lang.invoke.MethodHandles$Lookup$ClassDefiner`)

| Change | Delta |             % | Samples | Callee        | Location             |
| -----: | ----: | ------------: | ------: | ------------- | -------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `defineClass` | `java.lang.System$2` |

##### `defineClass0` (`java.lang.ClassLoader`)

| Change | Delta |             % | Samples | Callee                                    | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `Java_java_lang_ClassLoader_defineClass0` | `<unknown>` |

##### `<init>` (`java.util.stream.IntPipeline$1`)

| Change | Delta |             % | Samples | Callee   | Location                                         |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<init>` | `java.util.stream.ReferencePipeline$StatelessOp` |

##### `<init>` (`java.util.stream.ReferencePipeline`)

| Change | Delta |             % | Samples | Callee   | Location                            |
| -----: | ----: | ------------: | ------: | -------- | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<init>` | `java.util.stream.AbstractPipeline` |

##### `<init>` (`java.util.stream.ReferencePipeline$StatelessOp`)

| Change | Delta |             % | Samples | Callee   | Location                             |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<init>` | `java.util.stream.ReferencePipeline` |

##### `altMetafactory` (`java.lang.invoke.LambdaMetafactory`)

| Change | Delta |              % | Samples | Callee          | Location                                       |
| -----: | ----: | -------------: | ------: | --------------- | ---------------------------------------------- |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `<init>`        | `java.lang.invoke.InnerClassLambdaMetafactory` |
| +50.0% |    +1 | 100.0% → 75.0% |   2 → 3 | `buildCallSite` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `delegate` (`java.lang.invoke.DelegatingMethodHandle$Holder`)

|  Change | Delta |      % | Samples | Callee         | Location                                     |
| ------: | ----: | -----: | ------: | -------------- | -------------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `invokeStatic` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `interrupted` (`java.lang.Thread`)

| Change | Delta |            % | Samples | Callee                     | Location           |
| -----: | ----: | -----------: | ------: | -------------------------- | ------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `getAndClearInterrupt`     | `java.lang.Thread` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `resolve_opt_virtual_call` | `<unknown>`        |

##### `invokeExact_MT` (`java.lang.invoke.LambdaForm$MH.0x000000e001098000`)

|  Change | Delta |      % | Samples | Callee     | Location                                         |
| ------: | ----: | -----: | ------: | ---------- | ------------------------------------------------ |
| +100.0% |    +2 | 100.0% |   2 → 4 | `delegate` | `java.lang.invoke.DelegatingMethodHandle$Holder` |

##### `mapToObj` (`java.util.stream.IntPipeline`)

| Change | Delta |             % | Samples | Callee     | Location                         |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `<init>`   | `java.util.stream.IntPipeline$1` |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `mapToObj` | `java.util.stream.IntPipeline`   |

##### `<clinit>` (`java.lang.invoke.BoundMethodHandle`)

| Change | Delta |             % | Samples | Callee        | Location                            |
| -----: | ----: | ------------: | ------: | ------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `findSpecies` | `java.lang.invoke.ClassSpecializer` |

##### `PhaseCFG::do_global_code_motion` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                           | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------- | ----------- |
| +100.0% |    +3 | 100.0% → 85.7% |   3 → 6 | `PhaseCFG::global_code_motion`   | `<unknown>` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `PhaseCFG::build_dominator_tree` | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

| Change | Delta |            % | Samples | Callee               | Location    |
| -----: | ----: | -----------: | ------: | -------------------- | ----------- |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `IndexSet::IndexSet` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                      | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
|     new |    +2 | 0.0% → 33.3% |   0 → 2 | `PhaseIdealLoop::split_if_with_blocks_post` | `<unknown>` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `IfFalseNode::Opcode`                       | `<unknown>` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `IfNode::Opcode`                            | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::do_split_if`               | `<unknown>` |

##### `PhaseCFG::global_code_motion` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
|     new |    +3 | 0.0% → 50.0% |   0 → 3 | `PhaseCFG::schedule_late`           | `<unknown>` |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `PhaseCFG::schedule_early`          | `<unknown>` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `PhaseCFG::partial_latency_of_defs` | `<unknown>` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `PhaseCFG::schedule_pinned_nodes`   | `<unknown>` |

##### `PhaseCFG::schedule_late` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `MachProjNode::bottom_type`        | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `Node_Backward_Iterator::next`     | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseCFG::hoist_to_cheaper_block` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +33.3% |    +3 | 100.0% |  9 → 12 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| +200.0% |    +4 | 22.2% → 50.0% |   2 → 6 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `IdealLoopTree::loop_predication`      | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `IdealLoopTree::policy_range_check`    | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `IfNode::pinned`                       | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `PhaseIdealLoop::Dominators`           | `<unknown>` |

##### `Type::hashcons` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee            | Location    |
| ------: | ----: | -------------: | ------: | ----------------- | ----------- |
| +100.0% |    +1 | 100.0% → 50.0% |   1 → 2 | `Dict::Insert`    | `<unknown>` |
|     new |    +1 |   0.0% → 25.0% |   0 → 1 | `TypeTuple::hash` | `<unknown>` |

##### `ciMethod::ciMethod` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| +200.0% |    +2 | 33.3% → 50.0% |   1 → 3 | `Mutex::lock`              | `<unknown>` |
|     new |    +2 |  0.0% → 33.3% |   0 → 2 | `ciSignature::ciSignature` | `<unknown>` |

##### `ciObjectFactory::create_new_metadata` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee               | Location    |
| ------: | ----: | -------------: | ------: | -------------------- | ----------- |
| +200.0% |    +4 | 66.7% → 100.0% |   2 → 6 | `ciMethod::ciMethod` | `<unknown>` |

##### `BlockListBuilder::set_leaders` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ciMethod::bci_block_start` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `GraphKit::record_profiled_arguments_for_speculation` (`<unknown>`)

| Change | Delta |             % | Samples | Callee           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `TypeFunc::make` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| +33.3% |    +3 | 81.8% → 92.3% |  9 → 12 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| -50.0% |    -1 |  18.2% → 7.7% |   2 → 1 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `TypeFunc::make` (`<unknown>`)

| Change | Delta |             % | Samples | Callee           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Type::hashcons` | `<unknown>` |

##### `ciEnv::get_klass_by_name_impl` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                                       | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `SystemDictionary::find_constrained_instance_or_array_klass` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ciObjectFactory::get_metadata`                              | `<unknown>` |

##### `ciMethod::bci_block_start` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `MethodLiveness::compute_liveness` | `<unknown>` |

##### `ciSignature::ciSignature` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ciEnv::get_klass_by_name_impl` | `<unknown>` |

##### `doExec` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |             % |       Samples | Callee         | Location                                            |
| -----: | ----: | ------------: | ------------: | -------------- | --------------------------------------------------- |
| -30.3% |  -945 | 99.3% → 99.6% | 3,117 → 2,172 | `exec`         | `java.util.concurrent.RecursiveTask`                |
| -30.3% |  -161 | 16.9% → 17.0% |     532 → 371 | `exec`         | `java.util.concurrent.ForkJoinTask$AdaptedCallable` |
| -53.3% |   -16 |   1.0% → 0.6% |       30 → 14 | `setDone`      | `java.util.concurrent.ForkJoinTask`                 |
|    new |    +1 |  0.0% → <0.1% |         0 → 1 | `ic_miss_stub` | `<unknown>`                                         |

##### `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Callee   | Location                            |
| -----: | ----: | -----: | ------------: | -------- | ----------------------------------- |
| -30.5% |  -958 | 100.0% | 3,139 → 2,181 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `scan` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |       Samples | Callee              | Location                                      |
| ------: | ----: | ------------: | ------------: | ------------------- | --------------------------------------------- |
|  -30.5% |  -958 | 99.8% → 99.5% | 3,139 → 2,181 | `topLevelExec`      | `java.util.concurrent.ForkJoinPool$WorkQueue` |
| +150.0% |    +6 |   0.1% → 0.5% |        4 → 10 | `signalWork`        | `java.util.concurrent.ForkJoinPool`           |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `wrong_method_stub` | `<unknown>`                                   |

##### `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`)

| Change | Delta |             % |       Samples | Callee            | Location                                                   |
| -----: | ----: | ------------: | ------------: | ----------------- | ---------------------------------------------------------- |
| -29.5% |  -823 | 89.5% → 90.6% | 2,790 → 1,967 | `join`            | `java.util.concurrent.ForkJoinTask`                        |
| -49.9% |  -614 | 39.5% → 28.4% |   1,230 → 616 | `combineResults`  | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -30.4% |  -335 | 35.4% → 35.3% |   1,102 → 767 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| +17.6% |   +64 | 11.7% → 19.7% |     364 → 428 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`  |
| +14.8% |   +39 |  8.4% → 13.9% |     263 → 302 | `computeDirectly` | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`     |

##### `exec` (`java.util.concurrent.RecursiveTask`)

| Change | Delta |      % |       Samples | Callee    | Location                                               |
| -----: | ----: | -----: | ------------: | --------- | ------------------------------------------------------ |
| -30.3% |  -945 | 100.0% | 3,117 → 2,172 | `compute` | `org.renaissance.jdk.concurrent.JavaKMeans$RangedTask` |

##### `run` (`java.util.concurrent.ForkJoinWorkerThread`)

| Change | Delta |      % |       Samples | Callee      | Location                            |
| -----: | ----: | -----: | ------------: | ----------- | ----------------------------------- |
| -25.7% |  -909 | 100.0% | 3,539 → 2,630 | `runWorker` | `java.util.concurrent.ForkJoinPool` |

##### `runWorker` (`java.util.concurrent.ForkJoinPool`)

| Change | Delta |             % |       Samples | Callee      | Location                            |
| -----: | ----: | ------------: | ------------: | ----------- | ----------------------------------- |
| -30.4% |  -955 | 88.9% → 83.3% | 3,146 → 2,191 | `scan`      | `java.util.concurrent.ForkJoinPool` |
| +11.5% |   +45 | 11.0% → 16.5% |     390 → 435 | `awaitWork` | `java.util.concurrent.ForkJoinPool` |

##### `awaitDone` (`java.util.concurrent.ForkJoinTask`)

|  Change | Delta |             % |       Samples | Callee             | Location                                      |
| ------: | ----: | ------------: | ------------: | ------------------ | --------------------------------------------- |
|  -30.0% |  -785 | 93.9% → 93.2% | 2,619 → 1,834 | `tryRemoveAndExec` | `java.util.concurrent.ForkJoinPool$WorkQueue` |
|  -32.0% |  -211 | 23.7% → 22.8% |     660 → 449 | `helpJoin`         | `java.util.concurrent.ForkJoinPool`           |
|  -14.7% |   -52 | 12.7% → 15.4% |     354 → 302 | `park`             | `java.util.concurrent.locks.LockSupport`      |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `uncompensate`     | `java.util.concurrent.ForkJoinPool`           |
|     new |    +1 |   0.0% → 0.1% |         0 → 1 | `interrupted`      | `java.lang.Thread`                            |

##### `join` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |           % |       Samples | Callee                     | Location                             |
| -----: | ----: | ----------: | ------------: | -------------------------- | ------------------------------------ |
| -29.5% |  -823 |      100.0% | 2,790 → 1,967 | `awaitDone`                | `java.util.concurrent.ForkJoinTask`  |
|    new |    +3 | 0.0% → 0.2% |         0 → 3 | `resolve_opt_virtual_call` | `<unknown>`                          |
|    new |    +1 | 0.0% → 0.1% |         0 → 1 | `getRawResult`             | `java.util.concurrent.RecursiveTask` |

##### `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`)

| Change | Delta |      % |       Samples | Callee   | Location                            |
| -----: | ----: | -----: | ------------: | -------- | ----------------------------------- |
| -30.0% |  -785 | 100.0% | 2,619 → 1,834 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |     Samples | Callee           | Location                                                   |
| -----: | ----: | -------------: | ----------: | ---------------- | ---------------------------------------------------------- |
| -49.9% |  -613 | 99.9% → 100.0% | 1,229 → 616 | `combineResults` | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -49.9% |  -613 | 99.9% → 100.0% | 1,229 → 616 | `merge`          | `org.renaissance.jdk.concurrent.JavaKMeans`                |

##### `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |           % |     Samples | Callee                  | Location            |
| ------: | ----: | ----------: | ----------: | ----------------------- | ------------------- |
|  -49.9% |  -607 |       98.9% | 1,217 → 610 | `forEach`               | `java.util.HashMap` |
|  -50.0% |    -6 |        1.0% |      12 → 6 | `<init>`                | `java.util.HashMap` |
| removed |    -1 | 0.1% → 0.0% |       1 → 0 | `I2C/C2I adapters(0xb)` | `<unknown>`         |

##### `merge` (`java.util.HashMap`)

|  Change | Delta |             % |   Samples | Callee        | Location                                            |
| ------: | ----: | ------------: | --------: | ------------- | --------------------------------------------------- |
|  -46.7% |  -439 | 77.5% → 82.8% | 941 → 502 | `apply`       | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda` |
|  -63.0% |  -167 | 21.8% → 16.2% |  265 → 98 | `zero_blocks` | `<unknown>`                                         |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `hash`        | `java.util.HashMap`                                 |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `newNode`     | `java.util.HashMap`                                 |

##### `forEach` (`java.util.HashMap`)

| Change | Delta |             % |     Samples | Callee   | Location                                                               |
| -----: | ----: | ------------: | ----------: | -------- | ---------------------------------------------------------------------- |
| -49.9% |  -606 | 99.8% → 99.7% | 1,214 → 608 | `accept` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8` |

##### `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |              % |     Samples | Callee          | Location            |
| -----: | ----: | -------------: | ----------: | --------------- | ------------------- |
| -50.1% |  -608 | 100.0% → 99.8% | 1,214 → 606 | `merge`         | `java.util.HashMap` |
|    new |    +1 |    0.0% → 0.2% |       0 → 1 | `SafepointBlob` | `<unknown>`         |

##### `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`)

| Change | Delta |              % |     Samples | Callee           | Location                                    |
| -----: | ----: | -------------: | ----------: | ---------------- | ------------------------------------------- |
| -50.0% |  -607 | 100.0% → 99.8% | 1,214 → 607 | `lambda$merge$7` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `copyOf` (`java.util.Arrays`)

|  Change | Delta |             % |   Samples | Callee                                  | Location           |
| ------: | ----: | ------------: | --------: | --------------------------------------- | ------------------ |
|  -55.6% |  -232 | 36.7% → 33.6% | 417 → 185 | `_new_array_Java`                       | `<unknown>`        |
|  -42.9% |  -222 | 45.6% → 53.8% | 518 → 296 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`        |
|  -65.6% |   -99 |  13.3% → 9.5% |  151 → 52 | `zero_blocks`                           | `<unknown>`        |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `arrayof_oop_disjoint_arraycopy`        | `<unknown>`        |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `copyOf`                                | `java.util.Arrays` |

##### `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`)

| Change | Delta |             % |   Samples | Callee                  | Location                                    |
| -----: | ----: | ------------: | --------: | ----------------------- | ------------------------------------------- |
| -46.7% |  -439 | 98.4% → 98.0% | 941 → 502 | `lambda$merge$6`        | `org.renaissance.jdk.concurrent.JavaKMeans` |
| -50.0% |    -5 |          1.0% |    10 → 5 | `lambda$generateData$3` | `org.renaissance.jdk.concurrent.JavaKMeans` |
| -33.3% |    -5 |   1.6% → 2.0% |   15 → 10 | `lambda$generateData$5` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`)

| Change | Delta |             % |   Samples | Callee   | Location              |
| -----: | ----: | ------------: | --------: | -------- | --------------------- |
| -42.0% |  -269 | 68.0% → 73.9% | 640 → 371 | `addAll` | `java.util.ArrayList` |
| -56.4% |  -168 | 31.7% → 25.9% | 298 → 130 | `<init>` | `java.util.ArrayList` |

##### `computeDirectly` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |              % |     Samples | Callee                                                    | Location                                                   |
| -----: | ----: | -------------: | ----------: | --------------------------------------------------------- | ---------------------------------------------------------- |
| -30.5% |  -336 | 100.0% → 99.7% | 1,102 → 766 | `computeDirectly`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -42.3% |  -198 |  42.5% → 35.2% |   468 → 270 | `collectClusters`                                         | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -21.6% |  -137 |  57.4% → 64.6% |   633 → 496 | `findNearestCentroid`                                     | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|    new |    +1 |    0.0% → 0.1% |       0 → 1 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`                                                |

##### `MemAllocator::allocate` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                                        | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------------------- | ----------- |
| -52.1% |  -123 | 56.5% → 61.7% | 236 → 113 | `__bzero`                                     | `<unknown>` |
| -71.0% |   -66 | 22.2% → 14.8% |   93 → 27 | `ObjArrayAllocator::initialize`               | `<unknown>` |
| -51.3% |   -20 |  9.3% → 10.4% |   39 → 19 | `MemAllocator::mem_allocate_inside_tlab_slow` | `<unknown>` |
| -57.9% |   -11 |   4.5% → 4.4% |    19 → 8 | `XObjArrayAllocator::initialize`              | `<unknown>` |
| -66.7% |   -10 |   3.6% → 2.7% |    15 → 5 | `_platform_memset`                            | `<unknown>` |

##### `InstanceKlass::allocate_objArray` (`<unknown>`)

|  Change | Delta |              % |   Samples | Callee                           | Location    |
| ------: | ----: | -------------: | --------: | -------------------------------- | ----------- |
|  -55.8% |  -230 | 99.8% → 100.0% | 412 → 182 | `XCollectedHeap::array_allocate` | `<unknown>` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `MemAllocator::allocate`         | `<unknown>` |

##### `_new_array_Java` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                    | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------------------- | ----------- |
|  -55.0% |  -229 | 99.3% → 98.9% | 416 → 187 | `OptoRuntime::new_array_C`                | `<unknown>` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `BarrierSet::on_slowpath_allocation_exit` | `<unknown>` |
|     new |    +1 |   0.0% → 0.5% |     0 → 1 | `XCollectedHeap::array_allocate`          | `<unknown>` |
|  -50.0% |    -1 |          0.5% |     2 → 1 | `pthread_jit_write_protect_np`            | `<unknown>` |

##### `OptoRuntime::new_array_C` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                             | Location    |
| -----: | ----: | ------------: | --------: | ---------------------------------- | ----------- |
| -55.9% |  -231 | 99.3% → 97.3% | 413 → 182 | `InstanceKlass::allocate_objArray` | `<unknown>` |
|    new |    +2 |   0.0% → 1.1% |     0 → 2 | `pthread_jit_write_protect_np`     | `<unknown>` |
| -50.0% |    -1 |          0.5% |     2 → 1 | `XCollectedHeap::array_allocate`   | `<unknown>` |

##### `arrayof_oop_disjoint_arraycopy_uninit` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                                          | Location    |
| -----: | ----: | ------------: | --------: | ----------------------------------------------- | ----------- |
| -57.3% |  -217 | 73.0% → 54.7% | 379 → 162 | `forward_copy_longs`                            | `<unknown>` |
|  -3.7% |    -5 | 25.8% → 43.6% | 134 → 129 | `XBarrierSetRuntime::load_barrier_on_oop_array` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                          | Location    |
| -----: | ----: | ------------: | --------: | ------------------------------- | ----------- |
| -26.5% |   -39 | 47.7% → 50.9% | 147 → 108 | `JavaThread::thread_main_inner` | `<unknown>` |
| -30.5% |   -39 | 41.6% → 42.0% |  128 → 89 | `WorkerThread::run`             | `<unknown>` |
| -62.5% |   -10 |   5.2% → 2.8% |    16 → 6 | `WatcherThread::run`            | `<unknown>` |
| -64.3% |    -9 |   4.5% → 2.4% |    14 → 5 | `ConcurrentGCThread::run`       | `<unknown>` |
| +33.3% |    +1 |   1.0% → 1.9% |     3 → 4 | `VMThread::run`                 | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
| -31.2% |   -96 | 100.0% | 308 → 212 | `Thread::call_run` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |              % |   Samples | Callee                | Location    |
| -----: | ----: | -------------: | --------: | --------------------- | ----------- |
| -31.2% |   -96 | 100.0% → 99.1% | 308 → 212 | `thread_native_entry` | `<unknown>` |
|    new |    +1 |    0.0% → 0.5% |     0 → 1 | `ThreadJavaMain`      | `<unknown>` |
|    new |    +1 |    0.0% → 0.5% |     0 → 1 | `_pthread_exit`       | `<unknown>` |

##### `thread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
| -30.5% |   -94 | 100.0% | 308 → 214 | `_pthread_start` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                                                   | Location    |
| -----: | ----: | ------------: | --------: | -------------------------------------------------------- | ----------- |
| -25.7% |   -37 | 98.0% → 99.1% | 144 → 107 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
| -66.7% |    -2 |   2.0% → 0.9% |     3 → 1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|  Change | Delta |              % |  Samples | Callee                | Location    |
| ------: | ----: | -------------: | -------: | --------------------- | ----------- |
|  -27.0% |   -33 | 95.3% → 100.0% | 122 → 89 | `XTask::Task::work`   | `<unknown>` |
| removed |    -6 |    4.7% → 0.0% |    6 → 0 | `semaphore_wait_trap` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

| Change | Delta |             % | Samples | Callee               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
| -41.8% |   -28 | 97.1% → 97.5% | 67 → 39 | `__psynch_cvwait`    | `<unknown>` |
| -50.0% |    -1 |   2.9% → 2.5% |   2 → 1 | `_pthread_cond_wait` | `<unknown>` |

##### `MemAllocator::mem_allocate_inside_tlab_slow` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|  -55.6% |   -20 | 92.3% → 84.2% | 36 → 16 | `XCollectedHeap::allocate_new_tlab`                | `<unknown>` |
|     new |    +2 |  0.0% → 10.5% |   0 → 2 | `ThreadLocalAllocBuffer::retire_before_allocation` | `<unknown>` |
| removed |    -2 |   5.1% → 0.0% |   2 → 0 | `XObjectAllocator::alloc_object`                   | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                  | Location    |
| -----: | ----: | -----: | ------: | ----------------------- | ----------- |
| -60.0% |   -18 | 100.0% | 30 → 12 | `PlatformMonitor::wait` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -42.4% |   -14 | 100.0% | 33 → 19 | `Compilation::Compilation` | `<unknown>` |

##### `Unsafe_Unpark` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
|  -24.4% |   -11 | 88.2% → 91.9% | 45 → 34 | `__psynch_cvsignal`        | `<unknown>` |
|     new |    +1 |   0.0% → 2.7% |   0 → 1 | `Parker::unpark`           | `<unknown>` |
| removed |    -1 |   2.0% → 0.0% |   1 → 0 | `_pthread_cond_updateval`  | `<unknown>` |
| removed |    -1 |   2.0% → 0.0% |   1 → 0 | `_tlv_get_addr`            | `<unknown>` |
| removed |    -1 |   2.0% → 0.0% |   1 → 0 | `java_lang_Thread::thread` | `<unknown>` |

##### `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |             % |   Samples | Callee                     | Location              |
| ------: | ----: | ------------: | --------: | -------------------------- | --------------------- |
|  -58.2% |  -166 | 60.9% → 44.1% | 285 → 119 | `add`                      | `java.util.ArrayList` |
|  -35.6% |   -32 | 19.2% → 21.5% |   90 → 58 | `computeIfAbsent`          | `java.util.HashMap`   |
|  -17.1% |    -6 |  7.5% → 10.7% |   35 → 29 | `get`                      | `java.util.ArrayList` |
|     new |    +2 |   0.0% → 0.7% |     0 → 2 | `resolve_opt_virtual_call` | `<unknown>`           |
| +100.0% |    +1 |   0.2% → 0.7% |     1 → 2 | `SafepointBlob`            | `<unknown>`           |

##### `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`)

| Change | Delta |      % |   Samples | Callee         | Location                                    |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------- |
| -30.3% |  -161 | 100.0% | 532 → 371 | `lambda$run$0` | `org.renaissance.jdk.concurrent.JavaKMeans` |

##### `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`)

|  Change | Delta |           % |   Samples | Callee      | Location                                               |
| ------: | ----: | ----------: | --------: | ----------- | ------------------------------------------------------ |
|  -30.3% |  -160 |       99.2% | 528 → 368 | `invoke`    | `java.util.concurrent.ForkJoinTask`                    |
| removed |    -1 | 0.2% → 0.0% |     1 → 0 | `<init>`    | `org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask` |
|     new |    +1 | 0.0% → 0.3% |     0 → 1 | `loadClass` | `java.lang.ClassLoader`                                |

##### `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

| Change | Delta |             % |   Samples | Callee                                          | Location                                                   |
| -----: | ----: | ------------: | --------: | ----------------------------------------------- | ---------------------------------------------------------- |
| -22.9% |   -90 | 60.6% → 59.2% | 393 → 303 | `distance`                                      | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| -85.2% |   -23 |   4.2% → 0.8% |    27 → 4 | `zero_blocks`                                   | `<unknown>`                                                |
|  -8.3% |    -3 |   5.5% → 6.4% |   36 → 33 | `get`                                           | `java.util.ArrayList`                                      |
|    new |    +1 |   0.0% → 0.2% |     0 → 1 | `BarrierSetNMethod::nmethod_stub_entry_barrier` | `<unknown>`                                                |
|    new |    +1 |   0.0% → 0.2% |     0 → 1 | `SafepointBlob`                                 | `<unknown>`                                                |

##### `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`)

|  Change | Delta |           % | Samples | Callee                                                    | Location           |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------- | ------------------ |
| removed |    -3 | 0.8% → 0.0% |   3 → 0 | `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` | `<unknown>`        |
| removed |    -2 | 0.5% → 0.0% |   2 → 0 | `load_barrier_on_oop_field_preloaded_runtime_stub`        | `<unknown>`        |
|  -50.0% |    -1 | 0.5% → 0.3% |   2 → 1 | `doubleValue`                                             | `java.lang.Double` |

##### `launchHarnessClass` (`org.renaissance.core.Launcher`)

|  Change | Delta |             % | Samples | Callee                      | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------------------------------- |
|  -38.2% |   -34 | 94.7% → 98.2% | 89 → 55 | `loadAndInvokeHarnessClass` | `org.renaissance.core.Launcher`     |
| removed |    -2 |   2.1% → 0.0% |   2 → 0 | `create`                    | `org.renaissance.core.ModuleLoader` |
|  -66.7% |    -2 |   3.2% → 1.8% |   3 → 1 | `createScratchRoot`         | `org.renaissance.core.Launcher`     |

##### `main` (`org.renaissance.core.Launcher`)

| Change | Delta |      % | Samples | Callee               | Location                        |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------- |
| -40.4% |   -38 | 100.0% | 94 → 56 | `launchHarnessClass` | `org.renaissance.core.Launcher` |

##### `loadAndInvokeHarnessClass` (`org.renaissance.core.Launcher`)

| Change | Delta |             % | Samples | Callee                       | Location                            |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------- |
| -38.8% |   -31 | 89.9% → 89.1% | 80 → 49 | `invoke`                     | `java.lang.reflect.Method`          |
| -33.3% |    -3 | 10.1% → 10.9% |   9 → 6 | `createClassLoaderForModule` | `org.renaissance.core.ModuleLoader` |

##### `main` (`org.renaissance.harness.RenaissanceSuite`)

| Change | Delta |             % | Samples | Callee      | Location                                    |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------- |
| -36.1% |   -26 | 90.0% → 93.9% | 72 → 46 | `main`      | `org.renaissance.harness.RenaissanceSuite$` |
| -62.5% |    -5 |  10.0% → 6.1% |   8 → 3 | `loadClass` | `java.lang.ClassLoader`                     |

##### `main` (`org.renaissance.harness.RenaissanceSuite$`)

|  Change | Delta |             % | Samples | Callee                | Location                                    |
| ------: | ----: | ------------: | ------: | --------------------- | ------------------------------------------- |
|  -27.8% |   -10 | 50.0% → 56.5% | 36 → 26 | `runBenchmarks`       | `org.renaissance.harness.RenaissanceSuite$` |
| removed |    -4 |   5.6% → 0.0% |   4 → 0 | `excludeIncompatible` | `org.renaissance.harness.RenaissanceSuite$` |
|  -75.0% |    -3 |   5.6% → 2.2% |   4 → 1 | `loadClass`           | `java.lang.ClassLoader`                     |
|  -50.0% |    -3 |   8.3% → 6.5% |   6 → 3 | `parse`               | `org.renaissance.harness.ConfigParser`      |
|  -28.6% |    -2 |  9.7% → 10.9% |   7 → 5 | `<init>`              | `org.renaissance.harness.ConfigParser`      |

##### `applyVoid` (`org.renaissance.harness.RenaissanceSuite$$$Lambda.0x000000e00111ebb8`)

| Change | Delta |      % | Samples | Callee                     | Location                                    |
| -----: | ----: | -----: | ------: | -------------------------- | ------------------------------------------- |
| -31.4% |   -11 | 100.0% | 35 → 24 | `runBenchmarks$$anonfun$1` | `org.renaissance.harness.RenaissanceSuite$` |

##### `runBenchmarks$$anonfun$1` (`org.renaissance.harness.RenaissanceSuite$`)

| Change | Delta |             % | Samples | Callee             | Location                                  |
| -----: | ----: | ------------: | ------: | ------------------ | ----------------------------------------- |
| -30.8% |    -8 | 74.3% → 75.0% | 26 → 18 | `executeBenchmark` | `org.renaissance.harness.ExecutionDriver` |
| -33.3% |    -3 | 25.7% → 25.0% |   9 → 6 | `create`           | `org.renaissance.harness.ExecutionDriver` |

##### `XCollectedHeap::array_allocate` (`<unknown>`)

| Change | Delta |              % |   Samples | Callee                   | Location    |
| -----: | ----: | -------------: | --------: | ------------------------ | ----------- |
| -55.8% |  -231 | 100.0% → 99.5% | 414 → 183 | `MemAllocator::allocate` | `<unknown>` |

##### `XTask::Task::work` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                        | Location    |
| ------: | ----: | ------------: | -------: | ----------------------------- | ----------- |
|  -28.6% |   -30 | 86.1% → 84.3% | 105 → 75 | `XMark::work`                 | `<unknown>` |
| removed |    -3 |   2.5% → 0.0% |    3 → 0 | `XMarkRootsTask::work`        | `<unknown>` |
|     new |    +1 |   0.0% → 1.1% |    0 → 1 | `XProcessWeakRootsTask::work` | `<unknown>` |
|   -9.1% |    -1 |  9.0% → 11.2% |  11 → 10 | `XRelocateTask::work`         | `<unknown>` |

##### `XMark::work` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee                        | Location    |
| -----: | ----: | ------------: | -------: | ----------------------------- | ----------- |
| -26.0% |   -26 | 95.2% → 98.7% | 100 → 74 | `XMark::work_without_timeout` | `<unknown>` |
| -80.0% |    -4 |   4.8% → 1.3% |    5 → 1 | `XMark::mark_and_follow`      | `<unknown>` |

##### `XMark::work_without_timeout` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
|  -41.9% |   -13 | 31.0% → 24.3% | 31 → 18 | `XMark::follow_array_object`              | `<unknown>` |
|  -12.2% |    -6 | 49.0% → 58.1% | 49 → 43 | `XMark::mark_and_follow`                  | `<unknown>` |
|  -28.6% |    -2 |   7.0% → 6.8% |   7 → 5 | `XMark::follow_small_array`               | `<unknown>` |
|     new |    +1 |   0.0% → 1.4% |   0 → 1 | `XBarrier::mark_barrier_on_oop_slow_path` | `<unknown>` |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `XMark::follow_large_array`               | `<unknown>` |

##### `XBarrierSetRuntime::load_barrier_on_oop_field_preloaded` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| -53.6% |   -15 | 63.6% → 68.4% | 28 → 13 | `XBarrier::relocate_or_mark` | `<unknown>` |
| -62.5% |    -5 | 18.2% → 15.8% |   8 → 3 | `XRelocate::relocate_object` | `<unknown>` |

##### `XCollectedHeap::allocate_new_tlab` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                                          | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
| -54.3% |   -19 | 97.2% → 100.0% | 35 → 16 | `XObjectAllocator::alloc_object_in_shared_page` | `<unknown>` |

##### `XPageAllocator::alloc_page` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| -90.9% |   -10 |  27.5% → 4.8% |  11 → 1 | `_pthread_mutex_firstfit_lock_slow`   | `<unknown>` |
| -83.3% |    -5 |  15.0% → 4.8% |   6 → 1 | `OSXSemaphore::~OSXSemaphore`         | `<unknown>` |
| -25.0% |    -3 | 30.0% → 42.9% |  12 → 9 | `XPageAllocator::alloc_page_finalize` | `<unknown>` |
| -22.2% |    -2 | 22.5% → 33.3% |   9 → 7 | `OSXSemaphore::OSXSemaphore`          | `<unknown>` |
|    new |    +2 |   0.0% → 9.5% |   0 → 2 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `XHeap::alloc_page` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                       | Location    |
| -----: | ----: | -------------: | ------: | ---------------------------- | ----------- |
| -47.5% |   -19 | 100.0% → 95.5% | 40 → 21 | `XPageAllocator::alloc_page` | `<unknown>` |
|    new |    +1 |    0.0% → 4.5% |   0 → 1 | `is_init_completed`          | `<unknown>` |

##### `XObjectAllocator::alloc_object_in_shared_page` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
| -45.0% |   -18 | 95.2% → 88.0% | 40 → 22 | `XHeap::alloc_page`         | `<unknown>` |
|    new |    +3 |  0.0% → 12.0% |   0 → 3 | `XPageAllocator::free_page` | `<unknown>` |

##### `XBarrier::relocate_or_mark` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                              | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
|  -58.3% |    -7 | 40.0% → 35.7% |  12 → 5 | `void XMark::mark_object<false, true, false, true>` | `<unknown>` |
| removed |    -3 |  10.0% → 0.0% |   3 → 0 | `XMarkThreadLocalStacks::push_slow`                 | `<unknown>` |
|  -33.3% |    -1 | 10.0% → 14.3% |   3 → 2 | `_tlv_get_addr`                                     | `<unknown>` |

##### `XBarrier::mark_barrier_on_oop_slow_path` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                              | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
| -75.0% |   -15 | 66.7% → 33.3% |  20 → 5 | `void XMark::mark_object<true, true, false, false>` | `<unknown>` |

##### `XMark::follow_small_array` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                              | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- | ----------- |
| -59.3% |   -16 | 75.0% → 52.4% | 27 → 11 | `XBarrier::mark_barrier_on_oop_slow_path`           | `<unknown>` |
| -75.0% |    -3 |  11.1% → 4.8% |   4 → 1 | `void XMark::mark_object<true, true, false, false>` | `<unknown>` |

##### `XMark::follow_array_object` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
|  -44.8% |   -13 | 93.5% → 88.9% | 29 → 16 | `XMark::follow_small_array` | `<unknown>` |
| removed |    -1 |   3.2% → 0.0% |   1 → 0 | `ClassLoaderData::oops_do`  | `<unknown>` |

##### `XObjArrayAllocator::initialize` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                        | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------- | ----------- |
| removed |    -2 | 10.5% → 0.0% |   2 → 0 | `SafepointMechanism::process` | `<unknown>` |

##### `XMark::mark_and_follow` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                       | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------ | ----------- |
|  -36.8% |    -7 | 35.2% → 27.3% | 19 → 12 | `XMark::follow_object`                                                                                       | `<unknown>` |
| removed |    -4 |   7.4% → 0.0% |   4 → 0 | `void OopOopIterateDispatch<XMarkBarrierOopClosure<false>>::Table::oop_oop_iterate<InstanceKlass, oopDesc*>` | `<unknown>` |
|     new |    +1 |   0.0% → 2.3% |   0 → 1 | `XLiveMap::reset_segment`                                                                                    | `<unknown>` |

##### `XPageAllocator::alloc_page_create` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
| removed |    -8 | 88.9% → 0.0% |   8 → 0 | `XUnmapper::unmap_and_destroy_page` | `<unknown>` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `XPhysicalMemoryManager::alloc`     | `<unknown>` |

##### `XUnmapper::try_enqueue` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
| removed |    -6 | 75.0% → 0.0% |   6 → 0 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |
| removed |    -2 | 25.0% → 0.0% |   2 → 0 | `[unknown]`                         | `<unknown>` |

##### `toArray` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Callee   | Location           |
| -----: | ----: | ------------: | --------: | -------- | ------------------ |
| -51.1% |  -310 | 99.3% → 99.7% | 607 → 297 | `copyOf` | `java.util.Arrays` |

##### `grow` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Callee            | Location                          |
| -----: | ----: | ------------: | --------: | ----------------- | --------------------------------- |
| -52.1% |  -275 | 98.3% → 97.3% | 528 → 253 | `copyOf`          | `java.util.Arrays`                |
| -60.9% |  -157 | 48.0% → 38.8% | 258 → 101 | `grow`            | `java.util.ArrayList`             |
| -88.9% |    -8 |   1.7% → 0.4% |     9 → 1 | `zero_blocks`     | `<unknown>`                       |
|    new |    +2 |   0.0% → 0.8% |     0 → 2 | `newLength`       | `jdk.internal.util.ArraysSupport` |
|    new |    +1 |   0.0% → 0.4% |     0 → 1 | `_new_array_Java` | `<unknown>`                       |

##### `addAll` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Callee                           | Location              |
| -----: | ----: | ------------: | --------: | -------------------------------- | --------------------- |
| -46.7% |  -147 | 49.2% → 45.3% | 315 → 168 | `toArray`                        | `java.util.ArrayList` |
| -43.4% |  -121 | 43.6% → 42.6% | 279 → 158 | `grow`                           | `java.util.ArrayList` |
|  -4.3% |    -2 |  7.2% → 11.9% |   46 → 44 | `arrayof_oop_disjoint_arraycopy` | `<unknown>`           |

##### `helpJoin` (`java.util.concurrent.ForkJoinPool`)

|  Change | Delta |             % |   Samples | Callee              | Location                            |
| ------: | ----: | ------------: | --------: | ------------------- | ----------------------------------- |
|  -32.3% |  -210 | 98.5% → 98.0% | 650 → 440 | `doExec`            | `java.util.concurrent.ForkJoinTask` |
|  -14.3% |    -1 |   1.1% → 1.3% |     7 → 6 | `tryCompensate`     | `java.util.concurrent.ForkJoinPool` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `wrong_method_stub` | `<unknown>`                         |

##### `<init>` (`java.util.ArrayList`)

|  Change | Delta |             % |   Samples | Callee                                  | Location              |
| ------: | ----: | ------------: | --------: | --------------------------------------- | --------------------- |
|  -56.1% |  -166 | 99.0% → 99.2% | 296 → 130 | `toArray`                               | `java.util.ArrayList` |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `arrayof_oop_disjoint_arraycopy_uninit` | `<unknown>`           |

##### `add` (`java.util.ArrayList`)

| Change | Delta |             % |   Samples | Callee | Location              |
| -----: | ----: | ------------: | --------: | ------ | --------------------- |
| -59.1% |  -166 | 98.6% → 96.6% | 281 → 115 | `add`  | `java.util.ArrayList` |
| -60.5% |  -156 | 90.5% → 85.7% | 258 → 102 | `grow` | `java.util.ArrayList` |

##### `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)

| Change | Delta |      % |   Samples | Callee | Location                                                               |
| -----: | ----: | -----: | --------: | ------ | ---------------------------------------------------------------------- |
| -30.3% |  -161 | 100.0% | 532 → 371 | `call` | `org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8` |

##### `invoke` (`java.util.concurrent.ForkJoinTask`)

| Change | Delta |              % |   Samples | Callee   | Location                            |
| -----: | ----: | -------------: | --------: | -------- | ----------------------------------- |
| -18.7% |  -132 | 99.9% → 100.0% | 706 → 574 | `doExec` | `java.util.concurrent.ForkJoinTask` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                                         | Location    |
| ------: | ----: | ------------: | -------: | ---------------------------------------------- | ----------- |
|  -25.0% |   -26 | 72.2% → 72.9% | 104 → 78 | `CompileBroker::invoke_compiler_on_method`     | `<unknown>` |
|  -21.6% |    -8 | 25.7% → 27.1% |  37 → 29 | `CompileQueue::get`                            | `<unknown>` |
| removed |    -3 |   2.1% → 0.0% |    3 → 0 | `CompileBroker::possibly_add_compiler_threads` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|  -42.4% |   -14 | 31.7% → 24.4% | 33 → 19 | `Compiler::compile_method`    | `<unknown>` |
|  -14.1% |    -9 | 61.5% → 70.5% | 64 → 55 | `C2Compiler::compile_method`  | `<unknown>` |
|  -75.0% |    -3 |   3.8% → 1.3% |   4 → 1 | `CompilationLog::log_compile` | `<unknown>` |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `ciEnv::ciEnv`                | `<unknown>` |
|     new |    +1 |   0.0% → 1.3% |   0 → 1 | `ciEnv::~ciEnv`               | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| -42.4% |   -14 | 100.0% | 33 → 19 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| -41.4% |   -12 | 87.9% → 89.5% | 29 → 17 | `Compilation::compile_java_method` | `<unknown>` |
| -50.0% |    -2 | 12.1% → 10.5% |   4 → 2 | `ciEnv::register_method`           | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|  -40.0% |    -6 | 51.7% → 52.9% |  15 → 9 | `Compilation::build_hir`       | `<unknown>` |
|  -44.4% |    -4 | 31.0% → 29.4% |   9 → 5 | `Compilation::emit_lir`        | `<unknown>` |
|  -25.0% |    -1 | 13.8% → 17.6% |   4 → 3 | `Compilation::emit_code_body`  | `<unknown>` |
| removed |    -1 |   3.4% → 0.0% |   1 → 0 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Callee             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -14.1% |    -9 | 100.0% | 64 → 55 | `Compile::Compile` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|  -71.4% |    -5 |  21.9% → 8.7% |   7 → 2 | `Matcher::match`                  | `<unknown>` |
|  -38.5% |    -5 | 40.6% → 34.8% |  13 → 8 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| +133.3% |    +4 |  9.4% → 30.4% |   3 → 7 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
|  -25.0% |    -2 | 25.0% → 26.1% |   8 → 6 | `PhaseOutput::Output`             | `<unknown>` |
| removed |    -1 |   3.1% → 0.0% |   1 → 0 | `PhaseChaitin::gather_lrg_masks`  | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
|  -28.1% |    -9 | 50.0% → 41.8% | 32 → 23 | `Compile::Code_Gen`        | `<unknown>` |
|  -27.3% |    -6 | 34.4% → 29.1% | 22 → 16 | `Compile::Optimize`        | `<unknown>` |
|  +71.4% |    +5 | 10.9% → 21.8% |  7 → 12 | `ParseGenerator::generate` | `<unknown>` |
| removed |    -1 |   1.6% → 0.0% |   1 → 0 | `Compile::Init`            | `<unknown>` |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `JVMState::JVMState`       | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

| Change | Delta |      % | Samples | Callee          | Location    |
| -----: | ----: | -----: | ------: | --------------- | ----------- |
| -21.6% |    -8 | 100.0% | 37 → 29 | `Monitor::wait` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|  -46.2% |    -6 | 86.7% → 77.8% |  13 → 7 | `IR::IR`                                     | `<unknown>` |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `GlobalValueNumbering::GlobalValueNumbering` | `<unknown>` |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `IR::compute_code`                           | `<unknown>` |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `IR::eliminate_null_checks`                  | `<unknown>` |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `RangeCheckElimination::eliminate`           | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                    | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------- | ----------- |
| removed |    -5 | 22.7% → 0.0% |   5 → 0 | `PhaseIterGVN::optimize`                  | `<unknown>` |
| +100.0% |    +2 | 9.1% → 25.0% |   2 → 4 | `Compile::optimize_loops`                 | `<unknown>` |
|  -66.7% |    -2 | 13.6% → 6.3% |   3 → 1 | `PhaseCCP::PhaseCCP`                      | `<unknown>` |
| removed |    -1 |  4.5% → 0.0% |   1 → 0 | `PhaseCCP::do_transform`                  | `<unknown>` |
|     new |    +1 |  0.0% → 6.3% |   0 → 1 | `PhaseMacroExpand::eliminate_macro_nodes` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|  -50.0% |    -6 | 92.3% → 85.7% |  12 → 6 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `GraphBuilder::state_at_entry`       | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| -50.0% |    -6 | 100.0% |  12 → 6 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -2 |  16.7% → 0.0% |   2 → 0 | `GraphBuilder::access_field`                | `<unknown>` |
|  -28.6% |    -2 | 58.3% → 83.3% |   7 → 5 | `GraphBuilder::invoke`                      | `<unknown>` |
| removed |    -2 |  16.7% → 0.0% |   2 → 0 | `_tlv_get_addr`                             | `<unknown>` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `BlockBegin::try_merge`                     | `<unknown>` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `GraphBuilder::ScopeData::add_to_work_list` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                        | Location    |
| -----: | ----: | -----: | ------: | ----------------------------- | ----------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|  -66.7% |    -2 | 37.5% → 50.0% |   3 → 1 | `LoadNode::Ideal`            | `<unknown>` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `AddNode::Identity`          | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `AddNode::hash`              | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `AddPNode::Identity`         | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `PhaseIterGVN::subsume_node` | `<unknown>` |

##### `CompileBroker::compile_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `CompileBroker::compile_method`      | `<unknown>` |
| removed |    -4 |  80.0% → 0.0% |   4 → 0 | `CompileBroker::compile_method_base` | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `InstanceKlass::lookup_osr_nmethod`  | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                | Location    |
| ------: | ----: | -------------: | ------: | --------------------- | ----------- |
| removed |    -4 |   66.7% → 0.0% |   4 → 0 | `State::DFA`          | `<unknown>` |
| removed |    -3 |   50.0% → 0.0% |   3 → 0 | `Matcher::Label_Root` | `<unknown>` |
|  -50.0% |    -1 | 33.3% → 100.0% |   2 → 1 | `_platform_memset`    | `<unknown>` |

##### `Matcher::match` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                 | Location    |
| ------: | ----: | -------------: | ------: | ---------------------- | ----------- |
|  -66.7% |    -4 | 85.7% → 100.0% |   6 → 2 | `Matcher::xform`       | `<unknown>` |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `Matcher::find_shared` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `Matcher::Label_Root` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|  Change | Delta |            % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------: | ----: | -----------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   +9.0% |   +31 | 8.6% → 12.8% | 346 → 377 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  +75.0% |   +21 |  0.7% → 1.7% |   28 → 49 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `parkUntil` (`java.util.concurrent.locks.LockSupport`) ← `awaitWork` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  +66.7% |   +12 |  0.4% → 1.0% |   18 → 30 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +550.0% |   +11 | <0.1% → 0.4% |    2 → 13 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  +69.2% |    +9 |  0.3% → 0.7% |   13 → 22 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +233.3% |    +7 |  0.1% → 0.3% |    3 → 10 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| +175.0% |    +7 |  0.1% → 0.4% |    4 → 11 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  +66.7% |    +6 |  0.2% → 0.5% |    9 → 15 | `XBarrierSetRuntime::load_barrier_on_oop_array` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +200.0% |    +6 |  0.1% → 0.3% |     3 → 9 | `__psynch_cvsignal` ← `Unsafe_Unpark` ← `unpark` (`jdk.internal.misc.Unsafe`) ← `unpark` (`java.util.concurrent.locks.LockSupport`) ← `signalWork` (`java.util.concurrent.ForkJoinPool`) ← `scan` ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +200.0% |    +6 |  0.1% → 0.3% |     3 → 9 | `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +42.9% |    +6 |  0.3% → 0.7% |   14 → 20 | `findNearestCentroid` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                             |
| +200.0% |    +6 |  0.1% → 0.3% |     3 → 9 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  +83.3% |    +5 |  0.1% → 0.4% |    6 → 11 | `XBarrierSetRuntime::load_barrier_on_oop_array` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  +83.3% |    +5 |  0.1% → 0.4% |    6 → 11 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +250.0% |    +5 | <0.1% → 0.2% |     2 → 7 | `elementData` (`java.util.ArrayList`) ← `get` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`) |
|  +83.3% |    +5 |  0.1% → 0.4% |    6 → 11 | `vectorSum` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +4 |  0.0% → 0.1% |     0 → 4 | `XMark::follow_small_array` ← `XMark::work_without_timeout` ← `XMark::work` ← `XTask::Task::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +15.4% |    +4 |  0.6% → 1.0% |   26 → 30 | `XMark::mark_and_follow` ← `XMark::work_without_timeout` ← `XMark::work` ← `XTask::Task::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  +36.4% |    +4 |  0.3% → 0.5% |   11 → 15 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|     new |    +4 |  0.0% → 0.1% |     0 → 4 | `accumulate` (`org.renaissance.jdk.concurrent.JavaKMeans$VectorSumTask`) ← `vectorSum` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `helpJoin` (`java.util.concurrent.ForkJoinPool`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `average` (`org.renaissance.jdk.concurrent.JavaKMeans$UpdateTask`) ← `computeClusterAverages` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `doExec` (`java.util.concurrent.ForkJoinTask`) ← `topLevelExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `scan` (`java.util.concurrent.ForkJoinPool`) ← `runWorker` ← `run` (`java.util.concurrent.ForkJoinWorkerThread`)

| Change | Delta |           % |  Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -----: | ----: | ----------: | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| -53.6% |   -30 | 1.4% → 0.9% |  56 → 26 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -78.4% |   -29 | 0.9% → 0.3% |   37 → 8 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -23.6% |   -26 | 2.7% → 2.9% | 110 → 84 | `__psynch_cvwait` ← `Parker::park` ← `Unsafe_Park` ← `park` (`jdk.internal.misc.Unsafe`) ← `park` (`java.util.concurrent.locks.LockSupport`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| -92.3% |   -24 | 0.6% → 0.1% |   26 → 2 | `zero_blocks` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `grow` ← `add` ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -71.9% |   -23 | 0.8% → 0.3% |   32 → 9 | `__bzero` ← `MemAllocator::allocate` ← `XCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -78.6% |   -22 | 0.7% → 0.2% |   28 → 6 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -42.9% |   -21 | 1.2% → 1.0% |  49 → 28 | `__bzero` ← `MemAllocator::allocate` ← `XCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -83.3% |   -20 | 0.6% → 0.1% |   24 → 4 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -57.1% |   -16 | 0.7% → 0.4% |  28 → 12 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -62.5% |   -15 | 0.6% → 0.3% |   24 → 9 | `__bzero` ← `MemAllocator::allocate` ← `XCollectedHeap::array_allocate` ← `InstanceKlass::allocate_objArray` ← `OptoRuntime::new_array_C` ← `_new_array_Java` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -75.0% |   -15 | 0.5% → 0.2% |   20 → 5 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -22.2% |   -14 | 1.6% → 1.7% |  63 → 49 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -77.8% |   -14 | 0.4% → 0.1% |   18 → 4 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -60.9% |   -14 | 0.6% → 0.3% |   23 → 9 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -82.4% |   -14 | 0.4% → 0.1% |   17 → 3 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `addAll` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -58.3% |   -14 | 0.6% → 0.3% |  24 → 10 | `zero_blocks` ← `copyOf` (`java.util.Arrays`) ← `grow` (`java.util.ArrayList`) ← `grow` ← `add` ← `add` ← `collectClusters` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -50.0% |   -14 | 0.7% → 0.5% |  28 → 14 | `zero_blocks` ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -34.3% |   -12 | 0.9% → 0.8% |  35 → 23 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -24.5% |   -12 | 1.2% → 1.3% |  49 → 37 | `distance` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `findNearestCentroid` ← `computeDirectly` ← `computeDirectly` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `invoke` ← `lambda$run$0` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `call` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a21c8`) ← `exec` (`java.util.concurrent.ForkJoinTask$AdaptedCallable`) |
| -75.0% |   -12 | 0.4% → 0.1% |   16 → 4 | `forward_copy_longs` ← `arrayof_oop_disjoint_arraycopy_uninit` ← `copyOf` (`java.util.Arrays`) ← `toArray` (`java.util.ArrayList`) ← `<init>` ← `lambda$merge$6` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `apply` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda`) ← `merge` (`java.util.HashMap`) ← `lambda$merge$7` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `accept` (`org.renaissance.jdk.concurrent.JavaKMeans$$Lambda.0x000000e0011a33d8`) ← `forEach` (`java.util.HashMap`) ← `merge` (`org.renaissance.jdk.concurrent.JavaKMeans`) ← `combineResults` (`org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`) ← `combineResults` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`) ← `doExec` (`java.util.concurrent.ForkJoinTask`) ← `tryRemoveAndExec` (`java.util.concurrent.ForkJoinPool$WorkQueue`) ← `awaitDone` (`java.util.concurrent.ForkJoinTask`) ← `join` ← `compute` (`org.renaissance.jdk.concurrent.JavaKMeans$RangedTask`) ← `exec` (`java.util.concurrent.RecursiveTask`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
