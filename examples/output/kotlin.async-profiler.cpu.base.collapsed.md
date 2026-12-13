# Sampling profile

Collected 1,672 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Native            | 42.0% |     702 |
| Compiler          | 39.4% |     658 |
| Ours              |  8.9% |     149 |
| Standard library  |  4.9% |      82 |
| Garbage collector |  3.9% |      66 |
| JIT               |  0.9% |      15 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 1,106 samples (66.1%) Thread::call_run
│   ├── 966 samples (57.8%) JavaThread::thread_main_inner
│   │   └── 959 samples (57.4%) CompileBroker::compiler_thread_loop
│   │       ├── 916 samples (54.8%) CompileBroker::invoke_compiler_on_method
│   │       │   ├── 624 samples (37.3%) C2Compiler::compile_method
│   │       │   │   └── 620 samples (37.1%) Compile::Compile
│   │       │   │       └── 619 samples (37.0%) 9 more callees, led by (18.7%) Compile::Code_Gen
│   │       │   └── 290 samples (17.3%) 6 more callees, led by (16.3%) Compiler::compile_method
│   │       └── … 40 samples (2.4%) PlatformMonitor::wait
│   │           ├── 33 samples (2.0%, self 3.7% globally) __psynch_cvwait
│   │           └── … 6 samples (0.4%, self 4.6% globally) __psynch_mutexwait
│   └── 140 samples (8.4%) 4 more callees, led by (6.8%) WorkerThread::run
├── 548 samples (32.8%) main at org.jetbrains.kotlin.preloading.Preloader
│   └── 548 samples (32.8%) run
│       ├── … 416 samples (24.9%) invokeExact_MT at java.lang.invoke.Invokers$Holder
│       │   ├── … 404 samples (24.2%) exec at org.jetbrains.kotlin.cli.common.CLICompiler
│       │   │   ├── … 380 samples (22.7%) invoke at org.jetbrains.kotlin.config.phaser.NamedCompilerPhase
│       │   │   │   ├── 356 samples (21.3%) phaseBody at org.jetbrains.kotlin.cli.pipeline.PipelinePhase
│       │   │   │   │   ├── … 266 samples (15.9%) executePhase at org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase
│       │   │   │   │   │   ├── … 30 samples (1.8%) createEnvironmentAndSources at org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase
│       │   │   │   │   │   │   └── 30 samples (1.8%) createProjectEnvironment at org.jetbrains.kotlin.cli.jvm.compiler.legacy.pipeline.JvmCompilerPipelineKt
│       │   │   │   │   │   │       ├── … 2 samples (0.1%) <init> at com.intellij.core.CoreApplicationEnvironment
│       │   │   │   │   │   │       │   └── … 1 sample (0.1%, self 1.2% globally) SymbolTable::do_lookup
│       │   │   │   │   │   │       └── 20 samples (1.2%) 5 more callees, led by (0.5%) convertClasspathRoots at org.jetbrains.kotlin.cli.jvm.compiler.ClasspathRootsResolver
│       │   │   │   │   │   └── 236 samples (14.1%) 5 more callees, led by (11.2%) resolveAndCheckFir at org.jetbrains.kotlin.fir.pipeline.FirUtilsKt
│       │   │   │   │   └── 90 samples (5.4%) 4 more callees, led by (3.3%) executePhase at org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase
│       │   │   │   └── 24 samples (1.4%) 3 more callees, led by (1.1%) phaseBody at org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase
│       │   │   └── 18 samples (1.1%) 3 more callees, led by (0.8%) <clinit> at org.jetbrains.kotlin.cli.common.ArgumentsKt
│       │   └── … 7 samples (0.4%) invokeStatic at java.lang.invoke.LambdaForm$DMH.0x000000e001230000
│       └── 130 samples (7.8%) preloadClasses at org.jetbrains.kotlin.preloading.ClassPreloadingUtils
│           └── … 130 samples (7.8%) loadAllClassesFromJars at org.jetbrains.kotlin.preloading.ClassPreloadingUtils
│               ├── … 89 samples (5.3%) inflate at java.util.zip.Inflater
│               │   └── 87 samples (5.2%) inflateBytesBytes
│               │       └── 86 samples (5.1%) Java_java_util_zip_Inflater_inflateBytesBytes
│               │           ├── 67 samples (4.0%) inflate_fast
│               │           └── 15 samples (0.9%) inflate
│               │               └── 7 samples (0.4%) inflate_table
│               ├── … 5 samples (0.3%, self 1.3% globally) _platform_memset
│               └── 22 samples (1.3%) 6 more callees, led by (0.4%) <init> at java.io.ByteArrayOutputStream
└── 16 samples (1.0%) 6 more root frames, led by (0.5%) [break_stack_range]
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                                                                                 | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 4.6% |      77 | `__psynch_mutexwait`                                                                                                                                     | `<unknown>` |
| 4.2% |      70 | `inflate_fast`                                                                                                                                           | `<unknown>` |
| 3.7% |      62 | `__psynch_cvwait`                                                                                                                                        | `<unknown>` |
| 1.3% |      22 | `_platform_memset`                                                                                                                                       | `<unknown>` |
| 1.2% |      20 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| 1.1% |      19 | `tlv_get_addr`                                                                                                                                           | `<unknown>` |
| 1.1% |      18 | `IndexSetIterator::advance_and_next`                                                                                                                     | `<unknown>` |
| 1.0% |      16 | `PhaseChaitin::Split`                                                                                                                                    | `<unknown>` |
| 1.0% |      16 | `PhaseChaitin::build_ifg_physical`                                                                                                                       | `<unknown>` |
| 0.9% |      15 | `PhaseChaitin::elide_copy`                                                                                                                               | `<unknown>` |
| 0.8% |      14 | `InstanceKlass::find_method_index`                                                                                                                       | `<unknown>` |
| 0.8% |      14 | `semaphore_wait_trap`                                                                                                                                    | `<unknown>` |
| 0.8% |      13 | `LinearScanWalker::alloc_free_reg`                                                                                                                       | `<unknown>` |
| 0.7% |      12 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| 0.7% |      11 | `PhaseChaitin::gather_lrg_masks`                                                                                                                         | `<unknown>` |
| 0.7% |      11 | `PhaseLive::compute`                                                                                                                                     | `<unknown>` |
| 0.6% |      10 | `IntervalWalker::walk_to`                                                                                                                                | `<unknown>` |
| 0.6% |      10 | `PhaseIdealLoop::build_loop_late`                                                                                                                        | `<unknown>` |
| 0.6% |      10 | `inflate`                                                                                                                                                | `<unknown>` |
| 0.5% |       9 | `Dictionary::find`                                                                                                                                       | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|    % | Samples | Function                                                                                                                                                 | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 4.6% |      77 | `__psynch_mutexwait`                                                                                                                                     | `<unknown>` |
| 4.2% |      70 | `inflate_fast`                                                                                                                                           | `<unknown>` |
| 3.7% |      62 | `__psynch_cvwait`                                                                                                                                        | `<unknown>` |
| 1.3% |      22 | `_platform_memset`                                                                                                                                       | `<unknown>` |
| 1.2% |      20 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| 1.1% |      19 | `tlv_get_addr`                                                                                                                                           | `<unknown>` |
| 0.8% |      14 | `InstanceKlass::find_method_index`                                                                                                                       | `<unknown>` |
| 0.8% |      14 | `semaphore_wait_trap`                                                                                                                                    | `<unknown>` |
| 0.7% |      12 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| 0.6% |      10 | `inflate`                                                                                                                                                | `<unknown>` |
| 0.5% |       9 | `Dictionary::find`                                                                                                                                       | `<unknown>` |
| 0.5% |       9 | `swtch_pri`                                                                                                                                              | `<unknown>` |
| 0.5% |       8 | `CodeCache::make_marked_nmethods_deoptimized`                                                                                                            | `<unknown>` |
| 0.5% |       8 | `bsearch`                                                                                                                                                | `<unknown>` |
| 0.5% |       8 | `inflate_table`                                                                                                                                          | `<unknown>` |
| 0.5% |       8 | `pthread_jit_write_protect_np`                                                                                                                           | `<unknown>` |
| 0.5% |       8 | `vmSymbols::find_sid`                                                                                                                                    | `<unknown>` |
| 0.4% |       7 | `fwd_copy_again`                                                                                                                                         | `<unknown>` |
| 0.4% |       6 | `SymbolTable::lookup_only`                                                                                                                               | `<unknown>` |
| 0.4% |       6 | `sys_icache_invalidate`                                                                                                                                  | `<unknown>` |

##### Compiler

|    % | Samples | Function                                        | Location    |
| ---: | ------: | ----------------------------------------------- | ----------- |
| 1.1% |      18 | `IndexSetIterator::advance_and_next`            | `<unknown>` |
| 1.0% |      16 | `PhaseChaitin::Split`                           | `<unknown>` |
| 1.0% |      16 | `PhaseChaitin::build_ifg_physical`              | `<unknown>` |
| 0.9% |      15 | `PhaseChaitin::elide_copy`                      | `<unknown>` |
| 0.8% |      13 | `LinearScanWalker::alloc_free_reg`              | `<unknown>` |
| 0.7% |      11 | `PhaseChaitin::gather_lrg_masks`                | `<unknown>` |
| 0.7% |      11 | `PhaseLive::compute`                            | `<unknown>` |
| 0.6% |      10 | `IntervalWalker::walk_to`                       | `<unknown>` |
| 0.6% |      10 | `PhaseIdealLoop::build_loop_late`               | `<unknown>` |
| 0.5% |       8 | `Compile::disconnect_useless_nodes`             | `<unknown>` |
| 0.5% |       8 | `LinearScanWalker::split_before_usage`          | `<unknown>` |
| 0.5% |       8 | `PhaseIdealLoop::Dominators`                    | `<unknown>` |
| 0.4% |       7 | `LinearScanWalker::free_collect_inactive_fixed` | `<unknown>` |
| 0.4% |       7 | `PhaseCFG::partial_latency_of_defs`             | `<unknown>` |
| 0.4% |       7 | `PhaseIdealLoop::build_loop_early`              | `<unknown>` |
| 0.4% |       7 | `PhaseIdealLoop::build_loop_late_post_work`     | `<unknown>` |
| 0.4% |       7 | `ciObjectFactory::get_metadata`                 | `<unknown>` |
| 0.4% |       6 | `Compile::identify_useful_nodes`                | `<unknown>` |
| 0.4% |       6 | `DebugInformationRecorder::describe_scope`      | `<unknown>` |
| 0.4% |       6 | `LIR_OpVisitState::visit`                       | `<unknown>` |

##### Ours

|    % | Samples | Function                 | Location                                                                                                           |
| ---: | ------: | ------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| 0.2% |       3 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils`                                                             |
| 0.1% |       2 | `analyzeMainLoop`        | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`                                                    |
| 0.1% |       2 | `getApplicability`       | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$ResolutionResult`                                          |
| 0.1% |       1 | `<clinit>`               | `org.jetbrains.kotlin.backend.jvm.lower.TypeOperatorLowering$WhenMappings`                                         |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.backend.jvm.codegen.LineNumberMapper`                                                        |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`                                                  |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.fir.expressions.impl.FirLiteralExpressionImpl`                                               |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$ResolutionResult`                                          |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue`                                                     |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector$TypeResolutionResult`                   |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.ir.expressions.IrConst`                                                                      |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression`                                                     |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.ir.types.IrTypeSubstitutor`                                                                  |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.kotlin.resolve.calls.inference.model.ConstraintSystemError`                                         |
| 0.1% |       1 | `<init>`                 | `org.jetbrains.org.objectweb.asm.tree.analysis.Frame`                                                              |
| 0.1% |       1 | `accept`                 | `org.jetbrains.kotlin.fir.FirLabel`                                                                                |
| 0.1% |       1 | `accept`                 | `org.jetbrains.kotlin.fir.expressions.FirReturnExpression`                                                         |
| 0.1% |       1 | `accept`                 | `org.jetbrains.kotlin.ir.expressions.IrThrow`                                                                      |
| 0.1% |       1 | `acceptChildren`         | `org.jetbrains.kotlin.fir.expressions.impl.FirWhenExpressionImpl`                                                  |

##### Standard library

|    % | Samples | Function                | Location                                                |
| ---: | ------: | ----------------------- | ------------------------------------------------------- |
| 0.4% |       7 | `getNode`               | `java.util.HashMap`                                     |
| 0.4% |       7 | `sanitizeStackTrace`    | `kotlin.jvm.internal.Intrinsics`                        |
| 0.2% |       4 | `checkNotNullParameter` | `kotlin.jvm.internal.Intrinsics`                        |
| 0.1% |       2 | `inflate`               | `java.util.zip.Inflater`                                |
| 0.1% |       2 | `nextNode`              | `java.util.HashMap$HashIterator`                        |
| 0.1% |       1 | `<init>`                | `java.lang.StringBuilder`                               |
| 0.1% |       1 | `<init>`                | `java.math.MutableBigInteger`                           |
| 0.1% |       1 | `<init>`                | `java.net.URI`                                          |
| 0.1% |       1 | `<init>`                | `java.net.URLClassLoader$2`                             |
| 0.1% |       1 | `<init>`                | `java.util.concurrent.locks.AbstractQueuedSynchronizer` |
| 0.1% |       1 | `<init>`                | `jdk.internal.org.objectweb.asm.SymbolTable`            |
| 0.1% |       1 | `<init>`                | `kotlin.coroutines.jvm.internal.ContinuationImpl`       |
| 0.1% |       1 | `add`                   | `java.util.ArrayList`                                   |
| 0.1% |       1 | `add`                   | `kotlin.collections.builders.SetBuilder`                |
| 0.1% |       1 | `checkAndAddEntry`      | `java.util.zip.ZipFile$Source`                          |
| 0.1% |       1 | `checkIsMutable`        | `kotlin.collections.builders.ListBuilder`               |
| 0.1% |       1 | `checkMethod`           | `java.lang.invoke.MethodHandles$Lookup`                 |
| 0.1% |       1 | `checkNotNull`          | `kotlin.jvm.internal.Intrinsics`                        |
| 0.1% |       1 | `copyOf`                | `java.util.Arrays`                                      |
| 0.1% |       1 | `decompress`            | `jdk.internal.jimage.ImageLocation`                     |

##### Garbage collector

|    % | Samples | Function                                                                                                                     | Location    |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 0.5% |       8 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
| 0.5% |       8 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                       | `<unknown>` |
| 0.4% |       7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                                     | `<unknown>` |
| 0.3% |       5 | `G1CardSet::add_card`                                                                                                        | `<unknown>` |
| 0.3% |       5 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
| 0.3% |       5 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `<unknown>` |
| 0.3% |       5 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                               | `<unknown>` |
| 0.2% |       4 | `G1CardSet::add_to_howl`                                                                                                     | `<unknown>` |
| 0.2% |       3 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                      | `<unknown>` |
| 0.1% |       2 | `G1CardSetHashTable::get_or_add`                                                                                             | `<unknown>` |
| 0.1% |       2 | `G1ConcurrentMark::mark_in_bitmap`                                                                                           | `<unknown>` |
| 0.1% |       2 | `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>`                | `<unknown>` |
| 0.1% |       1 | `G1CMBitMap::iterate`                                                                                                        | `<unknown>` |
| 0.1% |       1 | `G1CMTask::drain_global_stack`                                                                                               | `<unknown>` |
| 0.1% |       1 | `G1CardSet::add_to_container`                                                                                                | `<unknown>` |
| 0.1% |       1 | `G1ClearBitMapTask::G1ClearBitmapHRClosure::do_heap_region`                                                                  | `<unknown>` |
| 0.1% |       1 | `G1CodeRootSet::add`                                                                                                         | `<unknown>` |
| 0.1% |       1 | `G1PreBarrierStub::visit`                                                                                                    | `<unknown>` |
| 0.1% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                                            | `<unknown>` |
| 0.1% |       1 | `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>`                                                          | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      77 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      70 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      62 | `PlatformMonitor::wait` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 22.7% |       5 | `MemAllocator::allocate`                      | `<unknown>` |
| 13.6% |       3 | `MarkBitMap::do_clear`                        | `<unknown>` |
|  9.1% |       2 | `MethodLiveness::BasicBlock::get_liveness_at` | `<unknown>` |
|  9.1% |       2 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |
|  4.5% |       1 | `ConstMethod::allocate`                       | `<unknown>` |

##### `SymbolTable::do_lookup` (`<unknown>`)

|     % | Samples | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 50.0% |      10 | `SymbolTable::lookup_only`                     | `<unknown>` |
| 30.0% |       6 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |
| 20.0% |       4 | `SymbolTable::new_symbol`                      | `<unknown>` |

##### `tlv_get_addr` (`<unknown>`)

|     % | Samples | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 10.5% |       2 | `PhaseLive::compute`                           | `<unknown>` |
|  5.3% |       1 | `BlockBegin::BlockBegin`                       | `<unknown>` |
|  5.3% |       1 | `BlockList::iterate_forward`                   | `<unknown>` |
|  5.3% |       1 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |
|  5.3% |       1 | `Compilation::build_hir`                       | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 22.2% |       4 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |
| 22.2% |       4 | `PhaseIFG::SquareUp`               | `<unknown>` |
| 16.7% |       3 | `PhaseChaitin::Select`             | `<unknown>` |
| 11.1% |       2 | `PhaseLive::add_liveout`           | `<unknown>` |
|  5.6% |       1 | `PhaseChaitin::Simplify`           | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      16 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      16 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      15 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 92.9% |      13 | `InstanceKlass::uncached_lookup_method` | `<unknown>` |
|  7.1% |       1 | `InstanceKlass::find_method`            | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 64.3% |       9 | `WorkerThread::run`              | `<unknown>` |
| 14.3% |       2 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
| 14.3% |       2 | `WorkerThreads::run_task`        | `<unknown>` |
|  7.1% |       1 | `SafepointSynchronize::begin`    | `<unknown>` |

##### `LinearScanWalker::alloc_free_reg` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      13 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 91.7% |      11 | `DebugInformationRecorder::describe_scope`         | `<unknown>` |
|  8.3% |       1 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      11 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseLive::compute` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      11 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 90.0% |       9 | `IntervalWalker::walk_to`        | `<unknown>` |
| 10.0% |       1 | `LinearScan::allocate_registers` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      10 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `inflate` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      10 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `Dictionary::find` (`<unknown>`)

|     % | Samples | Caller                                                       | Location    |
| ----: | ------: | ------------------------------------------------------------ | ----------- |
| 66.7% |       6 | `SystemDictionary::resolve_instance_class_or_null`           | `<unknown>` |
| 33.3% |       3 | `SystemDictionary::find_constrained_instance_or_array_klass` | `<unknown>` |

##### `swtch_pri` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                                                                                                                                                                                                           | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 55.6% |       5 | `bool ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::internal_insert_get<G1CodeRootSetHashTable::HashTableLookUp, bool ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::insert<G1CodeRootSetHashTable::HashTableLookUp>(Thread*, G1CodeRootSetHashTable::HashTableLookUp&, nmethod* const&, bool*, bool*)::NOP>` | `<unknown>` |
| 44.4% |       4 | `TaskTerminator::offer_termination`                                                                                                                                                                                                                                                                                                              | `<unknown>` |

##### `CodeCache::make_marked_nmethods_deoptimized` (`<unknown>`)

|      % | Samples | Caller                                  | Location    |
| -----: | ------: | --------------------------------------- | ----------- |
| 100.0% |       8 | `Deoptimization::deoptimize_all_marked` | `<unknown>` |

##### `bsearch` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       8 | `encoding_for_logical_immediate` | `<unknown>` |

##### `inflate_table` (`<unknown>`)

|      % | Samples | Caller    | Location    |
| -----: | ------: | --------- | ----------- |
| 100.0% |       8 | `inflate` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                                           | Location                                                  |
| ----: | ------: | ------------------------------------------------ | --------------------------------------------------------- |
| 25.0% |       2 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>`                                               |
| 12.5% |       1 | `<clinit>`                                       | `org.jetbrains.kotlin.fir.analysis.diagnostics.FirErrors` |
| 12.5% |       1 | `JVM_Clone`                                      | `<unknown>`                                               |
| 12.5% |       1 | `JVM_IsArrayClass`                               | `<unknown>`                                               |
| 12.5% |       1 | `Runtime1::counter_overflow`                     | `<unknown>`                                               |

##### `vmSymbols::find_sid` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       8 | `ciObjectFactory::get_symbol` | `<unknown>` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|     % | Samples | Caller                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 87.5% |       7 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
| 12.5% |       1 | `PhaseCCP::transform`                    | `<unknown>` |

##### `LinearScanWalker::split_before_usage` (`<unknown>`)

|     % | Samples | Caller                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 62.5% |       5 | `LinearScanWalker::alloc_free_reg`           | `<unknown>` |
| 37.5% |       3 | `LinearScanWalker::split_and_spill_interval` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       8 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|     % | Samples | Caller                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 87.5% |       7 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |
| 12.5% |       1 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |       8 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `fwd_copy_again` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       7 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_fixed` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       7 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `PhaseCFG::partial_latency_of_defs` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       7 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 42.9% |       3 | `ciBytecodeStream::get_method`  | `<unknown>` |
| 28.6% |       2 | `ciMethod::ensure_method_data`  | `<unknown>` |
| 14.3% |       1 | `ciEnv::get_method_from_handle` | `<unknown>` |
| 14.3% |       1 | `ciMethod::method_data`         | `<unknown>` |

##### `getNode` (`java.util.HashMap`)

|     % | Samples | Caller | Location                  |
| ----: | ------: | ------ | ------------------------- |
| 85.7% |       6 | `get`  | `java.util.HashMap`       |
| 14.3% |       1 | `get`  | `java.util.LinkedHashMap` |

##### `sanitizeStackTrace` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller                    | Location                         |
| -----: | ------: | ------------------------- | -------------------------------- |
| 100.0% |       7 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Caller                                                                             | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 57.1% |       4 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |
| 42.9% |       3 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`  | `<unknown>` |

##### `SymbolTable::lookup_only` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       6 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `sys_icache_invalidate` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 33.3% |       2 | `nmethod::oops_do_process_weak`  | `<unknown>` |
| 16.7% |       1 | `CodeBuffer::copy_code_to`       | `<unknown>` |
| 16.7% |       1 | `CompiledIC::set_to_megamorphic` | `<unknown>` |
| 16.7% |       1 | `ICStub::finalize`               | `<unknown>` |
| 16.7% |       1 | `nmethod::nmethod`               | `<unknown>` |

##### `Compile::identify_useful_nodes` (`<unknown>`)

|     % | Samples | Caller                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 66.7% |       4 | `PhaseRemoveUseless::PhaseRemoveUseless`      | `<unknown>` |
| 33.3% |       2 | `Matcher::specialize_generic_vector_operands` | `<unknown>` |

##### `DebugInformationRecorder::describe_scope` (`<unknown>`)

|     % | Samples | Caller                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 50.0% |       3 | `IRScopeDebugInfo::record_debug_info`            | `<unknown>` |
| 33.3% |       2 | `NonSafepointEmitter::emit_non_safepoint`        | `<unknown>` |
| 16.7% |       1 | `LIR_Assembler::record_non_safepoint_debug_info` | `<unknown>` |

##### `LIR_OpVisitState::visit` (`<unknown>`)

|     % | Samples | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 66.7% |       4 | `LinearScan::assign_reg_num`          | `<unknown>` |
| 16.7% |       1 | `LinearScan::build_intervals`         | `<unknown>` |
| 16.7% |       1 | `LinearScan::compute_local_live_sets` | `<unknown>` |

##### `G1CardSet::add_card` (`<unknown>`)

|      % | Samples | Caller                                                                                                 | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       5 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       5 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|     % | Samples | Caller                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 40.0% |       2 | `G1ParScanThreadState::steal_and_trim_queue` | `<unknown>` |
| 40.0% |       2 | `G1ScanHRForRegionClosure::scan_memregion`   | `<unknown>` |
| 20.0% |       1 | `G1ParEvacuateFollowersClosure::do_void`     | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       5 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller                    | Location                                                               |
| ----: | ------: | ------------------------- | ---------------------------------------------------------------------- |
| 25.0% |       1 | `checkAndCommitReportsOn` | `org.jetbrains.kotlin.diagnostics.impl.PendingDiagnosticsReporterImpl` |
| 25.0% |       1 | `firstOrNull`             | `kotlin.collections.CollectionsKt___CollectionsKt`                     |
| 25.0% |       1 | `get`                     | `org.jetbrains.kotlin.fir.declarations.impl.FirDeclarationStatusImpl`  |
| 25.0% |       1 | `getChildren`             | `org.jetbrains.kotlin.util.LightTreeUtilsKt`                           |

##### `G1CardSet::add_to_howl` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       4 | `G1CardSet::add_card` | `<unknown>` |

##### `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`)

|      % | Samples | Caller           | Location                                               |
| -----: | ------: | ---------------- | ------------------------------------------------------ |
| 100.0% |       3 | `preloadClasses` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|     % | Samples | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 66.7% |       2 | `G1ConcurrentMark::scan_root_region` | `<unknown>` |
| 33.3% |       1 | `G1CMRootRegionScanTask::work`       | `<unknown>` |

##### `analyzeMainLoop` (`org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`)

|      % | Samples | Caller    | Location                                                        |
| -----: | ------: | --------- | --------------------------------------------------------------- |
| 100.0% |       2 | `analyze` | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer` |

##### `getApplicability` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$ResolutionResult`)

|      % | Samples | Caller                          | Location                                                 |
| -----: | ------: | ------------------------------- | -------------------------------------------------------- |
| 100.0% |       2 | `resolveCallAndSelectCandidate` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `inflate` (`java.util.zip.Inflater`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |       2 | `read` | `java.util.zip.InflaterInputStream` |

##### `nextNode` (`java.util.HashMap$HashIterator`)

|      % | Samples | Caller | Location                          |
| -----: | ------: | ------ | --------------------------------- |
| 100.0% |       2 | `next` | `java.util.HashMap$ValueIterator` |

##### `G1CardSetHashTable::get_or_add` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       2 | `G1CardSet::add_card` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       2 | `G1CMTask::make_reference_grey` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |       2 | `G1CMObjArrayProcessor::process_slice` | `<unknown>` |

##### `<clinit>` (`org.jetbrains.kotlin.backend.jvm.lower.TypeOperatorLowering$WhenMappings`)

|      % | Samples | Caller              | Location                                                      |
| -----: | ------: | ------------------- | ------------------------------------------------------------- |
| 100.0% |       1 | `visitTypeOperator` | `org.jetbrains.kotlin.backend.jvm.lower.TypeOperatorLowering` |

##### `<init>` (`org.jetbrains.kotlin.backend.jvm.codegen.LineNumberMapper`)

|      % | Samples | Caller   | Location                                                     |
| -----: | ------: | -------- | ------------------------------------------------------------ |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen` |

##### `<init>` (`org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`)

|      % | Samples | Caller   | Location                                                          |
| -----: | ------: | -------- | ----------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl` |

##### `<init>` (`org.jetbrains.kotlin.fir.expressions.impl.FirLiteralExpressionImpl`)

|      % | Samples | Caller   | Location                                                             |
| -----: | ------: | -------- | -------------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.expressions.impl.FirLiteralExpressionImpl` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$ResolutionResult`)

|      % | Samples | Caller              | Location                                                 |
| -----: | ------: | ------------------- | -------------------------------------------------------- |
| 100.0% |       1 | `collectCandidates` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue`)

|      % | Samples | Caller   | Location                                                       |
| -----: | ------: | -------- | -------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector$TypeResolutionResult`)

|      % | Samples | Caller   | Location                                                                                         |
| -----: | ------: | -------- | ------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector$TypeResolutionResult` |

##### `<init>` (`org.jetbrains.kotlin.ir.expressions.IrConst`)

|      % | Samples | Caller   | Location                                               |
| -----: | ------: | -------- | ------------------------------------------------------ |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.ir.expressions.impl.IrConstImpl` |

##### `<init>` (`org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression`)

|      % | Samples | Caller   | Location                                                         |
| -----: | ------: | -------- | ---------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.ir.expressions.IrFunctionAccessExpression` |

##### `<init>` (`org.jetbrains.kotlin.ir.types.IrTypeSubstitutor`)

|      % | Samples | Caller   | Location                                          |
| -----: | ------: | -------- | ------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.ir.types.IrTypeSubstitutor` |

##### `<init>` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector`)

|      % | Samples | Caller                        | Location                                                                     |
| -----: | ------: | ----------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |       1 | `addInitialSubtypeConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `<init>` (`org.jetbrains.kotlin.resolve.calls.inference.model.ConstraintSystemError`)

|      % | Samples | Caller   | Location                                                                |
| -----: | ------: | -------- | ----------------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintError` |

##### `<init>` (`org.jetbrains.org.objectweb.asm.tree.analysis.Frame`)

|      % | Samples | Caller            | Location                                                              |
| -----: | ------: | ----------------- | --------------------------------------------------------------------- |
| 100.0% |       1 | `_init_$lambda$0` | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer` |

##### `accept` (`org.jetbrains.kotlin.fir.FirLabel`)

|      % | Samples | Caller           | Location                                                              |
| -----: | ------: | ---------------- | --------------------------------------------------------------------- |
| 100.0% |       1 | `acceptChildren` | `org.jetbrains.kotlin.fir.declarations.impl.FirAnonymousFunctionImpl` |

##### `accept` (`org.jetbrains.kotlin.fir.expressions.FirReturnExpression`)

|      % | Samples | Caller           | Location                                                 |
| -----: | ------: | ---------------- | -------------------------------------------------------- |
| 100.0% |       1 | `acceptChildren` | `org.jetbrains.kotlin.fir.expressions.impl.FirBlockImpl` |

##### `accept` (`org.jetbrains.kotlin.ir.expressions.IrThrow`)

|      % | Samples | Caller           | Location                                                    |
| -----: | ------: | ---------------- | ----------------------------------------------------------- |
| 100.0% |       1 | `acceptChildren` | `org.jetbrains.kotlin.ir.expressions.IrContainerExpression` |

##### `acceptChildren` (`org.jetbrains.kotlin.fir.expressions.impl.FirWhenExpressionImpl`)

|      % | Samples | Caller                | Location                                                                          |
| -----: | ------: | --------------------- | --------------------------------------------------------------------------------- |
| 100.0% |       1 | `visitNestedElements` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `<init>` (`java.lang.StringBuilder`)

|      % | Samples | Caller               | Location                                                 |
| -----: | ------: | -------------------- | -------------------------------------------------------- |
| 100.0% |       1 | `getInlineScopeInfo` | `org.jetbrains.kotlin.codegen.inline.InlineScopeUtilsKt` |

##### `<init>` (`java.math.MutableBigInteger`)

|      % | Samples | Caller          | Location               |
| -----: | ------: | --------------- | ---------------------- |
| 100.0% |       1 | `smallToString` | `java.math.BigInteger` |

##### `<init>` (`java.net.URI`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `[break_stack_range]` | `<unknown>` |

##### `<init>` (`java.net.URLClassLoader$2`)

|      % | Samples | Caller         | Location                  |
| -----: | ------: | -------------- | ------------------------- |
| 100.0% |       1 | `findResource` | `java.net.URLClassLoader` |

##### `<init>` (`java.util.concurrent.locks.AbstractQueuedSynchronizer`)

|      % | Samples | Caller   | Location                                        |
| -----: | ------: | -------- | ----------------------------------------------- |
| 100.0% |       1 | `<init>` | `java.util.concurrent.locks.ReentrantLock$Sync` |

##### `<init>` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|      % | Samples | Caller   | Location                                     |
| -----: | ------: | -------- | -------------------------------------------- |
| 100.0% |       1 | `<init>` | `jdk.internal.org.objectweb.asm.ClassWriter` |

##### `<init>` (`kotlin.coroutines.jvm.internal.ContinuationImpl`)

|      % | Samples | Caller   | Location                                       |
| -----: | ------: | -------- | ---------------------------------------------- |
| 100.0% |       1 | `<init>` | `kotlin.coroutines.jvm.internal.SuspendLambda` |

##### `add` (`java.util.ArrayList`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       1 | `add`  | `java.util.ArrayList` |

##### `add` (`kotlin.collections.builders.SetBuilder`)

|      % | Samples | Caller                                                              | Location                                                        |
| -----: | ------: | ------------------------------------------------------------------- | --------------------------------------------------------------- |
| 100.0% |       1 | `extractAllContainingTypeVariablesNoCaptureTypeProcessing$lambda$0` | `org.jetbrains.kotlin.resolve.calls.inference.InferenceUtilsKt` |

##### `checkAndAddEntry` (`java.util.zip.ZipFile$Source`)

|      % | Samples | Caller    | Location                       |
| -----: | ------: | --------- | ------------------------------ |
| 100.0% |       1 | `initCEN` | `java.util.zip.ZipFile$Source` |

##### `checkIsMutable` (`kotlin.collections.builders.ListBuilder`)

|      % | Samples | Caller | Location                                  |
| -----: | ------: | ------ | ----------------------------------------- |
| 100.0% |       1 | `add`  | `kotlin.collections.builders.ListBuilder` |

##### `checkMethod` (`java.lang.invoke.MethodHandles$Lookup`)

|      % | Samples | Caller                  | Location                                |
| -----: | ------: | ----------------------- | --------------------------------------- |
| 100.0% |       1 | `getDirectMethodCommon` | `java.lang.invoke.MethodHandles$Lookup` |

##### `checkNotNull` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller      | Location                                                           |
| -----: | ------: | ----------- | ------------------------------------------------------------------ |
| 100.0% |       1 | `transform` | `org.jetbrains.kotlin.fir.expressions.FirPropertyAccessExpression` |

##### `copyOf` (`java.util.Arrays`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       1 | `copyOf` | `java.util.Arrays` |

##### `decompress` (`jdk.internal.jimage.ImageLocation`)

|      % | Samples | Caller          | Location                               |
| -----: | ------: | --------------- | -------------------------------------- |
| 100.0% |       1 | `getAttributes` | `jdk.internal.jimage.BasicImageReader` |

##### `G1CMBitMap::iterate` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |       1 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CMTask::drain_global_stack` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `G1CMBitMap::iterate` | `<unknown>` |

##### `G1CardSet::add_to_container` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `G1CardSet::add_card` | `<unknown>` |

##### `G1ClearBitMapTask::G1ClearBitmapHRClosure::do_heap_region` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       1 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1CodeRootSet::add` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       1 | `nmethod::oops_do` | `<unknown>` |

##### `G1PreBarrierStub::visit` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       1 | `LinearScan::compute_local_live_sets` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|      % | Samples | Caller                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `ClassLoaderData::oops_do` | `<unknown>` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                   | Location                                                |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 66.3% |   1,108 | `_pthread_start`                           | `<unknown>`                                             |
| 66.3% |   1,108 | `thread_start`                             | `<unknown>`                                             |
| 66.2% |   1,107 | `thread_native_entry`                      | `<unknown>`                                             |
| 66.1% |   1,106 | `Thread::call_run`                         | `<unknown>`                                             |
| 57.8% |     966 | `JavaThread::thread_main_inner`            | `<unknown>`                                             |
| 57.4% |     959 | `CompileBroker::compiler_thread_loop`      | `<unknown>`                                             |
| 54.8% |     916 | `CompileBroker::invoke_compiler_on_method` | `<unknown>`                                             |
| 37.3% |     624 | `C2Compiler::compile_method`               | `<unknown>`                                             |
| 37.1% |     621 | `Compile::Compile`                         | `<unknown>`                                             |
| 32.8% |     548 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`             |
| 32.8% |     548 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`             |
| 24.9% |     417 | `invoke`                                   | `java.lang.reflect.Method`                              |
| 24.9% |     417 | `invoke`                                   | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 24.9% |     417 | `invokeImpl`                               | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 24.9% |     416 | `invoke`                                   | `java.lang.invoke.LambdaForm$MH.0x000000e001009400`     |
| 24.9% |     416 | `invokeExact_MT`                           | `java.lang.invoke.Invokers$Holder`                      |
| 24.9% |     416 | `invokeStatic`                             | `java.lang.invoke.LambdaForm$DMH.0x000000e001008000`    |
| 24.9% |     416 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
| 24.9% |     416 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`  |
| 24.8% |     415 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                        | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 66.3% |   1,108 | `_pthread_start`                                | `<unknown>` |
| 66.3% |   1,108 | `thread_start`                                  | `<unknown>` |
| 66.2% |   1,107 | `thread_native_entry`                           | `<unknown>` |
| 66.1% |   1,106 | `Thread::call_run`                              | `<unknown>` |
| 57.8% |     966 | `JavaThread::thread_main_inner`                 | `<unknown>` |
| 16.3% |     272 | `Compiler::compile_method`                      | `<unknown>` |
|  6.8% |     114 | `WorkerThread::run`                             | `<unknown>` |
|  5.5% |      92 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |
|  5.1% |      86 | `Parse::Parse`                                  | `<unknown>` |
|  5.1% |      86 | `ParseGenerator::generate`                      | `<unknown>` |
|  5.0% |      84 | `Parse::do_all_blocks`                          | `<unknown>` |
|  5.0% |      83 | `Parse::do_one_block`                           | `<unknown>` |
|  4.8% |      80 | `IR::IR`                                        | `<unknown>` |
|  4.8% |      80 | `IRScope::IRScope`                              | `<unknown>` |
|  4.6% |      77 | `__psynch_mutexwait`                            | `<unknown>` |
|  4.6% |      77 | `_pthread_mutex_firstfit_lock_slow`             | `<unknown>` |
|  4.4% |      73 | `JVM_DefineClassWithSource`                     | `<unknown>` |
|  4.4% |      73 | `Java_java_lang_ClassLoader_defineClass1`       | `<unknown>` |
|  4.4% |      73 | `jvm_define_class_common`                       | `<unknown>` |
|  4.3% |      72 | `PlatformMonitor::wait`                         | `<unknown>` |

##### Compiler

|     % | Samples | Function                                    | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 57.4% |     959 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
| 54.8% |     916 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
| 37.3% |     624 | `C2Compiler::compile_method`                | `<unknown>` |
| 37.1% |     621 | `Compile::Compile`                          | `<unknown>` |
| 18.7% |     313 | `Compile::Code_Gen`                         | `<unknown>` |
| 16.2% |     271 | `Compilation::Compilation`                  | `<unknown>` |
| 16.1% |     270 | `Compilation::compile_method`               | `<unknown>` |
| 15.0% |     250 | `Compilation::compile_java_method`          | `<unknown>` |
| 12.2% |     204 | `Compile::Optimize`                         | `<unknown>` |
|  9.8% |     164 | `PhaseChaitin::Register_Allocate`           | `<unknown>` |
|  6.9% |     115 | `PhaseIdealLoop::optimize`                  | `<unknown>` |
|  6.1% |     102 | `Compilation::build_hir`                    | `<unknown>` |
|  6.0% |     100 | `Compilation::emit_lir`                     | `<unknown>` |
|  5.9% |      98 | `PhaseIdealLoop::PhaseIdealLoop`            | `<unknown>` |
|  5.8% |      97 | `PhaseIdealLoop::build_and_optimize`        | `<unknown>` |
|  5.0% |      83 | `LinearScan::do_linear_scan`                | `<unknown>` |
|  4.8% |      80 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
|  4.5% |      75 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
|  4.4% |      73 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|  3.6% |      61 | `GraphBuilder::invoke`                      | `<unknown>` |

##### Ours

|     % | Samples | Function                                   | Location                                                         |
| ----: | ------: | ------------------------------------------ | ---------------------------------------------------------------- |
| 32.8% |     548 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`                      |
| 32.8% |     548 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`                      |
| 24.9% |     416 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                     |
| 24.9% |     416 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`           |
| 24.8% |     415 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 24.8% |     414 | `doMainNoExit$default`                     | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 24.7% |     413 | `doMainNoExit`                             | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 24.7% |     413 | `exec`                                     | `org.jetbrains.kotlin.cli.common.CLICompiler`                    |
| 23.6% |     394 | `doExecutePhased`                          | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                     |
| 23.6% |     394 | `execImpl`                                 | `org.jetbrains.kotlin.cli.common.CLICompiler`                    |
| 23.4% |     392 | `execute`                                  | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 23.4% |     392 | `executeAndReturnPipeLineArtifact`         | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 23.4% |     392 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 23.4% |     392 | `runPhasedPipeline`                        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 23.2% |     388 | `invoke`                                   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`      |
| 23.2% |     388 | `invoke`                                   | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`          |
| 23.2% |     388 | `invokeToplevel`                           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`             |
| 23.2% |     388 | `phaseBody`                                | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
| 16.4% |     274 | `executePhase`                             | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
| 11.4% |     191 | `resolveAndCheckFir`                       | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |

##### Standard library

|     % | Samples | Function                               | Location                                              |
| ----: | ------: | -------------------------------------- | ----------------------------------------------------- |
| 24.9% |     417 | `invoke`                               | `java.lang.reflect.Method`                            |
| 24.9% |     417 | `invoke`                               | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 24.9% |     417 | `invokeImpl`                           | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 24.9% |     416 | `invoke`                               | `java.lang.invoke.LambdaForm$MH.0x000000e001009400`   |
| 24.9% |     416 | `invokeExact_MT`                       | `java.lang.invoke.Invokers$Holder`                    |
| 24.9% |     416 | `invokeStatic`                         | `java.lang.invoke.LambdaForm$DMH.0x000000e001008000`  |
|  5.8% |      97 | `read`                                 | `java.io.FilterInputStream`                           |
|  5.8% |      97 | `read`                                 | `java.util.zip.InflaterInputStream`                   |
|  5.8% |      97 | `read`                                 | `java.util.zip.ZipInputStream`                        |
|  5.7% |      95 | `inflate`                              | `java.util.zip.Inflater`                              |
|  5.6% |      93 | `inflateBytesBytes`                    | `java.util.zip.Inflater`                              |
|  5.2% |      87 | `loadClass`                            | `java.lang.ClassLoader`                               |
|  4.6% |      77 | `defineClass`                          | `java.lang.ClassLoader`                               |
|  4.5% |      75 | `defineClass1`                         | `java.lang.ClassLoader`                               |
|  3.1% |      52 | `resumeWith`                           | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |
|  1.6% |      26 | `getValue`                             | `kotlin.SynchronizedLazyImpl`                         |
|  1.0% |      17 | `getValue`                             | `kotlin.UnsafeLazyImpl`                               |
|  1.0% |      16 | `getValue`                             | `kotlin.SafePublicationLazyImpl`                      |
|  0.7% |      12 | `accessor$DescriptorKProperty$lambda0` | `kotlin.reflect.jvm.internal.DescriptorKProperty`     |
|  0.7% |      12 | `accessor$DescriptorKProperty$lambda1` | `kotlin.reflect.jvm.internal.DescriptorKProperty`     |

##### Garbage collector

|    % | Samples | Function                                                                                               | Location    |
| ---: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 3.2% |      54 | `G1EvacuateRegionsBaseTask::work`                                                                      | `<unknown>` |
| 2.3% |      38 | `G1EvacuateRegionsTask::evacuate_live_objects`                                                         | `<unknown>` |
| 2.3% |      38 | `G1ParEvacuateFollowersClosure::do_void`                                                               | `<unknown>` |
| 2.0% |      33 | `HeapRegionManager::par_iterate`                                                                       | `<unknown>` |
| 1.7% |      29 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region`                     | `<unknown>` |
| 1.7% |      29 | `G1RebuildRSAndScrubTask::work`                                                                        | `<unknown>` |
| 1.7% |      28 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                               | `<unknown>` |
| 1.5% |      25 | `G1ParScanThreadState::trim_queue_to_threshold`                                                        | `<unknown>` |
| 1.4% |      23 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                      | `<unknown>` |
| 1.3% |      21 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| 1.1% |      18 | `G1ParScanThreadState::steal_and_trim_queue`                                                           | `<unknown>` |
| 1.0% |      17 | `G1ParEvacuateFollowersClosure::offer_termination`                                                     | `<unknown>` |
| 0.8% |      14 | `G1CMConcurrentMarkingTask::work`                                                                      | `<unknown>` |
| 0.8% |      14 | `G1CMTask::do_marking_step`                                                                            | `<unknown>` |
| 0.8% |      13 | `G1CardSet::add_card`                                                                                  | `<unknown>` |
| 0.7% |      12 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                      | `<unknown>` |
| 0.6% |      10 | `void G1CMTask::process_grey_task_entry<true>`                                                         | `<unknown>` |
| 0.5% |       9 | `G1CodeBlobClosure::do_code_blob`                                                                      | `<unknown>` |
| 0.5% |       9 | `G1CodeRootSet::nmethods_do`                                                                           | `<unknown>` |
| 0.5% |       9 | `G1CollectedHeap::par_iterate_regions_array`                                                           | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |   1,108 | `thread_start` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |   1,107 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |   1,106 | `thread_native_entry` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     966 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     959 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     916 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |     624 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Caller                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 99.8% |     620 | `C2Compiler::compile_method` | `<unknown>` |
|  0.2% |       1 | `OptoRuntime::generate_stub` | `<unknown>` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     548 | `main` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `invoke` (`java.lang.reflect.Method`)

|     % | Samples | Caller                   | Location                                    |
| ----: | ------: | ------------------------ | ------------------------------------------- |
| 99.8% |     416 | `run`                    | `org.jetbrains.kotlin.preloading.Preloader` |
|  0.2% |       1 | `getEnumConstantsShared` | `java.lang.Class`                           |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |     417 | `invoke` | `java.lang.reflect.Method` |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller   | Location                                          |
| -----: | ------: | -------- | ------------------------------------------------- |
| 100.0% |     417 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x000000e001009400`)

|      % | Samples | Caller           | Location                           |
| -----: | ------: | ---------------- | ---------------------------------- |
| 100.0% |     416 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Caller       | Location                                          |
| -----: | ------: | ------------ | ------------------------------------------------- |
| 100.0% |     416 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|   2.2% |       9 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`         |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x000000e001008000`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |     416 | `invoke` | `java.lang.invoke.LambdaForm$MH.0x000000e001009400` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     416 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000e001008000` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|      % | Samples | Caller | Location                                     |
| -----: | ------: | ------ | -------------------------------------------- |
| 100.0% |     416 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMain` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     415 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `doMainNoExit$default` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller   | Location                                                |
| -----: | ------: | -------- | ------------------------------------------------------- |
| 100.0% |     414 | `doMain` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller                 | Location                                                |
| -----: | ------: | ---------------------- | ------------------------------------------------------- |
| 100.0% |     413 | `doMainNoExit$default` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller         | Location                                                |
| -----: | ------: | -------------- | ------------------------------------------------------- |
| 100.0% |     413 | `doMainNoExit` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
| 100.0% |     413 | `exec`         | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `doExecutePhased` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller            | Location                                      |
| -----: | ------: | ----------------- | --------------------------------------------- |
| 100.0% |     394 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`  |
| 100.0% |     394 | `execImpl`        | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execImpl` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller | Location                                      |
| -----: | ------: | ------ | --------------------------------------------- |
| 100.0% |     394 | `exec` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execute` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller            | Location                                     |
| -----: | ------: | ----------------- | -------------------------------------------- |
| 100.0% |     392 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |     392 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller    | Location                                                |
| -----: | ------: | --------- | ------------------------------------------------------- |
| 100.0% |     392 | `execute` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `runPhasedPipeline` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                             | Location                                                |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 100.0% |     392 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Caller           | Location                                             |
| -----: | ------: | ---------------- | ---------------------------------------------------- |
| 100.0% |     388 | `invokeToplevel` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Caller     | Location                                                          |
| -----: | ------: | ---------- | ----------------------------------------------------------------- |
| 100.0% |     388 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
|   4.9% |      19 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
|   1.3% |       5 | `runPhase` | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |

##### `invokeToplevel` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Caller              | Location                                                |
| -----: | ------: | ------------------- | ------------------------------------------------------- |
| 100.0% |     388 | `runPhasedPipeline` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `phaseBody` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|      % | Samples | Caller      | Location                                                |
| -----: | ------: | ----------- | ------------------------------------------------------- |
| 100.0% |     388 | `invoke`    | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |
| 100.0% |     388 | `phaseBody` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`       |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     313 | `Compile::Compile` | `<unknown>` |

##### `executePhase` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`)

|      % | Samples | Caller         | Location                                                         |
| -----: | ------: | -------------- | ---------------------------------------------------------------- |
| 100.0% |     274 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
| 100.0% |     274 | `phaseBody`    | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |     272 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     271 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     270 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |     250 | `Compilation::compile_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     204 | `Compile::Compile` | `<unknown>` |

##### `resolveAndCheckFir` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`)

|      % | Samples | Caller         | Location                                                         |
| -----: | ------: | -------------- | ---------------------------------------------------------------- |
| 100.0% |     191 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |     164 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 60.0% |      69 | `Compile::Optimize`       | `<unknown>` |
| 40.0% |      46 | `Compile::optimize_loops` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     114 | `Thread::call_run` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |     102 | `Compilation::compile_java_method` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |     100 | `Compilation::compile_java_method` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      98 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      97 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `read` (`java.io.FilterInputStream`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |      97 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
|   3.1% |       3 | `read`                   | `java.io.PushbackInputStream`                          |

##### `read` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Caller     | Location                       |
| ----: | ------: | ---------- | ------------------------------ |
| 96.9% |      94 | `read`     | `java.util.zip.ZipInputStream` |
|  3.1% |       3 | `getBytes` | `jdk.internal.loader.Resource` |

##### `read` (`java.util.zip.ZipInputStream`)

|      % | Samples | Caller | Location                    |
| -----: | ------: | ------ | --------------------------- |
| 100.0% |      97 | `read` | `java.io.FilterInputStream` |

##### `inflate` (`java.util.zip.Inflater`)

|     % | Samples | Caller                         | Location                                                          |
| ----: | ------: | ------------------------------ | ----------------------------------------------------------------- |
| 95.8% |      91 | `read`                         | `java.util.zip.InflaterInputStream`                               |
|  4.2% |       4 | `contentsToByteArray$lambda$0` | `org.jetbrains.kotlin.cli.jvm.compiler.jarfs.ZipImplementationKt` |
|  4.2% |       4 | `inflate`                      | `java.util.zip.Inflater`                                          |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

|      % | Samples | Caller    | Location                 |
| -----: | ------: | --------- | ------------------------ |
| 100.0% |      93 | `inflate` | `java.util.zip.Inflater` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|      % | Samples | Caller              | Location                 |
| -----: | ------: | ------------------- | ------------------------ |
| 100.0% |      92 | `inflateBytesBytes` | `java.util.zip.Inflater` |

##### `loadClass` (`java.lang.ClassLoader`)

|     % | Samples | Caller        | Location                                                                                                |
| ----: | ------: | ------------- | ------------------------------------------------------------------------------------------------------- |
| 93.1% |      81 | `loadClass`   | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                                                |
|  2.3% |       2 | `forName0`    | `java.lang.Class`                                                                                       |
|  2.3% |       2 | `loadClass`   | `java.lang.ClassLoader`                                                                                 |
|  1.1% |       1 | `<clinit>`    | `org.jetbrains.kotlin.scripting.compiler.plugin.services.FirScriptResolutionConfigurationExtensionImpl` |
|  1.1% |       1 | `getResource` | `jdk.internal.jimage.BasicImageReader`                                                                  |

##### `Parse::Parse` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      86 | `ParseGenerator::generate` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 97.7% |      84 | `Compile::Compile`                     | `<unknown>` |
| 53.5% |      46 | `PredictedCallGenerator::generate`     | `<unknown>` |
| 39.5% |      34 | `Parse::do_call`                       | `<unknown>` |
|  1.2% |       1 | `CallGenerator::do_late_inline_helper` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      84 | `Parse::Parse` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |      83 | `Parse::do_all_blocks` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      83 | `Compilation::emit_lir` | `<unknown>` |

##### `IR::IR` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      80 | `Compilation::build_hir` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      80 | `IR::IR`                   | `<unknown>` |
|   1.3% |       1 | `GraphBuilder::push_scope` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      80 | `IRScope::IRScope` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      77 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

|     % | Samples | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 45.5% |      35 | `Mutex::lock`                         | `<unknown>` |
| 33.8% |      26 | `ThreadCritical::ThreadCritical`      | `<unknown>` |
| 11.7% |       9 | `_pthread_cond_wait`                  | `<unknown>` |
|  9.1% |       7 | `Mutex::lock_without_safepoint_check` | `<unknown>` |

##### `defineClass` (`java.lang.ClassLoader`)

|      % | Samples | Caller        | Location                                                 |
| -----: | ------: | ------------- | -------------------------------------------------------- |
| 100.0% |      77 | `defineClass` | `java.lang.ClassLoader`                                  |
| 100.0% |      77 | `findClass`   | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      75 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
|  53.3% |      40 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `defineClass1` (`java.lang.ClassLoader`)

|      % | Samples | Caller        | Location                |
| -----: | ------: | ------------- | ----------------------- |
| 100.0% |      75 | `defineClass` | `java.lang.ClassLoader` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|      % | Samples | Caller                                    | Location    |
| -----: | ------: | ----------------------------------------- | ----------- |
| 100.0% |      73 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|      % | Samples | Caller         | Location                |
| -----: | ------: | -------------- | ----------------------- |
| 100.0% |      73 | `defineClass1` | `java.lang.ClassLoader` |

##### `jvm_define_class_common` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      73 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      73 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 56.9% |      41 | `Monitor::wait`                         | `<unknown>` |
| 43.1% |      31 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      61 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      54 | `WorkerThread::run` | `<unknown>` |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Caller             | Location                                                              |
| ----: | ------: | ------------------ | --------------------------------------------------------------------- |
| 94.2% |      49 | `resumeTask`       | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`    |
| 44.2% |      23 | `processCandidate` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |
|  3.8% |       2 | `run`              | `kotlinx.coroutines.DispatchedTask`                                   |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      38 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |      38 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 87.9% |      29 | `G1RebuildRSAndScrubTask::work` | `<unknown>` |
| 12.1% |       4 | `G1ClearBitMapTask::work`       | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      29 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      29 | `WorkerThread::run` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Caller                                                                             | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 78.6% |      22 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`  | `<unknown>` |
| 21.4% |       6 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Caller                         | Location                                                                 |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------------ |
| 23.1% |       6 | `getSuperTypeRefs`             | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass`                |
| 19.2% |       5 | `getMyChildren`                | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile`                |
| 11.5% |       3 | `getInstance`                  | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$Companion`                |
|  7.7% |       2 | `getDefaultPerformanceManager` | `org.jetbrains.kotlin.cli.common.CLICompiler`                            |
|  7.7% |       2 | `getMAP`                       | `org.jetbrains.kotlin.fir.analysis.diagnostics.FirErrorsDefaultMessages` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|     % | Samples | Caller                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 68.0% |      17 | `G1ParScanThreadState::steal_and_trim_queue` | `<unknown>` |
| 20.0% |       5 | `G1ScanHRForRegionClosure::scan_memregion`   | `<unknown>` |
| 12.0% |       3 | `G1ParEvacuateFollowersClosure::do_void`     | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|      % | Samples | Caller                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |      23 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |      21 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |      18 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|     % | Samples | Caller                                                 | Location                                                                                                                        |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| 47.1% |       8 | `resolveVariableAccessAndSelectCandidateImpl$lambda$1` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                                                        |
| 11.8% |       2 | `getData`                                              | `org.jetbrains.kotlin.fir.analysis.cfa.util.PropertyInitializationInfoData`                                                     |
|  5.9% |       1 | `getCallResolver`                                      | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformer$BodyResolveTransformerComponents` |
|  5.9% |       1 | `getClassifierResolutionResult`                        | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaAnnotation`                                                 |
|  5.9% |       1 | `getClassifierResolverResult`                          | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.PlainJavaClassifierType`                                              |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |      17 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `getValue` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Caller                   | Location                                                                        |
| ----: | ------: | ------------------------ | ------------------------------------------------------------------------------- |
| 75.0% |      12 | `getJavaField`           | `kotlin.reflect.jvm.internal.DescriptorKProperty`                               |
| 12.5% |       2 | `getCallablesIndex`      | `org.jetbrains.kotlin.fir.scopes.impl.FirClassDeclaredMemberScopeImpl`          |
| 12.5% |       2 | `getDeclarations`        | `org.jetbrains.kotlin.fir.java.FirLazyJavaDeclarationList`                      |
|  6.3% |       1 | `getAnnotationInfo`      | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer` |
|  6.3% |       1 | `getCallableNamesCached` | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope`            |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      14 | `WorkerThread::run` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      14 | `G1CMConcurrentMarkingTask::work` | `<unknown>` |

##### `G1CardSet::add_card` (`<unknown>`)

|      % | Samples | Caller                                                                                                 | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |      13 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|  15.4% |       2 | `G1CardSet::transfer_cards_in_howl`                                                                    | `<unknown>` |
|   7.7% |       1 | `G1CardSet::add_card`                                                                                  | `<unknown>` |

##### `accessor$DescriptorKProperty$lambda0` (`kotlin.reflect.jvm.internal.DescriptorKProperty`)

|      % | Samples | Caller   | Location                                                    |
| -----: | ------: | -------- | ----------------------------------------------------------- |
| 100.0% |      12 | `invoke` | `kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$0` |

##### `accessor$DescriptorKProperty$lambda1` (`kotlin.reflect.jvm.internal.DescriptorKProperty`)

|      % | Samples | Caller   | Location                                                    |
| -----: | ------: | -------- | ----------------------------------------------------------- |
| 100.0% |      12 | `invoke` | `kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$1` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|     % | Samples | Caller                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 91.7% |      11 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |
|  8.3% |       1 | `G1ParScanThreadState::steal_and_trim_queue`    | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 50.0% |       5 | `G1CMTask::drain_local_queue` | `<unknown>` |
| 40.0% |       4 | `G1CMBitMap::iterate`         | `<unknown>` |
| 10.0% |       1 | `G1CMTask::do_marking_step`   | `<unknown>` |

##### `G1CodeBlobClosure::do_code_blob` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |       9 | `G1ScanAndCountCodeBlobClosure::do_code_blob` | `<unknown>` |

##### `G1CodeRootSet::nmethods_do` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       9 | `G1ScanCodeRootsClosure::do_heap_region` | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       9 | `G1RemSet::scan_collection_set_code_roots` | `<unknown>` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 99.9% |   1,107 | `thread_native_entry` | `<unknown>` |
|  0.1% |       1 | `ThreadJavaMain`      | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |   1,108 | `_pthread_start` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 99.9% |   1,106 | `Thread::call_run`                      | `<unknown>` |
|  0.1% |       1 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 87.3% |     966 | `JavaThread::thread_main_inner` | `<unknown>` |
| 10.3% |     114 | `WorkerThread::run`             | `<unknown>` |
|  1.6% |      18 | `VMThread::run`                 | `<unknown>` |
|  0.5% |       5 | `WatcherThread::run`            | `<unknown>` |
|  0.3% |       3 | `ConcurrentGCThread::run`       | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|     % | Samples | Callee                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 99.3% |     959 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
|  0.6% |       6 | `ServiceThread::service_thread_entry`                    | `<unknown>` |
|  0.1% |       1 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 95.5% |     916 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
|  4.3% |      41 | `CompileQueue::get`                        | `<unknown>` |
|  0.1% |       1 | `CompileBroker::init_compiler_runtime`     | `<unknown>` |
|  0.1% |       1 | `CompileTaskWrapper::~CompileTaskWrapper`  | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 68.1% |     624 | `C2Compiler::compile_method`    | `<unknown>` |
| 29.7% |     272 | `Compiler::compile_method`      | `<unknown>` |
|  0.7% |       6 | `CompilationLog::log_compile`   | `<unknown>` |
|  0.5% |       5 | `ciEnv::ciEnv`                  | `<unknown>` |
|  0.4% |       4 | `ciEnv::get_method_from_handle` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|     % | Samples | Callee              | Location    |
| ----: | ------: | ------------------- | ----------- |
| 99.4% |     620 | `Compile::Compile`  | `<unknown>` |
|  0.3% |       2 | `Chunk::next_chop`  | `<unknown>` |
|  0.3% |       2 | `Compile::~Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 50.4% |     313 | `Compile::Code_Gen`                      | `<unknown>` |
| 32.9% |     204 | `Compile::Optimize`                      | `<unknown>` |
| 13.5% |      84 | `ParseGenerator::generate`               | `<unknown>` |
|  2.1% |      13 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
|  0.3% |       2 | `CallGenerator::for_inline`              | `<unknown>` |

##### `main` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Callee | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     548 | `run`  | `org.jetbrains.kotlin.preloading.Preloader` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

|     % | Samples | Callee                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 75.9% |     416 | `invoke`                          | `java.lang.reflect.Method`                             |
| 23.7% |     130 | `preloadClasses`                  | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
|  0.2% |       1 | `InterpreterRuntime::resolve_ldc` | `<unknown>`                                            |
|  0.2% |       1 | `stream`                          | `java.util.Collection`                                 |

##### `invoke` (`java.lang.reflect.Method`)

|      % | Samples | Callee   | Location                                          |
| -----: | ------: | -------- | ------------------------------------------------- |
| 100.0% |     417 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee       | Location                                          |
| -----: | ------: | ------------ | ------------------------------------------------- |
| 100.0% |     417 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|     % | Samples | Callee           | Location                               |
| ----: | ------: | ---------------- | -------------------------------------- |
| 99.8% |     416 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder`     |
|  0.2% |       1 | `linkMethod`     | `java.lang.invoke.MethodHandleNatives` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x000000e001009400`)

|      % | Samples | Callee         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     416 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000e001008000` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Callee         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     416 | `invoke`       | `java.lang.invoke.LambdaForm$MH.0x000000e001009400`  |
|   1.7% |       7 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000e001230000` |
|   0.5% |       2 | `invokeStatic` | `java.lang.invoke.DirectMethodHandle$Holder`         |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x000000e001008000`)

|      % | Samples | Callee | Location                                     |
| -----: | ------: | ------ | -------------------------------------------- |
| 100.0% |     416 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Callee | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     416 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|     % | Samples | Callee   | Location                                                |
| ----: | ------: | -------- | ------------------------------------------------------- |
| 99.8% |     415 | `doMain` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  0.2% |       1 | `<init>` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |

##### `doMain` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|     % | Samples | Callee                 | Location                                                   |
| ----: | ------: | ---------------------- | ---------------------------------------------------------- |
| 99.8% |     414 | `doMainNoExit$default` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`    |
|  0.2% |       1 | `getValue`             | `org.jetbrains.kotlin.cli.common.CompilerSystemProperties` |

##### `doMainNoExit$default` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|     % | Samples | Callee                   | Location                                                |
| ----: | ------: | ------------------------ | ------------------------------------------------------- |
| 99.8% |     413 | `doMainNoExit`           | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  0.2% |       1 | `defaultMessageRenderer` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Callee | Location                                      |
| -----: | ------: | ------ | --------------------------------------------- |
| 100.0% |     413 | `exec` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee                              | Location                                                                |
| -----: | ------: | ----------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |     413 | `exec`                              | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|  95.4% |     394 | `execImpl`                          | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|   3.1% |      13 | `<clinit>`                          | `org.jetbrains.kotlin.cli.common.ArgumentsKt`                           |
|   1.2% |       5 | `parseCommandLineArguments$default` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |
|   0.2% |       1 | `createArguments`                   | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                            |

##### `doExecutePhased` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Callee                         | Location                                                |
| -----: | ------: | ------------------------------ | ------------------------------------------------------- |
| 100.0% |     394 | `doExecutePhased`              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
|  99.5% |     392 | `execute`                      | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|   0.5% |       2 | `getDefaultPerformanceManager` | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `execImpl` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee            | Location                                     |
| -----: | ------: | ----------------- | -------------------------------------------- |
| 100.0% |     394 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execute` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |     392 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee              | Location                                                |
| -----: | ------: | ------------------- | ------------------------------------------------------- |
| 100.0% |     392 | `runPhasedPipeline` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                             | Location                                                |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 100.0% |     392 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `runPhasedPipeline` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|     % | Samples | Callee                     | Location                                                                    |
| ----: | ------: | -------------------------- | --------------------------------------------------------------------------- |
| 99.0% |     388 | `invokeToplevel`           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`                        |
|  0.5% |       2 | `createCompoundPhase`      | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmCliPipeline`                      |
|  0.5% |       2 | `reportToMessageCollector` | `org.jetbrains.kotlin.cli.common.fir.FirDiagnosticsCompilerResultsReporter` |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Callee   | Location                                                |
| -----: | ------: | -------- | ------------------------------------------------------- |
| 100.0% |     388 | `invoke` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Callee      | Location                                                         |
| -----: | ------: | ----------- | ---------------------------------------------------------------- |
| 100.0% |     388 | `phaseBody` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
|   4.6% |      18 | `phaseBody` | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|   1.3% |       5 | `phaseBody` | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |
|   0.3% |       1 | `runBefore` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`          |

##### `invokeToplevel` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Callee   | Location                                                    |
| -----: | ------: | -------- | ----------------------------------------------------------- |
| 100.0% |     388 | `invoke` | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |

##### `phaseBody` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|      % | Samples | Callee         | Location                                                              |
| -----: | ------: | -------------- | --------------------------------------------------------------------- |
| 100.0% |     388 | `phaseBody`    | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                     |
|  70.6% |     274 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`      |
|  20.6% |      80 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase`       |
|   7.2% |      28 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFir2IrPipelinePhase`        |
|   1.3% |       5 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmConfigurationPipelinePhase` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 52.4% |     164 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| 15.3% |      48 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
| 15.0% |      47 | `PhaseOutput::Output`             | `<unknown>` |
| 12.5% |      39 | `Matcher::match`                  | `<unknown>` |
|  1.9% |       6 | `PhaseOutput::install_code`       | `<unknown>` |

##### `executePhase` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`)

|      % | Samples | Callee                        | Location                                                         |
| -----: | ------: | ----------------------------- | ---------------------------------------------------------------- |
| 100.0% |     274 | `executePhase`                | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|  69.7% |     191 | `resolveAndCheckFir`          | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |
|  11.7% |      32 | `createEnvironmentAndSources` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|   8.8% |      24 | `prepareJvmSessions`          | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|   7.3% |      20 | `buildFirViaLightTree`        | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |

##### `Compiler::compile_method` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 99.6% |     271 | `Compilation::Compilation`  | `<unknown>` |
|  0.4% |       1 | `Compilation::~Compilation` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 99.6% |     270 | `Compilation::compile_method`     | `<unknown>` |
|  0.4% |       1 | `ciMethodData::set_would_profile` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                                               | Location    |
| ----: | ------: | ---------------------------------------------------- | ----------- |
| 92.6% |     250 | `Compilation::compile_java_method`                   | `<unknown>` |
|  6.3% |      17 | `ciEnv::register_method`                             | `<unknown>` |
|  0.7% |       2 | `Dependencies::assert_common_1`                      | `<unknown>` |
|  0.4% |       1 | `DebugInformationRecorder::DebugInformationRecorder` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 40.8% |     102 | `Compilation::build_hir`       | `<unknown>` |
| 40.0% |     100 | `Compilation::emit_lir`        | `<unknown>` |
| 17.6% |      44 | `Compilation::emit_code_body`  | `<unknown>` |
|  0.8% |       2 | `ciMethod::ensure_method_data` | `<unknown>` |
|  0.4% |       1 | `LIR_Assembler::LIR_Assembler` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 33.8% |      69 | `PhaseIdealLoop::optimize` | `<unknown>` |
| 23.0% |      47 | `Compile::optimize_loops`  | `<unknown>` |
| 14.7% |      30 | `PhaseIterGVN::optimize`   | `<unknown>` |
|  7.4% |      15 | `PhaseCCP::PhaseCCP`       | `<unknown>` |
|  4.9% |      10 | `PhaseCCP::do_transform`   | `<unknown>` |

##### `resolveAndCheckFir` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`)

|     % | Samples | Callee          | Location                                      |
| ----: | ------: | --------------- | --------------------------------------------- |
| 77.5% |     148 | `runResolution` | `org.jetbrains.kotlin.fir.pipeline.AnalyseKt` |
| 22.5% |      43 | `runCheckers`   | `org.jetbrains.kotlin.fir.pipeline.AnalyseKt` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 17.1% |      28 | `PhaseChaitin::build_ifg_physical`         | `<unknown>` |
| 16.5% |      27 | `PhaseLive::compute`                       | `<unknown>` |
| 15.9% |      26 | `PhaseChaitin::Split`                      | `<unknown>` |
| 13.4% |      22 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
| 11.6% |      19 | `PhaseChaitin::gather_lrg_masks`           | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 85.2% |      98 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| 13.9% |      16 | `PhaseIterGVN::optimize`         | `<unknown>` |
|  0.9% |       1 | `Chunk::next_chop`               | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 47.4% |      54 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |
| 25.4% |      29 | `G1RebuildRSAndScrubTask::work`   | `<unknown>` |
| 12.3% |      14 | `G1CMConcurrentMarkingTask::work` | `<unknown>` |
|  7.9% |       9 | `semaphore_wait_trap`             | `<unknown>` |
|  3.5% |       4 | `G1ClearBitMapTask::work`         | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 78.4% |      80 | `IR::IR`                                     | `<unknown>` |
|  8.8% |       9 | `GlobalValueNumbering::GlobalValueNumbering` | `<unknown>` |
|  3.9% |       4 | `IR::compute_use_counts`                     | `<unknown>` |
|  2.9% |       3 | `IR::compute_code`                           | `<unknown>` |
|  2.9% |       3 | `IR::eliminate_null_checks`                  | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 83.0% |      83 | `LinearScan::do_linear_scan`     | `<unknown>` |
| 16.0% |      16 | `BlockList::iterate_forward`     | `<unknown>` |
|  1.0% |       1 | `ControlFlowOptimizer::optimize` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 99.0% |      97 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |
|  1.0% |       1 | `_platform_bzero`                    | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 28.9% |      28 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
| 20.6% |      20 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| 15.5% |      15 | `PhaseIdealLoop::Dominators`           | `<unknown>` |
|  9.3% |       9 | `PhaseIdealLoop::build_loop_tree`      | `<unknown>` |
|  8.2% |       8 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |

##### `read` (`java.io.FilterInputStream`)

|      % | Samples | Callee | Location                       |
| -----: | ------: | ------ | ------------------------------ |
| 100.0% |      97 | `read` | `java.util.zip.ZipInputStream` |
|   3.1% |       3 | `read` | `java.io.BufferedInputStream`  |

##### `read` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Callee    | Location                                           |
| ----: | ------: | --------- | -------------------------------------------------- |
| 93.8% |      91 | `inflate` | `java.util.zip.Inflater`                           |
|  4.1% |       4 | `fill`    | `java.util.zip.InflaterInputStream`                |
|  1.0% |       1 | `fill`    | `java.util.zip.ZipFile$ZipFileInflaterInputStream` |

##### `read` (`java.util.zip.ZipInputStream`)

|     % | Samples | Callee   | Location                            |
| ----: | ------: | -------- | ----------------------------------- |
| 96.9% |      94 | `read`   | `java.util.zip.InflaterInputStream` |
|  3.1% |       3 | `update` | `java.util.zip.CRC32`               |

##### `inflate` (`java.util.zip.Inflater`)

|     % | Samples | Callee              | Location                 |
| ----: | ------: | ------------------- | ------------------------ |
| 97.9% |      93 | `inflateBytesBytes` | `java.util.zip.Inflater` |
|  4.2% |       4 | `inflate`           | `java.util.zip.Inflater` |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

|     % | Samples | Callee                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 98.9% |      92 | `Java_java_util_zip_Inflater_inflateBytesBytes`  | `<unknown>` |
|  1.1% |       1 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 76.1% |      70 | `inflate_fast`                      | `<unknown>` |
| 19.6% |      18 | `inflate`                           | `<unknown>` |
|  2.2% |       2 | `jni_GetPrimitiveArrayCritical`     | `<unknown>` |
|  2.2% |       2 | `jni_ReleasePrimitiveArrayCritical` | `<unknown>` |

##### `loadClass` (`java.lang.ClassLoader`)

|     % | Samples | Callee                     | Location                                                 |
| ----: | ------: | -------------------------- | -------------------------------------------------------- |
| 89.7% |      78 | `findClass`                | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  3.4% |       3 | `findBootstrapClassOrNull` | `java.lang.ClassLoader`                                  |
|  3.4% |       3 | `loadClass`                | `jdk.internal.jrtfs.JrtFileSystemProvider$JrtFsLoader`   |
|  2.3% |       2 | `loadClass`                | `java.lang.ClassLoader`                                  |
|  2.3% |       2 | `loadClass`                | `jdk.internal.loader.ClassLoaders$AppClassLoader`        |

##### `Parse::Parse` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 97.7% |      84 | `Parse::do_all_blocks`          | `<unknown>` |
|  4.7% |       4 | `Parse::do_exits`               | `<unknown>` |
|  2.3% |       2 | `ciMethod::method_data`         | `<unknown>` |
|  1.2% |       1 | `Dependencies::assert_common_1` | `<unknown>` |
|  1.2% |       1 | `GraphKit::set_map_clone`       | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|      % | Samples | Callee         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      86 | `Parse::Parse` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 98.8% |      83 | `Parse::do_one_block`            | `<unknown>` |
|  3.6% |       3 | `Parse::merge_common`            | `<unknown>` |
|  1.2% |       1 | `GraphKit::add_parse_predicates` | `<unknown>` |
|  1.2% |       1 | `JVMState::clone_shallow`        | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 83.1% |      69 | `Parse::do_call`         | `<unknown>` |
| 12.0% |      10 | `Parse::do_field_access` | `<unknown>` |
| 10.8% |       9 | `Parse::do_if`           | `<unknown>` |
|  8.4% |       7 | `Parse::do_one_bytecode` | `<unknown>` |
|  4.8% |       4 | `Parse::array_load`      | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 48.2% |      40 | `LinearScan::allocate_registers`      | `<unknown>` |
| 22.9% |      19 | `LinearScan::assign_reg_num`          | `<unknown>` |
|  7.2% |       6 | `LinearScan::build_intervals`         | `<unknown>` |
|  7.2% |       6 | `LinearScan::compute_local_live_sets` | `<unknown>` |
|  4.8% |       4 | `LinearScan::resolve_data_flow`       | `<unknown>` |

##### `IR::IR` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      80 | `IRScope::IRScope` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

|      % | Samples | Callee                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      80 | `GraphBuilder::GraphBuilder` | `<unknown>` |
|   1.3% |       1 | `XHandlers::XHandlers`       | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 93.8% |      75 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
|  3.8% |       3 | `BlockBegin::iterate_preorder`       | `<unknown>` |
|  2.5% |       2 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

|      % | Samples | Callee               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      77 | `__psynch_mutexwait` | `<unknown>` |

##### `defineClass` (`java.lang.ClassLoader`)

|      % | Samples | Callee            | Location                |
| -----: | ------: | ----------------- | ----------------------- |
| 100.0% |      77 | `defineClass`     | `java.lang.ClassLoader` |
|  97.4% |      75 | `defineClass1`    | `java.lang.ClassLoader` |
|   2.6% |       2 | `postDefineClass` | `java.lang.ClassLoader` |
|   1.3% |       1 | `preDefineClass`  | `java.lang.ClassLoader` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|     % | Samples | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 97.3% |      73 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|  2.7% |       2 | `ValueMap::kill_all`                        | `<unknown>` |

##### `defineClass1` (`java.lang.ClassLoader`)

|     % | Samples | Callee                                    | Location                                                 |
| ----: | ------: | ----------------------------------------- | -------------------------------------------------------- |
| 97.3% |      73 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>`                                              |
| 14.7% |      11 | `loadClass`                               | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|      % | Samples | Callee                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      73 | `jvm_define_class_common` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|      % | Samples | Callee                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      73 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 98.6% |      72 | `SystemDictionary::resolve_class_from_stream` | `<unknown>` |
|  1.4% |       1 | `SymbolTable::new_symbol`                     | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 83.6% |      61 | `GraphBuilder::invoke`        | `<unknown>` |
| 16.4% |      12 | `GraphBuilder::access_field`  | `<unknown>` |
|  4.1% |       3 | `BlockBegin::try_merge`       | `<unknown>` |
|  2.7% |       2 | `GraphBuilder::load_constant` | `<unknown>` |
|  1.4% |       1 | `Goto::Goto`                  | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

|     % | Samples | Callee               | Location    |
| ----: | ------: | -------------------- | ----------- |
| 86.1% |      62 | `__psynch_cvwait`    | `<unknown>` |
| 12.5% |       9 | `_pthread_cond_wait` | `<unknown>` |
|  1.4% |       1 | `__gettimeofday`     | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 78.7% |      48 | `GraphBuilder::try_inline`          | `<unknown>` |
| 32.8% |      20 | `ciBytecodeStream::get_method`      | `<unknown>` |
|  4.9% |       3 | `ciMethod::find_monomorphic_target` | `<unknown>` |
|  1.6% |       1 | `GraphBuilder::append_with_bci`     | `<unknown>` |
|  1.6% |       1 | `GraphBuilder::profile_call`        | `<unknown>` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 70.4% |      38 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |
| 16.7% |       9 | `G1RemSet::scan_collection_set_code_roots`     | `<unknown>` |
| 13.0% |       7 | `G1EvacuateRegionsTask::scan_roots`            | `<unknown>` |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Callee          | Location                                                                                                      |
| ----: | ------: | --------------- | ------------------------------------------------------------------------------------------------------------- |
| 75.0% |      39 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6`                         |
| 44.2% |      23 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`                      |
|  9.6% |       5 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$2`                      |
|  3.8% |       2 | `invokeSuspend` | `com.intellij.ide.plugins.PluginDescriptorLoader$loadForCoreEnv$1`                                            |
|  3.8% |       2 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension$enqueueResolverTasksForInvoke$3` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

|      % | Samples | Callee                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |      38 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

|     % | Samples | Callee                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 47.4% |      18 | `G1ParScanThreadState::steal_and_trim_queue`       | `<unknown>` |
| 44.7% |      17 | `G1ParEvacuateFollowersClosure::offer_termination` | `<unknown>` |
|  7.9% |       3 | `G1ParScanThreadState::trim_queue_to_threshold`    | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|     % | Samples | Callee                                                                             | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 87.9% |      29 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |
| 12.1% |       4 | `G1ClearBitMapTask::G1ClearBitmapHRClosure::do_heap_region`                        | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

|     % | Samples | Callee                                                                            | Location    |
| ----: | ------: | --------------------------------------------------------------------------------- | ----------- |
| 79.3% |      23 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `<unknown>` |
| 20.7% |       6 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      29 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Callee                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 75.0% |      21 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Callee   | Location                                                                                         |
| ----: | ------: | -------- | ------------------------------------------------------------------------------------------------ |
| 23.1% |       6 | `invoke` | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass$$Lambda.0x000000e00160f940`             |
| 15.4% |       4 | `invoke` | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile$$Lambda.0x000000e001390000`             |
| 11.5% |       3 | `invoke` | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$$Lambda.0x000000e001756758`                       |
|  7.7% |       2 | `invoke` | `org.jetbrains.kotlin.cli.common.CLICompiler$$Lambda.0x000000e00100a000`                         |
|  7.7% |       2 | `invoke` | `org.jetbrains.kotlin.diagnostics.KtDiagnosticFactoryToRendererMapKt$$Lambda.0x000000e001141e48` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|     % | Samples | Callee                                                                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 44.0% |      11 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
| 28.0% |       7 | `fwd_copy_again`                                                                                                             | `<unknown>` |
|  4.0% |       1 | `_Copy_disjoint_words`                                                                                                       | `<unknown>` |
|  4.0% |       1 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|     % | Samples | Callee                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 95.7% |      22 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 61.9% |      13 | `G1CardSet::add_card` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

|     % | Samples | Callee                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 94.4% |      17 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |
|  5.6% |       1 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|     % | Samples | Callee   | Location                                                                                               |
| ----: | ------: | -------- | ------------------------------------------------------------------------------------------------------ |
| 47.1% |       8 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x000000e001682b10`                    |
| 11.8% |       2 | `invoke` | `org.jetbrains.kotlin.fir.analysis.cfa.util.PropertyInitializationInfoData$$Lambda.0x000000e001718c88` |
|  5.9% |       1 | `invoke` | `org.jetbrains.kotlin.fir.java.enhancement.FirSignatureEnhancement$$Lambda.0x000000e001611fa8`         |
|  5.9% |       1 | `invoke` | `org.jetbrains.kotlin.fir.lightTree.fir.ValueParameter$$Lambda.0x000000e00152ba98`                     |
|  5.9% |       1 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.Candidate$$Lambda.0x000000e0016704a0`                |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`<unknown>`)

|      % | Samples | Callee                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      17 | `TaskTerminator::offer_termination` | `<unknown>` |

##### `getValue` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Callee   | Location                                                                                                   |
| ----: | ------: | -------- | ---------------------------------------------------------------------------------------------------------- |
| 75.0% |      12 | `invoke` | `kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$0`                                                |
| 12.5% |       2 | `invoke` | `org.jetbrains.kotlin.fir.java.FirLazyJavaDeclarationList$$Lambda.0x000000e00160f098`                      |
| 12.5% |       2 | `invoke` | `org.jetbrains.kotlin.fir.scopes.impl.FirClassDeclaredMemberScopeImpl$$Lambda.0x000000e001627d80`          |
|  6.3% |       1 | `invoke` | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass$$Lambda.0x000000e00160fdb0`                       |
|  6.3% |       1 | `invoke` | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer$$Lambda.0x000000e0015d7710` |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Callee                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      14 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 57.1% |       8 | `G1CMBitMap::iterate`                          | `<unknown>` |
| 21.4% |       3 | `G1CMTask::drain_local_queue`                  | `<unknown>` |
| 14.3% |       2 | `TaskTerminator::offer_termination`            | `<unknown>` |
|  7.1% |       1 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `G1CardSet::add_card` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 46.2% |       6 | `G1CardSet::add_to_howl`         | `<unknown>` |
| 15.4% |       2 | `G1CardSetHashTable::get_or_add` | `<unknown>` |
|  7.7% |       1 | `G1CardSet::add_card`            | `<unknown>` |
|  7.7% |       1 | `G1CardSet::add_to_container`    | `<unknown>` |

##### `accessor$DescriptorKProperty$lambda0` (`kotlin.reflect.jvm.internal.DescriptorKProperty`)

|      % | Samples | Callee                        | Location                                          |
| -----: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% |      12 | `javaField_delegate$lambda$0` | `kotlin.reflect.jvm.internal.DescriptorKProperty` |

##### `accessor$DescriptorKProperty$lambda1` (`kotlin.reflect.jvm.internal.DescriptorKProperty`)

|      % | Samples | Callee                         | Location                                          |
| -----: | ------: | ------------------------------ | ------------------------------------------------- |
| 100.0% |      12 | `descriptor_delegate$lambda$0` | `kotlin.reflect.jvm.internal.DescriptorKProperty` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|     % | Samples | Callee                                                                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 58.3% |       7 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|     % | Samples | Callee                                                                                         | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------- | ----------- |
| 50.0% |       5 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| 30.0% |       3 | `G1CMObjArrayProcessor::process_slice`                                                         | `<unknown>` |
| 10.0% |       1 | `void InstanceMirrorKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>`                         | `<unknown>` |
| 10.0% |       1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1CodeBlobClosure::do_code_blob` (`<unknown>`)

|      % | Samples | Callee                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       9 | `nmethod::oops_do_process_weak` | `<unknown>` |

##### `G1CodeRootSet::nmethods_do` (`<unknown>`)

|      % | Samples | Callee                                                                                                                                                                                  | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       9 | `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>` | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array` (`<unknown>`)

|      % | Samples | Callee                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       9 | `G1ScanCodeRootsClosure::do_heap_region` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 3.6% |      61 | `inflate_fast` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                                        |
| 2.0% |      33 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                             |
| 1.0% |      16 | `PhaseChaitin::Split` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                |
| 1.0% |      16 | `PhaseChaitin::build_ifg_physical` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                   |
| 0.9% |      15 | `PhaseChaitin::elide_copy` ← `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                              |
| 0.8% |      13 | `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                   |
| 0.7% |      11 | `PhaseChaitin::gather_lrg_masks` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                     |
| 0.7% |      11 | `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                 |
| 0.5% |       9 | `semaphore_wait_trap` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 0.4% |       7 | `LinearScanWalker::free_collect_inactive_fixed` ← `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start` |
| 0.4% |       7 | `PhaseCFG::partial_latency_of_defs` ← `PhaseCFG::global_code_motion` ← `PhaseCFG::do_global_code_motion` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                 |
| 0.4% |       7 | `PhaseIdealLoop::build_loop_late` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                 |
| 0.4% |       7 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait_without_safepoint_check` ← `TaskTerminator::offer_termination` ← `G1ParEvacuateFollowersClosure::offer_termination` ← `G1ParEvacuateFollowersClosure::do_void` ← `G1EvacuateRegionsTask::evacuate_live_objects` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                    |
| 0.4% |       7 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` ← `HeapRegionManager::par_iterate` ← `G1RebuildRSAndScrubTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                     |
| 0.4% |       6 | `Compile::disconnect_useless_nodes` ← `PhaseRemoveUseless::PhaseRemoveUseless` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                 |
| 0.4% |       6 | `IntervalWalker::walk_to` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                   |
| 0.4% |       6 | `LinearScan::assign_reg_num` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                               |
| 0.4% |       6 | `PhaseIdealLoop::Dominators` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                      |
| 0.4% |       6 | `PhaseOutput::BuildOopMaps` ← `PhaseOutput::Output` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                      |
| 0.4% |       6 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait_without_safepoint_check` ← `ServiceThread::service_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                           |
