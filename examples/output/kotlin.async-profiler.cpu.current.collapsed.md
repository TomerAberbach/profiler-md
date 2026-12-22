# Sampling profile

Collected 1,305 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Compiler          | 45.7% |     597 |
| Native            | 35.7% |     466 |
| Ours              |  9.6% |     125 |
| Standard library  |  4.4% |      58 |
| Garbage collector |  3.1% |      40 |
| JIT               |  1.5% |      19 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 867 samples (66.4%) Thread::call_run
│   ├── 812 samples (62.2%) JavaThread::thread_main_inner
│   │   └── 812 samples (62.2%) CompileBroker::compiler_thread_loop
│   │       ├── 799 samples (61.2%) CompileBroker::invoke_compiler_on_method
│   │       │   ├── 558 samples (42.8%) C2Compiler::compile_method
│   │       │   │   └── 556 samples (42.6%) Compile::Compile
│   │       │   │       ├── 280 samples (21.5%) Compile::Code_Gen
│   │       │   │       │   ├── 154 samples (11.8%) PhaseChaitin::Register_Allocate
│   │       │   │       │   │   ├── 27 samples (2.1%, self 1.3%) PhaseChaitin::Split
│   │       │   │       │   │   │   └── 4 samples (0.3%) Node::rematerialize
│   │       │   │       │   │   ├── 22 samples (1.7%, self 0.8%) PhaseChaitin::build_ifg_physical
│   │       │   │       │   │   │   ├── 3 samples (0.2%, self 2.2% globally) tlv_get_addr
│   │       │   │       │   │   │   └── 2 samples (0.2%, self 0.8% globally) IndexSetIterator::advance_and_next
│   │       │   │       │   │   ├── 20 samples (1.5%, self 1.1%) PhaseChaitin::gather_lrg_masks
│   │       │   │       │   │   └── 83 samples (6.4%) 19 more callees, led by (1.7%) PhaseChaitin::post_allocate_copy_removal
│   │       │   │       │   └── 126 samples (9.7%) 4 more callees, led by (4.2%) Matcher::match
│   │       │   │       └── 276 samples (21.1%) 9 more callees, led by (15.7%) Compile::Optimize
│   │       │   └── 241 samples (18.5%) 6 more callees, led by (17.7%) Compiler::compile_method
│   │       └── … 9 samples (0.7%) __psynch_cvwait
│   └── 55 samples (4.2%) 3 more callees, led by (4.0%) WorkerThread::run
├── 423 samples (32.4%) main at org.jetbrains.kotlin.preloading.Preloader
│   └── 423 samples (32.4%) run
│       ├── … 347 samples (26.6%) invokeExact_MT at java.lang.invoke.Invokers$Holder
│       │   ├── … 338 samples (25.9%) exec at org.jetbrains.kotlin.cli.common.CLICompiler
│       │   │   ├── … 321 samples (24.6%) invoke at org.jetbrains.kotlin.config.phaser.NamedCompilerPhase
│       │   │   │   ├── 300 samples (23.0%) phaseBody at org.jetbrains.kotlin.cli.pipeline.PipelinePhase
│       │   │   │   │   ├── … 55 samples (4.2%) executePhase at org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase
│       │   │   │   │   │   ├── … 44 samples (3.4%) generateMethod at org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen
│       │   │   │   │   │   │   ├── … 1 sample (0.1%, self 1.0% globally) pthread_jit_write_protect_np
│       │   │   │   │   │   │   └── 37 samples (2.8%) 5 more callees, led by (2.5%) generateMethodNode
│       │   │   │   │   │   └── … 1 sample (0.1%, self 1.7% globally) SymbolTable::do_lookup
│       │   │   │   │   └── 245 samples (18.8%) 5 more callees, led by (16.6%) executePhase at org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase
│       │   │   │   └── 21 samples (1.6%) 3 more callees, led by (1.2%) phaseBody at org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase
│       │   │   └── 13 samples (1.0%) 3 more callees, led by (0.6%) <clinit> at org.jetbrains.kotlin.cli.common.ArgumentsKt
│       │   └── … 4 samples (0.3%) invokeStatic at java.lang.invoke.LambdaForm$DMH.0x0000007001234000
│       └── … 68 samples (5.2%) read at java.util.zip.InflaterInputStream
│           └── … 66 samples (5.1%) Java_java_util_zip_Inflater_inflateBytesBytes
│               ├── 46 samples (3.5%) inflate_fast
│               └── 20 samples (1.5%) 3 more callees, led by (1.2%) inflate
└── 14 samples (1.1%) 3 more root frames, led by (0.8%) [break_stack_range]
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                                                                                 | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.6% |      47 | `inflate_fast`                                                                                                                                           | `<unknown>` |
| 2.2% |      29 | `tlv_get_addr`                                                                                                                                           | `<unknown>` |
| 1.7% |      22 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| 1.3% |      17 | `PhaseChaitin::Split`                                                                                                                                    | `<unknown>` |
| 1.1% |      15 | `PhaseChaitin::gather_lrg_masks`                                                                                                                         | `<unknown>` |
| 1.1% |      14 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| 1.0% |      13 | `__psynch_mutexwait`                                                                                                                                     | `<unknown>` |
| 1.0% |      13 | `pthread_jit_write_protect_np`                                                                                                                           | `<unknown>` |
| 0.9% |      12 | `__psynch_cvwait`                                                                                                                                        | `<unknown>` |
| 0.8% |      11 | `IndexSetIterator::advance_and_next`                                                                                                                     | `<unknown>` |
| 0.8% |      11 | `PhaseChaitin::build_ifg_physical`                                                                                                                       | `<unknown>` |
| 0.8% |      11 | `PhaseIdealLoop::build_loop_early`                                                                                                                       | `<unknown>` |
| 0.8% |      10 | `InstanceKlass::find_method_index`                                                                                                                       | `<unknown>` |
| 0.8% |      10 | `PhaseChaitin::elide_copy`                                                                                                                               | `<unknown>` |
| 0.8% |      10 | `PhaseIdealLoop::Dominators`                                                                                                                             | `<unknown>` |
| 0.8% |      10 | `inflate_table`                                                                                                                                          | `<unknown>` |
| 0.7% |       9 | `Arena::contains`                                                                                                                                        | `<unknown>` |
| 0.6% |       8 | `PhaseChaitin::post_allocate_copy_removal`                                                                                                               | `<unknown>` |
| 0.6% |       8 | `PhaseIdealLoop::build_loop_late_post_work`                                                                                                              | `<unknown>` |
| 0.6% |       8 | `PhaseLive::compute`                                                                                                                                     | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|    % | Samples | Function                                    | Location    |
| ---: | ------: | ------------------------------------------- | ----------- |
| 1.3% |      17 | `PhaseChaitin::Split`                       | `<unknown>` |
| 1.1% |      15 | `PhaseChaitin::gather_lrg_masks`            | `<unknown>` |
| 0.8% |      11 | `IndexSetIterator::advance_and_next`        | `<unknown>` |
| 0.8% |      11 | `PhaseChaitin::build_ifg_physical`          | `<unknown>` |
| 0.8% |      11 | `PhaseIdealLoop::build_loop_early`          | `<unknown>` |
| 0.8% |      10 | `PhaseChaitin::elide_copy`                  | `<unknown>` |
| 0.8% |      10 | `PhaseIdealLoop::Dominators`                | `<unknown>` |
| 0.6% |       8 | `PhaseChaitin::post_allocate_copy_removal`  | `<unknown>` |
| 0.6% |       8 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |
| 0.6% |       8 | `PhaseLive::compute`                        | `<unknown>` |
| 0.5% |       7 | `IntervalWalker::walk_to`                   | `<unknown>` |
| 0.5% |       7 | `Matcher::find_shared`                      | `<unknown>` |
| 0.5% |       7 | `Matcher::match_tree`                       | `<unknown>` |
| 0.5% |       7 | `Node_Backward_Iterator::next`              | `<unknown>` |
| 0.5% |       7 | `PhaseIdealLoop::build_loop_late`           | `<unknown>` |
| 0.5% |       7 | `PhaseIdealLoop::build_loop_tree`           | `<unknown>` |
| 0.5% |       7 | `ciObjectFactory::get_metadata`             | `<unknown>` |
| 0.5% |       6 | `Compile::disconnect_useless_nodes`         | `<unknown>` |
| 0.5% |       6 | `DebugInformationRecorder::describe_scope`  | `<unknown>` |
| 0.5% |       6 | `LIR_OpVisitState::visit`                   | `<unknown>` |

##### Native

|    % | Samples | Function                                                                                                                                                 | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.6% |      47 | `inflate_fast`                                                                                                                                           | `<unknown>` |
| 2.2% |      29 | `tlv_get_addr`                                                                                                                                           | `<unknown>` |
| 1.7% |      22 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| 1.1% |      14 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| 1.0% |      13 | `__psynch_mutexwait`                                                                                                                                     | `<unknown>` |
| 1.0% |      13 | `pthread_jit_write_protect_np`                                                                                                                           | `<unknown>` |
| 0.9% |      12 | `__psynch_cvwait`                                                                                                                                        | `<unknown>` |
| 0.8% |      10 | `InstanceKlass::find_method_index`                                                                                                                       | `<unknown>` |
| 0.8% |      10 | `inflate_table`                                                                                                                                          | `<unknown>` |
| 0.7% |       9 | `Arena::contains`                                                                                                                                        | `<unknown>` |
| 0.5% |       7 | `_platform_memset`                                                                                                                                       | `<unknown>` |
| 0.5% |       7 | `bsearch`                                                                                                                                                | `<unknown>` |
| 0.5% |       7 | `sys_icache_invalidate`                                                                                                                                  | `<unknown>` |
| 0.5% |       6 | `inflate`                                                                                                                                                | `<unknown>` |
| 0.4% |       5 | `_platform_memmove`                                                                                                                                      | `<unknown>` |
| 0.4% |       5 | `posix_madvise`                                                                                                                                          | `<unknown>` |
| 0.4% |       5 | `vmSymbols::find_sid`                                                                                                                                    | `<unknown>` |
| 0.3% |       4 | `ClassFileParser::skip_over_field_signature`                                                                                                             | `<unknown>` |
| 0.3% |       4 | `ImmutableOopMap::update_register_map`                                                                                                                   | `<unknown>` |
| 0.3% |       4 | `SymbolTable::lookup_only`                                                                                                                               | `<unknown>` |

##### Ours

|    % | Samples | Function                                            | Location                                                                                            |
| ---: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 0.2% |       2 | `processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                                  |
| 0.2% |       2 | `shouldWeSkipConstraint`                            | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`                        |
| 0.1% |       1 | `<init>`                                            | `org.jetbrains.kotlin.fir.builder.AbstractRawFirBuilder$$Lambda.0x000000700153fcf8`                 |
| 0.1% |       1 | `<init>`                                            | `org.jetbrains.kotlin.fir.expressions.FirExpression`                                                |
| 0.1% |       1 | `<init>`                                            | `org.jetbrains.kotlin.fir.resolve.substitution.AbstractConeSubstitutor`                             |
| 0.1% |       1 | `<init>`                                            | `org.jetbrains.kotlin.fir.types.ConeKotlinTypeProjection`                                           |
| 0.1% |       1 | `<init>`                                            | `org.jetbrains.kotlin.ir.builders.IrStatementsBuilder`                                              |
| 0.1% |       1 | `<init>`                                            | `org.jetbrains.kotlin.protobuf.GeneratedMessageLite$ExtendableMessage`                              |
| 0.1% |       1 | `<init>`                                            | `org.jetbrains.kotlin.resolve.calls.inference.components.TypeVariableDependencyInformationProvider` |
| 0.1% |       1 | `<init>`                                            | `org.jetbrains.org.objectweb.asm.FieldVisitor`                                                      |
| 0.1% |       1 | `accept`                                            | `org.jetbrains.kotlin.fir.contracts.FirEffectDeclaration`                                           |
| 0.1% |       1 | `accept`                                            | `org.jetbrains.kotlin.fir.references.FirThisReference`                                              |
| 0.1% |       1 | `accept`                                            | `org.jetbrains.kotlin.ir.expressions.IrGetValue`                                                    |
| 0.1% |       1 | `acceptChildren`                                    | `org.jetbrains.kotlin.ir.declarations.IrFunction`                                                   |
| 0.1% |       1 | `addConstantUtf8`                                   | `org.jetbrains.org.objectweb.asm.SymbolTable`                                                       |
| 0.1% |       1 | `addLocalVariableAlias`                             | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem`                                                  |
| 0.1% |       1 | `addSmartcastIfNeeded`                              | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`       |
| 0.1% |       1 | `advance`                                           | `org.jetbrains.kotlin.lexer._JetLexer`                                                              |
| 0.1% |       1 | `applyResultsOfAnalyzedLambdaToCandidateSystem`     | `org.jetbrains.kotlin.fir.resolve.inference.PostponedArgumentsAnalyzer`                             |
| 0.1% |       1 | `approximateTo`                                     | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                                               |

##### Standard library

|    % | Samples | Function                          | Location                                                                            |
| ---: | ------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| 0.5% |       6 | `checkNotNullParameter`           | `kotlin.jvm.internal.Intrinsics`                                                    |
| 0.3% |       4 | `sanitizeStackTrace`              | `kotlin.jvm.internal.Intrinsics`                                                    |
| 0.2% |       2 | `hasNext`                         | `kotlin.collections.ReversedListReadOnly$listIterator$1`                            |
| 0.1% |       1 | `<init>`                          | `java.lang.Object`                                                                  |
| 0.1% |       1 | `<init>`                          | `java.util.ArrayList`                                                               |
| 0.1% |       1 | `<init>`                          | `kotlin.reflect.jvm.internal.impl.name.FqName`                                      |
| 0.1% |       1 | `<init>`                          | `kotlinx.collections.immutable.implementations.persistentOrderedSet.Links`          |
| 0.1% |       1 | `SH`                              | `java.util.zip.ZipUtils`                                                            |
| 0.1% |       1 | `add`                             | `java.util.ArrayList`                                                               |
| 0.1% |       1 | `add`                             | `kotlinx.collections.immutable.implementations.immutableList.SmallPersistentVector` |
| 0.1% |       1 | `areEqual`                        | `kotlin.jvm.internal.Intrinsics`                                                    |
| 0.1% |       1 | `charAt`                          | `java.lang.String`                                                                  |
| 0.1% |       1 | `checkElementIndex$kotlin_stdlib` | `kotlin.collections.AbstractList$Companion`                                         |
| 0.1% |       1 | `collectionSizeOrDefault`         | `kotlin.collections.CollectionsKt__IterablesKt`                                     |
| 0.1% |       1 | `computeAllFrames`                | `jdk.internal.org.objectweb.asm.MethodWriter`                                       |
| 0.1% |       1 | `copyOf`                          | `java.util.Arrays`                                                                  |
| 0.1% |       1 | `copyOfRange`                     | `java.util.Arrays`                                                                  |
| 0.1% |       1 | `ensureCapacityInternal`          | `java.lang.AbstractStringBuilder`                                                   |
| 0.1% |       1 | `equals`                          | `java.lang.Object`                                                                  |
| 0.1% |       1 | `getAttribute`                    | `jdk.internal.jimage.ImageLocation`                                                 |

##### Garbage collector

|    % | Samples | Function                                                                                                      | Location    |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------- | ----------- |
| 0.6% |       8 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                | `<unknown>` |
| 0.4% |       5 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                             | `<unknown>` |
| 0.3% |       4 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                      | `<unknown>` |
| 0.2% |       3 | `G1CardSetHashTable::get_or_add`                                                                              | `<unknown>` |
| 0.2% |       3 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`        | `<unknown>` |
| 0.2% |       2 | `G1CardSet::add_card`                                                                                         | `<unknown>` |
| 0.2% |       2 | `G1CodeRootSet::add`                                                                                          | `<unknown>` |
| 0.1% |       1 | `G1CMBitMap::iterate`                                                                                         | `<unknown>` |
| 0.1% |       1 | `G1CMTask::make_reference_grey`                                                                               | `<unknown>` |
| 0.1% |       1 | `G1CardSet::coarsen_container`                                                                                | `<unknown>` |
| 0.1% |       1 | `G1ConcurrentMark::mark_in_bitmap`                                                                            | `<unknown>` |
| 0.1% |       1 | `G1ParScanThreadState::steal_and_trim_queue`                                                                  | `<unknown>` |
| 0.1% |       1 | `G1ParScanThreadState::trim_queue_to_threshold`                                                               | `<unknown>` |
| 0.1% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                             | `<unknown>` |
| 0.1% |       1 | `g1_post_barrier_slow`                                                                                        | `<unknown>` |
| 0.1% |       1 | `void G1CMTask::process_grey_task_entry<true>`                                                                | `<unknown>` |
| 0.1% |       1 | `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 0.1% |       1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                | `<unknown>` |
| 0.1% |       1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`        | `<unknown>` |
| 0.1% |       1 | `void OopOopIterateDispatch<G1ScanCardClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`             | `<unknown>` |

##### JIT

|    % | Samples | Function                     | Location    |
| ---: | ------: | ---------------------------- | ----------- |
| 0.5% |       7 | `I2C/C2I adapters(0xb)`      | `<unknown>` |
| 0.4% |       5 | `I2C/C2I adapters(0xbb)`     | `<unknown>` |
| 0.2% |       3 | `itable stub`                | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xba)`     | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbb)`    | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbbbab)` | `<unknown>` |
| 0.1% |       1 | `vtable stub`                | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      47 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `tlv_get_addr` (`<unknown>`)

|     % | Samples | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 10.3% |       3 | `PhaseChaitin::build_ifg_physical`   | `<unknown>` |
|  6.9% |       2 | `PhaseLive::compute`                 | `<unknown>` |
|  6.9% |       2 | `TypeInstPtr::add_offset`            | `<unknown>` |
|  3.4% |       1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |
|  3.4% |       1 | `BlockListBuilder::make_block_at`    | `<unknown>` |

##### `SymbolTable::do_lookup` (`<unknown>`)

|     % | Samples | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 77.3% |      17 | `SymbolTable::lookup_only`                     | `<unknown>` |
| 13.6% |       3 | `SymbolTable::new_symbol`                      | `<unknown>` |
|  9.1% |       2 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      17 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      15 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 57.1% |       8 | `DebugInformationRecorder::describe_scope`         | `<unknown>` |
| 42.9% |       6 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      13 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 15.4% |       2 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>` |
| 15.4% |       2 | `JVM_IHashCode`                                  | `<unknown>` |
|  7.7% |       1 | `InterpreterRuntime::anewarray`                  | `<unknown>` |
|  7.7% |       1 | `InterpreterRuntime::resolve_from_cache`         | `<unknown>` |
|  7.7% |       1 | `JVM_IsArrayClass`                               | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      12 | `PlatformMonitor::wait` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 27.3% |       3 | `PhaseIFG::SquareUp`               | `<unknown>` |
| 18.2% |       2 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |
| 18.2% |       2 | `PhaseIFG::effective_degree`       | `<unknown>` |
| 18.2% |       2 | `PhaseLive::add_liveout`           | `<unknown>` |
|  9.1% |       1 | `PhaseChaitin::Simplify`           | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      11 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 80.0% |       8 | `InstanceKlass::uncached_lookup_method` | `<unknown>` |
| 20.0% |       2 | `InstanceKlass::find_method`            | `<unknown>` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      10 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      10 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `inflate_table` (`<unknown>`)

|      % | Samples | Caller    | Location    |
| -----: | ------: | --------- | ----------- |
| 100.0% |      10 | `inflate` | `<unknown>` |

##### `Arena::contains` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       9 | `Matcher::xform` | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       8 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       8 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |

##### `PhaseLive::compute` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       8 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       8 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 71.4% |       5 | `IntervalWalker::walk_to`        | `<unknown>` |
| 14.3% |       1 | `LinearScan::allocate_registers` | `<unknown>` |
| 14.3% |       1 | `LinearScan::compute_oop_map`    | `<unknown>` |

##### `Matcher::find_shared` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       7 | `Matcher::match` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

|     % | Samples | Caller                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 85.7% |       6 | `Matcher::xform`      | `<unknown>` |
| 14.3% |       1 | `Matcher::match_sfpt` | `<unknown>` |

##### `Node_Backward_Iterator::next` (`<unknown>`)

|     % | Samples | Caller                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 57.1% |       4 | `PhaseCFG::schedule_late`      | `<unknown>` |
| 42.9% |       3 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_tree` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 28.6% |       2 | `ciBytecodeStream::get_method`                     | `<unknown>` |
| 28.6% |       2 | `ciEnv::get_klass_by_index_impl`                   | `<unknown>` |
| 28.6% |       2 | `ciEnv::get_klass_by_name_impl`                    | `<unknown>` |
| 14.3% |       1 | `ciReceiverTypeData::translate_receiver_data_from` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 28.6% |       2 | `ConstMethod::allocate`                         | `<unknown>` |
| 14.3% |       1 | `BlockListBuilder::mark_loops`                  | `<unknown>` |
| 14.3% |       1 | `ConstantPool::allocate`                        | `<unknown>` |
| 14.3% |       1 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |
| 14.3% |       1 | `MemAllocator::allocate`                        | `<unknown>` |

##### `bsearch` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       7 | `encoding_for_logical_immediate` | `<unknown>` |

##### `sys_icache_invalidate` (`<unknown>`)

|     % | Samples | Caller                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 28.6% |       2 | `nmethod::nmethod`                           | `<unknown>` |
| 14.3% |       1 | `CodeBuffer::copy_code_to`                   | `<unknown>` |
| 14.3% |       1 | `CompiledIC::set_to_megamorphic`             | `<unknown>` |
| 14.3% |       1 | `InlineCacheBuffer::create_transition_stub`  | `<unknown>` |
| 14.3% |       1 | `SharedRuntime::resolve_sub_helper_internal` | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller                     | Location                                                                                                           |
| ----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 14.3% |       1 | `<init>`                   | `org.jetbrains.kotlin.resolve.constants.AnnotationValue`                                                           |
| 14.3% |       1 | `addPossibleNewConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
| 14.3% |       1 | `getFileOrNull`            | `org.jetbrains.kotlin.ir.util.IrUtilsKt`                                                                           |
| 14.3% |       1 | `isInvokeSuspendOfLambda`  | `org.jetbrains.kotlin.backend.jvm.ir.JvmIrCoroutineUtilsKt`                                                        |
| 14.3% |       1 | `isPrimitiveType`          | `org.jetbrains.kotlin.backend.jvm.mapping.IrTypeCheckerContextForTypeMapping`                                      |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|     % | Samples | Caller                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 66.7% |       4 | `PhaseCCP::transform`                    | `<unknown>` |
| 33.3% |       2 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `DebugInformationRecorder::describe_scope` (`<unknown>`)

|     % | Samples | Caller                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 83.3% |       5 | `LIR_Assembler::record_non_safepoint_debug_info` | `<unknown>` |
| 16.7% |       1 | `IRScopeDebugInfo::record_debug_info`            | `<unknown>` |

##### `LIR_OpVisitState::visit` (`<unknown>`)

|     % | Samples | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 50.0% |       3 | `LinearScan::compute_local_live_sets` | `<unknown>` |
| 33.3% |       2 | `LinearScan::build_intervals`         | `<unknown>` |
| 16.7% |       1 | `LinearScan::assign_reg_num`          | `<unknown>` |

##### `inflate` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       6 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller             | Location                                                                                 |
| ----: | ------: | ------------------ | ---------------------------------------------------------------------------------------- |
| 16.7% |       1 | `<init>`           | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector`              |
| 16.7% |       1 | `argumentsCount`   | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt`                         |
| 16.7% |       1 | `filterNotNullTo`  | `kotlin.collections.ArraysKt___ArraysKt`                                                 |
| 16.7% |       1 | `outerClassSymbol` | `org.jetbrains.kotlin.fir.analysis.checkers.FirHelpersKt`                                |
| 16.7% |       1 | `reduceCandidates` | `org.jetbrains.kotlin.fir.resolve.calls.overloads.FirOverloadByLambdaReturnTypeResolver` |

##### `_platform_memmove` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 20.0% |       1 | `ImmutableOopMapBuilder::build` | `<unknown>` |
| 20.0% |       1 | `Node::add_req`                 | `<unknown>` |
| 20.0% |       1 | `Type::Initialize`              | `<unknown>` |
| 20.0% |       1 | `inflate`                       | `<unknown>` |
| 20.0% |       1 | `nmethod::nmethod`              | `<unknown>` |

##### `posix_madvise` (`<unknown>`)

|      % | Samples | Caller        | Location    |
| -----: | ------: | ------------- | ----------- |
| 100.0% |       5 | `free_medium` | `<unknown>` |

##### `vmSymbols::find_sid` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       5 | `ciObjectFactory::get_symbol` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       5 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|     % | Samples | Caller                    | Location                                                                                  |
| ----: | ------: | ------------------------- | ----------------------------------------------------------------------------------------- |
| 20.0% |       1 | `buildSmartCastStatement` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`                                |
| 20.0% |       1 | `childContext$default`    | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext`                      |
| 20.0% |       1 | `data$lambda$0`           | `kotlin.reflect.jvm.internal.KClassImpl`                                                  |
| 20.0% |       1 | `isInplaceCallEndMarker`  | `org.jetbrains.kotlin.codegen.inline.InlineArgumentsInPlaceKt`                            |
| 20.0% |       1 | `parseMethodDescription`  | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaMethodBase$Companion` |

##### `ClassFileParser::skip_over_field_signature` (`<unknown>`)

|     % | Samples | Caller                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 50.0% |       2 | `ClassFileParser::parse_localvariable_table`     | `<unknown>` |
| 50.0% |       2 | `ClassFileParser::verify_legal_method_signature` | `<unknown>` |

##### `ImmutableOopMap::update_register_map` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       4 | `frame::sender_for_compiled_frame` | `<unknown>` |

##### `SymbolTable::lookup_only` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       4 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `sanitizeStackTrace` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller                    | Location                         |
| -----: | ------: | ------------------------- | -------------------------------- |
| 100.0% |       4 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Caller                                                                             | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 50.0% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |
| 50.0% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`  | `<unknown>` |

##### `G1CardSetHashTable::get_or_add` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       3 | `G1CardSet::add_card` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |       3 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `itable stub` (`<unknown>`)

|     % | Samples | Caller                  | Location                                                                               |
| ----: | ------: | ----------------------- | -------------------------------------------------------------------------------------- |
| 33.3% |       1 | `addAll`                | `java.util.AbstractCollection`                                                         |
| 33.3% |       1 | `isDeprecatedInJavaDoc` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaModifierListOwner` |
| 33.3% |       1 | `lookahead`             | `org.jetbrains.kotlin.parsing.AbstractKotlinParsing`                                   |

##### `processCandidatesWithGivenImplicitReceiverAsValue` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`)

|     % | Samples | Caller                                                     | Location                                                           |
| ----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------ |
| 50.0% |       1 | `access$processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |
| 50.0% |       1 | `runResolverForNoReceiver`                                 | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |

##### `shouldWeSkipConstraint` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

|      % | Samples | Caller                    | Location                                                                     |
| -----: | ------: | ------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |       2 | `processGivenConstraints` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `hasNext` (`kotlin.collections.ReversedListReadOnly$listIterator$1`)

|     % | Samples | Caller                                              | Location                                                           |
| ----: | ------: | --------------------------------------------------- | ------------------------------------------------------------------ |
| 50.0% |       1 | `processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |
| 50.0% |       1 | `toArray`                                           | `kotlin.jvm.internal.CollectionToArray`                            |

##### `G1CardSet::add_card` (`<unknown>`)

|      % | Samples | Caller                                                                                                 | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |       2 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1CodeRootSet::add` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       2 | `nmethod::oops_do` | `<unknown>` |

##### `<init>` (`org.jetbrains.kotlin.fir.builder.AbstractRawFirBuilder$$Lambda.0x000000700153fcf8`)

|      % | Samples | Caller             | Location                                     |
| -----: | ------: | ------------------ | -------------------------------------------- |
| 100.0% |       1 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `<init>` (`org.jetbrains.kotlin.fir.expressions.FirExpression`)

|      % | Samples | Caller   | Location                                             |
| -----: | ------: | -------- | ---------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.expressions.FirAnnotation` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.substitution.AbstractConeSubstitutor`)

|      % | Samples | Caller   | Location                                                             |
| -----: | ------: | -------- | -------------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.resolve.substitution.ConeSubstitutorByMap` |

##### `<init>` (`org.jetbrains.kotlin.fir.types.ConeKotlinTypeProjection`)

|      % | Samples | Caller   | Location                                                  |
| -----: | ------: | -------- | --------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.types.ConeKotlinTypeProjection` |

##### `<init>` (`org.jetbrains.kotlin.ir.builders.IrStatementsBuilder`)

|      % | Samples | Caller   | Location                                              |
| -----: | ------: | -------- | ----------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.ir.builders.IrBlockBodyBuilder` |

##### `<init>` (`org.jetbrains.kotlin.protobuf.GeneratedMessageLite$ExtendableMessage`)

|      % | Samples | Caller   | Location                                         |
| -----: | ------: | -------- | ------------------------------------------------ |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.metadata.ProtoBuf$Package` |

##### `<init>` (`org.jetbrains.kotlin.resolve.calls.inference.components.TypeVariableDependencyInformationProvider`)

|      % | Samples | Caller                        | Location                                                                         |
| -----: | ------: | ----------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |       1 | `findTypeVariableForFixation` | `org.jetbrains.kotlin.resolve.calls.inference.components.VariableFixationFinder` |

##### `<init>` (`org.jetbrains.org.objectweb.asm.FieldVisitor`)

|      % | Samples | Caller   | Location                                       |
| -----: | ------: | -------- | ---------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.org.objectweb.asm.FieldVisitor` |

##### `accept` (`org.jetbrains.kotlin.fir.contracts.FirEffectDeclaration`)

|      % | Samples | Caller           | Location                                                                     |
| -----: | ------: | ---------------- | ---------------------------------------------------------------------------- |
| 100.0% |       1 | `acceptChildren` | `org.jetbrains.kotlin.fir.contracts.impl.FirResolvedContractDescriptionImpl` |

##### `accept` (`org.jetbrains.kotlin.fir.references.FirThisReference`)

|      % | Samples | Caller         | Location                                                                                |
| -----: | ------: | -------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       1 | `checkElement` | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |

##### `accept` (`org.jetbrains.kotlin.ir.expressions.IrGetValue`)

|      % | Samples | Caller           | Location                                                       |
| -----: | ------: | ---------------- | -------------------------------------------------------------- |
| 100.0% |       1 | `acceptChildren` | `org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression` |

##### `acceptChildren` (`org.jetbrains.kotlin.ir.declarations.IrFunction`)

|      % | Samples | Caller         | Location                                                       |
| -----: | ------: | -------------- | -------------------------------------------------------------- |
| 100.0% |       1 | `visitElement` | `org.jetbrains.kotlin.backend.jvm.ir.IrInlineReferenceLocator` |

##### `addConstantUtf8` (`org.jetbrains.org.objectweb.asm.SymbolTable`)

|      % | Samples | Caller   | Location                                       |
| -----: | ------: | -------- | ---------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.org.objectweb.asm.MethodWriter` |

##### `addLocalVariableAlias` (`org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem`)

|      % | Samples | Caller                       | Location                                                   |
| -----: | ------: | ---------------------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `exitVariableInitialization` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer` |

##### `addSmartcastIfNeeded` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`)

|      % | Samples | Caller                                                       | Location                                                                                      |
| -----: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `transformFunctionCallInternal$org_jetbrains_kotlin_resolve` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `advance` (`org.jetbrains.kotlin.lexer._JetLexer`)

|      % | Samples | Caller        | Location                         |
| -----: | ------: | ------------- | -------------------------------- |
| 100.0% |       1 | `locateToken` | `com.intellij.lexer.FlexAdapter` |

##### `applyResultsOfAnalyzedLambdaToCandidateSystem` (`org.jetbrains.kotlin.fir.resolve.inference.PostponedArgumentsAnalyzer`)

|      % | Samples | Caller          | Location                                                                |
| -----: | ------: | --------------- | ----------------------------------------------------------------------- |
| 100.0% |       1 | `analyzeLambda` | `org.jetbrains.kotlin.fir.resolve.inference.PostponedArgumentsAnalyzer` |

##### `approximateTo` (`org.jetbrains.kotlin.types.AbstractTypeApproximator`)

|      % | Samples | Caller                         | Location                                              |
| -----: | ------: | ------------------------------ | ----------------------------------------------------- |
| 100.0% |       1 | `approximateSimpleToSuperType` | `org.jetbrains.kotlin.types.AbstractTypeApproximator` |

##### `<init>` (`java.lang.Object`)

|      % | Samples | Caller   | Location                                                                        |
| -----: | ------: | -------- | ------------------------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.codegen.optimization.temporaryVals.TemporaryValsAnalyzer` |

##### `<init>` (`java.util.ArrayList`)

|      % | Samples | Caller          | Location                                           |
| -----: | ------: | --------------- | -------------------------------------------------- |
| 100.0% |       1 | `toMutableList` | `kotlin.collections.CollectionsKt___CollectionsKt` |

##### `<init>` (`kotlin.reflect.jvm.internal.impl.name.FqName`)

|      % | Samples | Caller     | Location                                                             |
| -----: | ------: | ---------- | -------------------------------------------------------------------- |
| 100.0% |       1 | `<clinit>` | `kotlin.reflect.jvm.internal.impl.builtins.jvm.JavaToKotlinClassMap` |

##### `<init>` (`kotlinx.collections.immutable.implementations.persistentOrderedSet.Links`)

|      % | Samples | Caller   | Location                                                                   |
| -----: | ------: | -------- | -------------------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `kotlinx.collections.immutable.implementations.persistentOrderedSet.Links` |

##### `SH` (`java.util.zip.ZipUtils`)

|      % | Samples | Caller   | Location                 |
| -----: | ------: | -------- | ------------------------ |
| 100.0% |       1 | `CENCOM` | `java.util.zip.ZipUtils` |

##### `add` (`java.util.ArrayList`)

|      % | Samples | Caller                  | Location                                                    |
| -----: | ------: | ----------------------- | ----------------------------------------------------------- |
| 100.0% |       1 | `writeParameterTypeEnd` | `org.jetbrains.kotlin.codegen.signature.JvmSignatureWriter` |

##### `add` (`kotlinx.collections.immutable.implementations.immutableList.SmallPersistentVector`)

|      % | Samples | Caller           | Location                                           |
| -----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% |       1 | `addImplication` | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem` |

##### `areEqual` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller                                       | Location                                                   |
| -----: | ------: | -------------------------------------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `shouldGenerateAnnotationsOnValueParameters` | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen` |

##### `charAt` (`java.lang.String`)

|      % | Samples | Caller                       | Location                               |
| -----: | ------: | ---------------------------- | -------------------------------------- |
| 100.0% |       1 | `getArgumentsAndReturnSizes` | `org.jetbrains.org.objectweb.asm.Type` |

##### `checkElementIndex$kotlin_stdlib` (`kotlin.collections.AbstractList$Companion`)

|      % | Samples | Caller | Location                       |
| -----: | ------: | ------ | ------------------------------ |
| 100.0% |       1 | `get`  | `kotlin.enums.EnumEntriesList` |

##### `collectionSizeOrDefault` (`kotlin.collections.CollectionsKt__IterablesKt`)

|      % | Samples | Caller      | Location                                                       |
| -----: | ------: | ----------- | -------------------------------------------------------------- |
| 100.0% |       1 | `rigidType` | `org.jetbrains.kotlin.fir.deserialization.FirTypeDeserializer` |

##### `computeAllFrames` (`jdk.internal.org.objectweb.asm.MethodWriter`)

|      % | Samples | Caller      | Location                                      |
| -----: | ------: | ----------- | --------------------------------------------- |
| 100.0% |       1 | `visitMaxs` | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `copyOf` (`java.util.Arrays`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       1 | `copyOf` | `java.util.Arrays` |

##### `copyOfRange` (`java.util.Arrays`)

|      % | Samples | Caller      | Location                 |
| -----: | ------: | ----------- | ------------------------ |
| 100.0% |       1 | `newString` | `java.lang.StringLatin1` |

##### `ensureCapacityInternal` (`java.lang.AbstractStringBuilder`)

|      % | Samples | Caller   | Location                          |
| -----: | ------: | -------- | --------------------------------- |
| 100.0% |       1 | `append` | `java.lang.AbstractStringBuilder` |

##### `equals` (`java.lang.Object`)

|      % | Samples | Caller     | Location                         |
| -----: | ------: | ---------- | -------------------------------- |
| 100.0% |       1 | `areEqual` | `kotlin.jvm.internal.Intrinsics` |

##### `getAttribute` (`jdk.internal.jimage.ImageLocation`)

|      % | Samples | Caller             | Location                            |
| -----: | ------: | ------------------ | ----------------------------------- |
| 100.0% |       1 | `getContentOffset` | `jdk.internal.jimage.ImageLocation` |

##### `G1CMBitMap::iterate` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |       1 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CMTask::make_reference_grey` (`<unknown>`)

|      % | Samples | Caller                                                                                         | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1CardSet::coarsen_container` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `G1CardSet::add_card` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `G1CMTask::make_reference_grey` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       1 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |       1 | `G1ParScanThreadState::steal_and_trim_queue` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|      % | Samples | Caller                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `g1_post_barrier_slow` (`<unknown>`)

|      % | Samples | Caller                                             | Location                                         |
| -----: | ------: | -------------------------------------------------- | ------------------------------------------------ |
| 100.0% |       1 | `filterOutEquivalentSupertypesWithSameConstructor` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |       1 | `G1CMTask::drain_local_queue` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `G1CMObjArrayProcessor::process_obj` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       1 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `void OopOopIterateDispatch<G1ScanCardClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                          | Location    |
| -----: | ------: | ------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>` | `<unknown>` |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

|      % | Samples | Caller         | Location                                          |
| -----: | ------: | -------------- | ------------------------------------------------- |
| 100.0% |       1 | `visitVarInsn` | `org.jetbrains.org.objectweb.asm.tree.MethodNode` |

##### `I2C/C2I adapters(0xbbb)` (`<unknown>`)

|      % | Samples | Caller         | Location                                                                        |
| -----: | ------: | -------------- | ------------------------------------------------------------------------------- |
| 100.0% |       1 | `visitElement` | `org.jetbrains.kotlin.backend.jvm.lower.RecordEnclosingMethodsLowering$lower$1` |

##### `I2C/C2I adapters(0xbbbbab)` (`<unknown>`)

|      % | Samples | Caller                                                      | Location                                                                                      |
| -----: | ------: | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `transformBlockInCurrentScope$org_jetbrains_kotlin_resolve` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `vtable stub` (`<unknown>`)

|      % | Samples | Caller   | Location            |
| -----: | ------: | -------- | ------------------- |
| 100.0% |       1 | `putVal` | `java.util.HashMap` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                   | Location                                                |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 66.5% |     868 | `_pthread_start`                           | `<unknown>`                                             |
| 66.5% |     868 | `thread_start`                             | `<unknown>`                                             |
| 66.4% |     867 | `Thread::call_run`                         | `<unknown>`                                             |
| 66.4% |     867 | `thread_native_entry`                      | `<unknown>`                                             |
| 62.2% |     812 | `CompileBroker::compiler_thread_loop`      | `<unknown>`                                             |
| 62.2% |     812 | `JavaThread::thread_main_inner`            | `<unknown>`                                             |
| 61.2% |     799 | `CompileBroker::invoke_compiler_on_method` | `<unknown>`                                             |
| 42.8% |     558 | `C2Compiler::compile_method`               | `<unknown>`                                             |
| 42.6% |     556 | `Compile::Compile`                         | `<unknown>`                                             |
| 32.4% |     423 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`             |
| 32.4% |     423 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`             |
| 26.7% |     348 | `invoke`                                   | `java.lang.invoke.LambdaForm$MH.0x0000007001009800`     |
| 26.7% |     348 | `invoke`                                   | `java.lang.reflect.Method`                              |
| 26.7% |     348 | `invoke`                                   | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 26.7% |     348 | `invokeExact_MT`                           | `java.lang.invoke.Invokers$Holder`                      |
| 26.7% |     348 | `invokeImpl`                               | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 26.7% |     348 | `invokeStatic`                             | `java.lang.invoke.LambdaForm$DMH.0x0000007001008400`    |
| 26.7% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
| 26.7% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`  |
| 26.6% |     347 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|     % | Samples | Function                                   | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 62.2% |     812 | `CompileBroker::compiler_thread_loop`      | `<unknown>` |
| 61.2% |     799 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
| 42.8% |     558 | `C2Compiler::compile_method`               | `<unknown>` |
| 42.6% |     556 | `Compile::Compile`                         | `<unknown>` |
| 21.5% |     280 | `Compile::Code_Gen`                        | `<unknown>` |
| 17.6% |     230 | `Compilation::Compilation`                 | `<unknown>` |
| 17.6% |     230 | `Compilation::compile_method`              | `<unknown>` |
| 15.7% |     205 | `Compile::Optimize`                        | `<unknown>` |
| 15.6% |     204 | `Compilation::compile_java_method`         | `<unknown>` |
| 11.8% |     154 | `PhaseChaitin::Register_Allocate`          | `<unknown>` |
|  9.3% |     121 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
|  8.0% |     105 | `PhaseIdealLoop::PhaseIdealLoop`           | `<unknown>` |
|  8.0% |     105 | `PhaseIdealLoop::build_and_optimize`       | `<unknown>` |
|  6.4% |      84 | `Compilation::emit_lir`                    | `<unknown>` |
|  6.1% |      79 | `Compilation::build_hir`                   | `<unknown>` |
|  5.7% |      74 | `LinearScan::do_linear_scan`               | `<unknown>` |
|  4.8% |      62 | `Compile::optimize_loops`                  | `<unknown>` |
|  4.5% |      59 | `PhaseIterGVN::optimize`                   | `<unknown>` |
|  4.4% |      57 | `GraphBuilder::GraphBuilder`               | `<unknown>` |
|  4.2% |      55 | `GraphBuilder::iterate_all_blocks`         | `<unknown>` |

##### Native

|     % | Samples | Function                                        | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 66.5% |     868 | `_pthread_start`                                | `<unknown>` |
| 66.5% |     868 | `thread_start`                                  | `<unknown>` |
| 66.4% |     867 | `Thread::call_run`                              | `<unknown>` |
| 66.4% |     867 | `thread_native_entry`                           | `<unknown>` |
| 62.2% |     812 | `JavaThread::thread_main_inner`                 | `<unknown>` |
| 17.7% |     231 | `Compiler::compile_method`                      | `<unknown>` |
|  5.2% |      68 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |
|  4.4% |      58 | `JVM_DefineClassWithSource`                     | `<unknown>` |
|  4.4% |      58 | `Java_java_lang_ClassLoader_defineClass1`       | `<unknown>` |
|  4.4% |      58 | `SystemDictionary::resolve_class_from_stream`   | `<unknown>` |
|  4.4% |      58 | `jvm_define_class_common`                       | `<unknown>` |
|  4.4% |      57 | `IR::IR`                                        | `<unknown>` |
|  4.4% |      57 | `IRScope::IRScope`                              | `<unknown>` |
|  4.4% |      57 | `KlassFactory::create_from_stream`              | `<unknown>` |
|  4.4% |      57 | `Parse::Parse`                                  | `<unknown>` |
|  4.4% |      57 | `ParseGenerator::generate`                      | `<unknown>` |
|  4.1% |      54 | `Parse::do_all_blocks`                          | `<unknown>` |
|  4.1% |      54 | `Parse::do_one_block`                           | `<unknown>` |
|  4.1% |      53 | `ClassFileParser::ClassFileParser`              | `<unknown>` |
|  4.0% |      52 | `WorkerThread::run`                             | `<unknown>` |

##### Ours

|     % | Samples | Function                                   | Location                                                         |
| ----: | ------: | ------------------------------------------ | ---------------------------------------------------------------- |
| 32.4% |     423 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`                      |
| 32.4% |     423 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`                      |
| 26.7% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                     |
| 26.7% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`           |
| 26.6% |     347 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 26.6% |     347 | `doMainNoExit$default`                     | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 26.5% |     346 | `doMainNoExit`                             | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 26.5% |     346 | `exec`                                     | `org.jetbrains.kotlin.cli.common.CLICompiler`                    |
| 25.4% |     332 | `doExecutePhased`                          | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                     |
| 25.4% |     332 | `execImpl`                                 | `org.jetbrains.kotlin.cli.common.CLICompiler`                    |
| 25.4% |     331 | `execute`                                  | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.4% |     331 | `executeAndReturnPipeLineArtifact`         | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.4% |     331 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.2% |     329 | `runPhasedPipeline`                        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.1% |     328 | `invoke`                                   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`      |
| 25.1% |     328 | `invoke`                                   | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`          |
| 25.1% |     328 | `invokeToplevel`                           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`             |
| 25.1% |     328 | `phaseBody`                                | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
| 16.9% |     220 | `executePhase`                             | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
| 12.2% |     159 | `resolveAndCheckFir`                       | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |

##### Standard library

|     % | Samples | Function                               | Location                                              |
| ----: | ------: | -------------------------------------- | ----------------------------------------------------- |
| 26.7% |     348 | `invoke`                               | `java.lang.invoke.LambdaForm$MH.0x0000007001009800`   |
| 26.7% |     348 | `invoke`                               | `java.lang.reflect.Method`                            |
| 26.7% |     348 | `invoke`                               | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 26.7% |     348 | `invokeExact_MT`                       | `java.lang.invoke.Invokers$Holder`                    |
| 26.7% |     348 | `invokeImpl`                           | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 26.7% |     348 | `invokeStatic`                         | `java.lang.invoke.LambdaForm$DMH.0x0000007001008400`  |
|  5.4% |      70 | `read`                                 | `java.util.zip.InflaterInputStream`                   |
|  5.3% |      69 | `inflate`                              | `java.util.zip.Inflater`                              |
|  5.3% |      69 | `inflateBytesBytes`                    | `java.util.zip.Inflater`                              |
|  5.3% |      69 | `read`                                 | `java.io.FilterInputStream`                           |
|  5.3% |      69 | `read`                                 | `java.util.zip.ZipInputStream`                        |
|  4.8% |      62 | `loadClass`                            | `java.lang.ClassLoader`                               |
|  4.5% |      59 | `defineClass`                          | `java.lang.ClassLoader`                               |
|  4.5% |      59 | `defineClass1`                         | `java.lang.ClassLoader`                               |
|  3.9% |      51 | `resumeWith`                           | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |
|  1.1% |      15 | `getValue`                             | `kotlin.SafePublicationLazyImpl`                      |
|  1.1% |      15 | `getValue`                             | `kotlin.SynchronizedLazyImpl`                         |
|  0.8% |      11 | `getValue`                             | `kotlin.UnsafeLazyImpl`                               |
|  0.8% |      10 | `checkNotNullParameter`                | `kotlin.jvm.internal.Intrinsics`                      |
|  0.6% |       8 | `accessor$DescriptorKProperty$lambda0` | `kotlin.reflect.jvm.internal.DescriptorKProperty`     |

##### Garbage collector

|    % | Samples | Function                                                                                               | Location    |
| ---: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 1.4% |      18 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region`                     | `<unknown>` |
| 1.4% |      18 | `G1RebuildRSAndScrubTask::work`                                                                        | `<unknown>` |
| 1.4% |      18 | `HeapRegionManager::par_iterate`                                                                       | `<unknown>` |
| 1.3% |      17 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                               | `<unknown>` |
| 1.2% |      16 | `G1CMConcurrentMarkingTask::work`                                                                      | `<unknown>` |
| 1.2% |      16 | `G1CMTask::do_marking_step`                                                                            | `<unknown>` |
| 1.2% |      16 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                      | `<unknown>` |
| 1.1% |      15 | `G1EvacuateRegionsBaseTask::work`                                                                      | `<unknown>` |
| 1.1% |      14 | `void G1CMTask::process_grey_task_entry<true>`                                                         | `<unknown>` |
| 0.8% |      11 | `G1CMBitMap::iterate`                                                                                  | `<unknown>` |
| 0.8% |      11 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| 0.8% |      10 | `G1ParScanThreadState::trim_queue_to_threshold`                                                        | `<unknown>` |
| 0.7% |       9 | `G1EvacuateRegionsTask::evacuate_live_objects`                                                         | `<unknown>` |
| 0.7% |       9 | `G1ParEvacuateFollowersClosure::do_void`                                                               | `<unknown>` |
| 0.6% |       8 | `G1CMTask::drain_local_queue`                                                                          | `<unknown>` |
| 0.6% |       8 | `G1CardSet::add_card`                                                                                  | `<unknown>` |
| 0.6% |       8 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`         | `<unknown>` |
| 0.5% |       6 | `G1EvacuateRegionsTask::scan_roots`                                                                    | `<unknown>` |
| 0.4% |       5 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                      | `<unknown>` |
| 0.3% |       4 | `G1CollectedHeap::register_nmethod`                                                                    | `<unknown>` |

##### JIT

|    % | Samples | Function                     | Location    |
| ---: | ------: | ---------------------------- | ----------- |
| 0.5% |       7 | `I2C/C2I adapters(0xb)`      | `<unknown>` |
| 0.5% |       7 | `I2C/C2I adapters(0xbb)`     | `<unknown>` |
| 0.2% |       3 | `itable stub`                | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xba)`     | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbb)`    | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbbbab)` | `<unknown>` |
| 0.1% |       1 | `vtable stub`                | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     868 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     867 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     867 | `_pthread_start` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     812 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     812 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     799 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |     558 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |     556 | `C2Compiler::compile_method` | `<unknown>` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     423 | `main` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x0000007001009800`)

|      % | Samples | Caller           | Location                           |
| -----: | ------: | ---------------- | ---------------------------------- |
| 100.0% |     348 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invoke` (`java.lang.reflect.Method`)

|      % | Samples | Caller                                  | Location                                                                |
| -----: | ------: | --------------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |     348 | `run`                                   | `org.jetbrains.kotlin.preloading.Preloader`                             |
|   0.3% |       1 | `parsePreprocessedCommandLineArguments` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |     348 | `invoke` | `java.lang.reflect.Method` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Caller       | Location                                          |
| -----: | ------: | ------------ | ------------------------------------------------- |
| 100.0% |     348 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|   2.0% |       7 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`         |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller   | Location                                          |
| -----: | ------: | -------- | ------------------------------------------------- |
| 100.0% |     348 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x0000007001008400`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |     348 | `invoke` | `java.lang.invoke.LambdaForm$MH.0x0000007001009800` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     348 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x0000007001008400` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|      % | Samples | Caller | Location                                     |
| -----: | ------: | ------ | -------------------------------------------- |
| 100.0% |     348 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMain` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     347 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `doMainNoExit$default` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller   | Location                                                |
| -----: | ------: | -------- | ------------------------------------------------------- |
| 100.0% |     347 | `doMain` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller                 | Location                                                |
| -----: | ------: | ---------------------- | ------------------------------------------------------- |
| 100.0% |     346 | `doMainNoExit$default` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller         | Location                                                |
| -----: | ------: | -------------- | ------------------------------------------------------- |
| 100.0% |     346 | `doMainNoExit` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
| 100.0% |     346 | `exec`         | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `doExecutePhased` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller            | Location                                      |
| -----: | ------: | ----------------- | --------------------------------------------- |
| 100.0% |     332 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`  |
| 100.0% |     332 | `execImpl`        | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execImpl` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller | Location                                      |
| -----: | ------: | ------ | --------------------------------------------- |
| 100.0% |     332 | `exec` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execute` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller            | Location                                     |
| -----: | ------: | ----------------- | -------------------------------------------- |
| 100.0% |     331 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |     331 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller    | Location                                                |
| -----: | ------: | --------- | ------------------------------------------------------- |
| 100.0% |     331 | `execute` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `runPhasedPipeline` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                             | Location                                                |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 100.0% |     329 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Caller           | Location                                             |
| -----: | ------: | ---------------- | ---------------------------------------------------- |
| 100.0% |     328 | `invokeToplevel` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Caller     | Location                                                          |
| -----: | ------: | ---------- | ----------------------------------------------------------------- |
| 100.0% |     328 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
|   5.2% |      17 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
|   1.2% |       4 | `runPhase` | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |

##### `invokeToplevel` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Caller              | Location                                                |
| -----: | ------: | ------------------- | ------------------------------------------------------- |
| 100.0% |     328 | `runPhasedPipeline` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `phaseBody` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|      % | Samples | Caller      | Location                                                |
| -----: | ------: | ----------- | ------------------------------------------------------- |
| 100.0% |     328 | `invoke`    | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |
| 100.0% |     328 | `phaseBody` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`       |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     280 | `Compile::Compile` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |     231 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     230 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     230 | `Compilation::Compilation` | `<unknown>` |

##### `executePhase` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`)

|      % | Samples | Caller         | Location                                                         |
| -----: | ------: | -------------- | ---------------------------------------------------------------- |
| 100.0% |     220 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
| 100.0% |     220 | `phaseBody`    | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     205 | `Compile::Compile` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |     204 | `Compilation::compile_method` | `<unknown>` |

##### `resolveAndCheckFir` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`)

|      % | Samples | Caller         | Location                                                         |
| -----: | ------: | -------------- | ---------------------------------------------------------------- |
| 100.0% |     159 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |     154 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 51.2% |      62 | `Compile::optimize_loops` | `<unknown>` |
| 48.8% |      59 | `Compile::Optimize`       | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     105 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     105 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      84 | `Compilation::compile_java_method` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      79 | `Compilation::compile_java_method` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      74 | `Compilation::emit_lir` | `<unknown>` |

##### `read` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Caller     | Location                       |
| ----: | ------: | ---------- | ------------------------------ |
| 98.6% |      69 | `read`     | `java.util.zip.ZipInputStream` |
|  1.4% |       1 | `getBytes` | `jdk.internal.loader.Resource` |

##### `inflate` (`java.util.zip.Inflater`)

|     % | Samples | Caller                         | Location                                                          |
| ----: | ------: | ------------------------------ | ----------------------------------------------------------------- |
| 98.6% |      68 | `read`                         | `java.util.zip.InflaterInputStream`                               |
|  1.4% |       1 | `contentsToByteArray$lambda$0` | `org.jetbrains.kotlin.cli.jvm.compiler.jarfs.ZipImplementationKt` |
|  1.4% |       1 | `inflate`                      | `java.util.zip.Inflater`                                          |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

|      % | Samples | Caller    | Location                 |
| -----: | ------: | --------- | ------------------------ |
| 100.0% |      69 | `inflate` | `java.util.zip.Inflater` |

##### `read` (`java.io.FilterInputStream`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |      69 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
|   1.4% |       1 | `read`                   | `java.io.PushbackInputStream`                          |

##### `read` (`java.util.zip.ZipInputStream`)

|      % | Samples | Caller | Location                    |
| -----: | ------: | ------ | --------------------------- |
| 100.0% |      69 | `read` | `java.io.FilterInputStream` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|      % | Samples | Caller              | Location                 |
| -----: | ------: | ------------------- | ------------------------ |
| 100.0% |      68 | `inflateBytesBytes` | `java.util.zip.Inflater` |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      62 | `Compile::Optimize` | `<unknown>` |

##### `loadClass` (`java.lang.ClassLoader`)

|     % | Samples | Caller            | Location                                                                                      |
| ----: | ------: | ----------------- | --------------------------------------------------------------------------------------------- |
| 98.4% |      61 | `loadClass`       | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                                      |
|  1.6% |       1 | `_init_$lambda$0` | `org.jetbrains.kotlin.scripting.definitions.ScriptCompilationConfigurationFromLegacyTemplate` |
|  1.6% |       1 | `loadClass`       | `java.lang.ClassLoader`                                                                       |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|     % | Samples | Caller                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 62.7% |      37 | `Compile::Optimize`                        | `<unknown>` |
| 25.4% |      15 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
|  6.8% |       4 | `PhaseMacroExpand::expand_macro_nodes`     | `<unknown>` |
|  3.4% |       2 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |
|  1.7% |       1 | `Compile::inline_incrementally_cleanup`    | `<unknown>` |

##### `defineClass` (`java.lang.ClassLoader`)

|      % | Samples | Caller        | Location                                                 |
| -----: | ------: | ------------- | -------------------------------------------------------- |
| 100.0% |      59 | `defineClass` | `java.lang.ClassLoader`                                  |
| 100.0% |      59 | `findClass`   | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `defineClass1` (`java.lang.ClassLoader`)

|      % | Samples | Caller        | Location                |
| -----: | ------: | ------------- | ----------------------- |
| 100.0% |      59 | `defineClass` | `java.lang.ClassLoader` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|      % | Samples | Caller                                    | Location    |
| -----: | ------: | ----------------------------------------- | ----------- |
| 100.0% |      58 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|      % | Samples | Caller         | Location                |
| -----: | ------: | -------------- | ----------------------- |
| 100.0% |      58 | `defineClass1` | `java.lang.ClassLoader` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      58 | `jvm_define_class_common` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      58 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      57 | `IRScope::IRScope` | `<unknown>` |

##### `IR::IR` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      57 | `Compilation::build_hir` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

|      % | Samples | Caller   | Location    |
| -----: | ------: | -------- | ----------- |
| 100.0% |      57 | `IR::IR` | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|     % | Samples | Caller                                               | Location    |
| ----: | ------: | ---------------------------------------------------- | ----------- |
| 98.2% |      56 | `SystemDictionary::resolve_class_from_stream`        | `<unknown>` |
|  1.8% |       1 | `SystemDictionary::resolve_hidden_class_from_stream` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      57 | `ParseGenerator::generate` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      57 | `Compile::Compile`                 | `<unknown>` |
|  52.6% |      30 | `PredictedCallGenerator::generate` | `<unknown>` |
|  47.4% |      27 | `Parse::do_call`                   | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      55 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
|  54.5% |      30 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      54 | `Parse::Parse` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |      54 | `Parse::do_all_blocks` | `<unknown>` |

##### `ClassFileParser::ClassFileParser` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      53 | `KlassFactory::create_from_stream` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      52 | `Thread::call_run` | `<unknown>` |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Caller                  | Location                                                              |
| ----: | ------: | ----------------------- | --------------------------------------------------------------------- |
| 90.2% |      46 | `resumeTask`            | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`    |
| 47.1% |      24 | `processCandidate`      | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |
|  2.0% |       1 | `resumeCancellableWith` | `kotlinx.coroutines.internal.DispatchedContinuationKt`                |
|  2.0% |       1 | `run`                   | `kotlinx.coroutines.DispatchedTask`                                   |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      18 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      18 | `WorkerThread::run` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      18 | `G1RebuildRSAndScrubTask::work` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Caller                                                                             | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 88.2% |      15 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`  | `<unknown>` |
| 11.8% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      16 | `WorkerThread::run` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      16 | `G1CMConcurrentMarkingTask::work` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|      % | Samples | Caller                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |      16 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `getValue` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Caller                   | Location                                                                        |
| ----: | ------: | ------------------------ | ------------------------------------------------------------------------------- |
| 53.3% |       8 | `getJavaField`           | `kotlin.reflect.jvm.internal.DescriptorKProperty`                               |
| 20.0% |       3 | `getCallablesIndex`      | `org.jetbrains.kotlin.fir.scopes.impl.FirClassDeclaredMemberScopeImpl`          |
| 13.3% |       2 | `getAnnotationInfo`      | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer` |
| 13.3% |       2 | `getDeclarations`        | `org.jetbrains.kotlin.fir.java.FirLazyJavaDeclarationList`                      |
|  6.7% |       1 | `getCallableNamesCached` | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope`            |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Caller                                                                  | Location                                                                   |
| ----: | ------: | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 13.3% |       2 | `getAnnotations`                                                        | `org.jetbrains.kotlin.ir.descriptors.IrBasedDeclarationDescriptor`         |
| 13.3% |       2 | `getInstance`                                                           | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$Companion`                  |
| 13.3% |       2 | `getMyChildren`                                                         | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile`                  |
| 13.3% |       2 | `getSuperTypeRefs`                                                      | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass`                  |
|  6.7% |       1 | `getAllBooleanOperatorExpressionCheckers$org_jetbrains_kotlin_checkers` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.ExpressionCheckers` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      15 | `WorkerThread::run` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 57.1% |       8 | `G1CMTask::drain_local_queue` | `<unknown>` |
| 42.9% |       6 | `G1CMBitMap::iterate`         | `<unknown>` |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|     % | Samples | Caller                                                 | Location                                                                                                                        |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| 72.7% |       8 | `resolveVariableAccessAndSelectCandidateImpl$lambda$1` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                                                        |
| 18.2% |       2 | `getClassifierResolverResult`                          | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.PlainJavaClassifierType`                                              |
| 18.2% |       2 | `getReversedFilteredLocalScopes`                       | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName`                                                         |
|  9.1% |       1 | `getSyntheticCallGenerator`                            | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformer$BodyResolveTransformerComponents` |

##### `G1CMBitMap::iterate` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      11 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |      11 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller            | Location                                                                                                                 |
| ----: | ------: | ----------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 10.0% |       1 | `<init>`          | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector`                                              |
| 10.0% |       1 | `argumentsCount`  | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt`                                                         |
| 10.0% |       1 | `check`           | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirMissingDependencySupertypeInQualifiedAccessExpressionsChecker` |
| 10.0% |       1 | `check`           | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirProjectionsOnNonClassTypeArgumentChecker`                      |
| 10.0% |       1 | `filterNotNullTo` | `kotlin.collections.ArraysKt___ArraysKt`                                                                                 |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|     % | Samples | Caller                                                              | Location    |
| ----: | ------: | ------------------------------------------------------------------- | ----------- |
| 30.0% |       3 | `G1ParEvacuateFollowersClosure::do_void`                            | `<unknown>` |
| 30.0% |       3 | `G1ParScanThreadState::steal_and_trim_queue`                        | `<unknown>` |
| 30.0% |       3 | `G1ScanHRForRegionClosure::scan_memregion`                          | `<unknown>` |
| 10.0% |       1 | `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       9 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       9 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |

##### `accessor$DescriptorKProperty$lambda0` (`kotlin.reflect.jvm.internal.DescriptorKProperty`)

|      % | Samples | Caller   | Location                                                    |
| -----: | ------: | -------- | ----------------------------------------------------------- |
| 100.0% |       8 | `invoke` | `kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$0` |

##### `G1CMTask::drain_local_queue` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 50.0% |       4 | `G1CMBitMap::iterate`       | `<unknown>` |
| 50.0% |       4 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CardSet::add_card` (`<unknown>`)

|     % | Samples | Caller                                                                                                                | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------- | ----------- |
| 87.5% |       7 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                | `<unknown>` |
| 12.5% |       1 | `G1CardSet::add_card`                                                                                                 | `<unknown>` |
| 12.5% |       1 | `G1CardSet::transfer_cards_in_howl`                                                                                   | `<unknown>` |
| 12.5% |       1 | `void OopOopIterateBoundedDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       8 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller                     | Location                                                                                                           |
| ----: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 14.3% |       1 | `<init>`                   | `org.jetbrains.kotlin.resolve.constants.AnnotationValue`                                                           |
| 14.3% |       1 | `addPossibleNewConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
| 14.3% |       1 | `getFileOrNull`            | `org.jetbrains.kotlin.ir.util.IrUtilsKt`                                                                           |
| 14.3% |       1 | `isInvokeSuspendOfLambda`  | `org.jetbrains.kotlin.backend.jvm.ir.JvmIrCoroutineUtilsKt`                                                        |
| 14.3% |       1 | `isPrimitiveType`          | `org.jetbrains.kotlin.backend.jvm.mapping.IrTypeCheckerContextForTypeMapping`                                      |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|     % | Samples | Caller                    | Location                                                             |
| ----: | ------: | ------------------------- | -------------------------------------------------------------------- |
| 14.3% |       1 | `addType`                 | `jdk.internal.org.objectweb.asm.SymbolTable`                         |
| 14.3% |       1 | `buildSmartCastStatement` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`           |
| 14.3% |       1 | `childContext$default`    | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext` |
| 14.3% |       1 | `containingNonLocalClass` | `org.jetbrains.kotlin.fir.FirVisibilityCheckerKt`                    |
| 14.3% |       1 | `data$lambda$0`           | `kotlin.reflect.jvm.internal.KClassImpl`                             |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       6 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       5 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1CollectedHeap::register_nmethod` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       4 | `nmethod::nmethod` | `<unknown>` |

##### `itable stub` (`<unknown>`)

|     % | Samples | Caller                  | Location                                                                               |
| ----: | ------: | ----------------------- | -------------------------------------------------------------------------------------- |
| 33.3% |       1 | `addAll`                | `java.util.AbstractCollection`                                                         |
| 33.3% |       1 | `isDeprecatedInJavaDoc` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaModifierListOwner` |
| 33.3% |       1 | `lookahead`             | `org.jetbrains.kotlin.parsing.AbstractKotlinParsing`                                   |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

|      % | Samples | Caller         | Location                                          |
| -----: | ------: | -------------- | ------------------------------------------------- |
| 100.0% |       1 | `visitVarInsn` | `org.jetbrains.org.objectweb.asm.tree.MethodNode` |

##### `I2C/C2I adapters(0xbbb)` (`<unknown>`)

|      % | Samples | Caller         | Location                                                                        |
| -----: | ------: | -------------- | ------------------------------------------------------------------------------- |
| 100.0% |       1 | `visitElement` | `org.jetbrains.kotlin.backend.jvm.lower.RecordEnclosingMethodsLowering$lower$1` |

##### `I2C/C2I adapters(0xbbbbab)` (`<unknown>`)

|      % | Samples | Caller                                                      | Location                                                                                      |
| -----: | ------: | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `transformBlockInCurrentScope$org_jetbrains_kotlin_resolve` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `vtable stub` (`<unknown>`)

|      % | Samples | Caller   | Location            |
| -----: | ------: | -------- | ------------------- |
| 100.0% |       1 | `putVal` | `java.util.HashMap` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 99.9% |     867 | `thread_native_entry` | `<unknown>` |
|  0.1% |       1 | `ThreadJavaMain`      | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     868 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 93.7% |     812 | `JavaThread::thread_main_inner` | `<unknown>` |
|  6.0% |      52 | `WorkerThread::run`             | `<unknown>` |
|  0.2% |       2 | `WatcherThread::run`            | `<unknown>` |
|  0.1% |       1 | `ConcurrentGCThread::run`       | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     867 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 98.4% |     799 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
|  1.6% |      13 | `CompileQueue::get`                        | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Callee                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     812 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 69.8% |     558 | `C2Compiler::compile_method`    | `<unknown>` |
| 28.9% |     231 | `Compiler::compile_method`      | `<unknown>` |
|  0.4% |       3 | `CompilationLog::log_compile`   | `<unknown>` |
|  0.4% |       3 | `ciEnv::ciEnv`                  | `<unknown>` |
|  0.3% |       2 | `ciEnv::get_method_from_handle` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|     % | Samples | Callee             | Location    |
| ----: | ------: | ------------------ | ----------- |
| 99.6% |     556 | `Compile::Compile` | `<unknown>` |
|  0.4% |       2 | `Chunk::next_chop` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 50.4% |     280 | `Compile::Code_Gen`                      | `<unknown>` |
| 36.9% |     205 | `Compile::Optimize`                      | `<unknown>` |
| 10.3% |      57 | `ParseGenerator::generate`               | `<unknown>` |
|  1.4% |       8 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
|  0.2% |       1 | `Arena::Arena`                           | `<unknown>` |

##### `main` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Callee | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     423 | `run`  | `org.jetbrains.kotlin.preloading.Preloader` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

|     % | Samples | Callee           | Location                                               |
| ----: | ------: | ---------------- | ------------------------------------------------------ |
| 82.3% |     348 | `invoke`         | `java.lang.reflect.Method`                             |
| 17.5% |      74 | `preloadClasses` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
|  0.2% |       1 | `joining`        | `java.util.stream.Collectors`                          |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x0000007001009800`)

|      % | Samples | Callee         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     348 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x0000007001008400` |

##### `invoke` (`java.lang.reflect.Method`)

|      % | Samples | Callee                  | Location                                          |
| -----: | ------: | ----------------------- | ------------------------------------------------- |
| 100.0% |     348 | `invoke`                | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|   0.3% |       1 | `acquireMethodAccessor` | `java.lang.reflect.Method`                        |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee       | Location                                          |
| -----: | ------: | ------------ | ------------------------------------------------- |
| 100.0% |     348 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Callee         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     348 | `invoke`       | `java.lang.invoke.LambdaForm$MH.0x0000007001009800`  |
|   1.1% |       4 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x0000007001234000` |
|   0.9% |       3 | `invokeStatic` | `java.lang.invoke.DirectMethodHandle$Holder`         |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee           | Location                           |
| -----: | ------: | ---------------- | ---------------------------------- |
| 100.0% |     348 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x0000007001008400`)

|      % | Samples | Callee | Location                                     |
| -----: | ------: | ------ | -------------------------------------------- |
| 100.0% |     348 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Callee | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     348 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|     % | Samples | Callee   | Location                                                |
| ----: | ------: | -------- | ------------------------------------------------------- |
| 99.7% |     347 | `doMain` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  0.3% |       1 | `<init>` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |

##### `doMain` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Callee                 | Location                                                |
| -----: | ------: | ---------------------- | ------------------------------------------------------- |
| 100.0% |     347 | `doMainNoExit$default` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit$default` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|     % | Samples | Callee                   | Location                                                |
| ----: | ------: | ------------------------ | ------------------------------------------------------- |
| 99.7% |     346 | `doMainNoExit`           | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  0.3% |       1 | `defaultMessageRenderer` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Callee | Location                                      |
| -----: | ------: | ------ | --------------------------------------------- |
| 100.0% |     346 | `exec` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee                              | Location                                                                |
| -----: | ------: | ----------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |     346 | `exec`                              | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|  96.0% |     332 | `execImpl`                          | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|   2.3% |       8 | `<clinit>`                          | `org.jetbrains.kotlin.cli.common.ArgumentsKt`                           |
|   1.4% |       5 | `parseCommandLineArguments$default` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |
|   0.3% |       1 | `loadClass`                         | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                |

##### `doExecutePhased` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Callee                         | Location                                                |
| -----: | ------: | ------------------------------ | ------------------------------------------------------- |
| 100.0% |     332 | `doExecutePhased`              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
|  99.7% |     331 | `execute`                      | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|   0.3% |       1 | `getDefaultPerformanceManager` | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `execImpl` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee            | Location                                     |
| -----: | ------: | ----------------- | -------------------------------------------- |
| 100.0% |     332 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execute` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |     331 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|     % | Samples | Callee                     | Location                                                |
| ----: | ------: | -------------------------- | ------------------------------------------------------- |
| 99.4% |     329 | `runPhasedPipeline`        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|  0.3% |       1 | `<clinit>`                 | `com.intellij.openapi.util.Disposer`                    |
|  0.3% |       1 | `disposeRootInWriteAction` | `org.jetbrains.kotlin.cli.common.UtilsKt`               |

##### `executeAndReturnPipeLineArtifact$default` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                             | Location                                                |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 100.0% |     331 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `runPhasedPipeline` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|     % | Samples | Callee                     | Location                                                                    |
| ----: | ------: | -------------------------- | --------------------------------------------------------------------------- |
| 99.7% |     328 | `invokeToplevel`           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`                        |
|  0.3% |       1 | `reportToMessageCollector` | `org.jetbrains.kotlin.cli.common.fir.FirDiagnosticsCompilerResultsReporter` |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Callee   | Location                                                |
| -----: | ------: | -------- | ------------------------------------------------------- |
| 100.0% |     328 | `invoke` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Callee          | Location                                                         |
| -----: | ------: | --------------- | ---------------------------------------------------------------- |
| 100.0% |     328 | `phaseBody`     | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
|   4.9% |      16 | `phaseBody`     | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|   1.2% |       4 | `phaseBody`     | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |
|   0.3% |       1 | `setPhaseCount` | `org.jetbrains.kotlin.config.phaser.PhaserState`                 |

##### `invokeToplevel` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Callee   | Location                                                    |
| -----: | ------: | -------- | ----------------------------------------------------------- |
| 100.0% |     328 | `invoke` | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |

##### `phaseBody` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|      % | Samples | Callee         | Location                                                              |
| -----: | ------: | -------------- | --------------------------------------------------------------------- |
| 100.0% |     328 | `phaseBody`    | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                     |
|  67.1% |     220 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`      |
|  23.2% |      76 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase`       |
|   7.9% |      26 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFir2IrPipelinePhase`        |
|   1.2% |       4 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmConfigurationPipelinePhase` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 55.0% |     154 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| 19.6% |      55 | `Matcher::match`                  | `<unknown>` |
| 12.1% |      34 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
| 11.8% |      33 | `PhaseOutput::Output`             | `<unknown>` |
|  1.4% |       4 | `PhaseOutput::install_code`       | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|     % | Samples | Callee                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 99.6% |     230 | `Compilation::Compilation` | `<unknown>` |
|  0.4% |       1 | `Chunk::next_chop`         | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |     230 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 88.7% |     204 | `Compilation::compile_java_method` | `<unknown>` |
| 10.4% |      24 | `ciEnv::register_method`           | `<unknown>` |
|  0.4% |       1 | `Dependencies::assert_common_1`    | `<unknown>` |
|  0.4% |       1 | `tlv_get_addr`                     | `<unknown>` |

##### `executePhase` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`)

|      % | Samples | Callee                        | Location                                                         |
| -----: | ------: | ----------------------------- | ---------------------------------------------------------------- |
| 100.0% |     220 | `executePhase`                | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|  72.3% |     159 | `resolveAndCheckFir`          | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |
|  10.5% |      23 | `createEnvironmentAndSources` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|   7.7% |      17 | `prepareJvmSessions`          | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|   7.3% |      16 | `buildFirViaLightTree`        | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 30.2% |      62 | `Compile::optimize_loops`      | `<unknown>` |
| 28.8% |      59 | `PhaseIdealLoop::optimize`     | `<unknown>` |
| 18.0% |      37 | `PhaseIterGVN::optimize`       | `<unknown>` |
|  5.9% |      12 | `ConnectionGraph::do_analysis` | `<unknown>` |
|  4.4% |       9 | `PhaseCCP::PhaseCCP`           | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 41.2% |      84 | `Compilation::emit_lir`        | `<unknown>` |
| 38.7% |      79 | `Compilation::build_hir`       | `<unknown>` |
| 18.6% |      38 | `Compilation::emit_code_body`  | `<unknown>` |
|  1.0% |       2 | `ciMethod::ensure_method_data` | `<unknown>` |
|  0.5% |       1 | `FrameMap::FrameMap`           | `<unknown>` |

##### `resolveAndCheckFir` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`)

|     % | Samples | Callee          | Location                                      |
| ----: | ------: | --------------- | --------------------------------------------- |
| 76.7% |     122 | `runResolution` | `org.jetbrains.kotlin.fir.pipeline.AnalyseKt` |
| 23.3% |      37 | `runCheckers`   | `org.jetbrains.kotlin.fir.pipeline.AnalyseKt` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 17.5% |      27 | `PhaseChaitin::Split`                      | `<unknown>` |
| 14.3% |      22 | `PhaseChaitin::build_ifg_physical`         | `<unknown>` |
| 14.3% |      22 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
| 13.0% |      20 | `PhaseChaitin::gather_lrg_masks`           | `<unknown>` |
| 12.3% |      19 | `PhaseLive::compute`                       | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 86.8% |     105 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| 12.4% |      15 | `PhaseIterGVN::optimize`         | `<unknown>` |
|  0.8% |       1 | `Chunk::next_chop`               | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |     105 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 30.5% |      32 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
| 17.1% |      18 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| 14.3% |      15 | `PhaseIdealLoop::Dominators`           | `<unknown>` |
| 14.3% |      15 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
| 10.5% |      11 | `PhaseIdealLoop::build_loop_tree`      | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 88.1% |      74 | `LinearScan::do_linear_scan`     | `<unknown>` |
|  8.3% |       7 | `BlockList::iterate_forward`     | `<unknown>` |
|  1.2% |       1 | `ControlFlowOptimizer::optimize` | `<unknown>` |
|  1.2% |       1 | `LIRGenerator::LIRGenerator`     | `<unknown>` |
|  1.2% |       1 | `LinearScan::assign_reg_num`     | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 72.2% |      57 | `IR::IR`                                     | `<unknown>` |
| 15.2% |      12 | `GlobalValueNumbering::GlobalValueNumbering` | `<unknown>` |
|  6.3% |       5 | `IR::eliminate_null_checks`                  | `<unknown>` |
|  2.5% |       2 | `IR::compute_use_counts`                     | `<unknown>` |
|  1.3% |       1 | `Goto::visit`                                | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 33.8% |      25 | `LinearScan::allocate_registers`      | `<unknown>` |
| 18.9% |      14 | `LinearScan::assign_reg_num`          | `<unknown>` |
| 13.5% |      10 | `LinearScan::build_intervals`         | `<unknown>` |
|  8.1% |       6 | `LinearScan::compute_local_live_sets` | `<unknown>` |
|  5.4% |       4 | `LinearScan::eliminate_spill_moves`   | `<unknown>` |

##### `read` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Callee       | Location                            |
| ----: | ------: | ------------ | ----------------------------------- |
| 97.1% |      68 | `inflate`    | `java.util.zip.Inflater`            |
|  1.4% |       1 | `fill`       | `java.util.zip.InflaterInputStream` |
|  1.4% |       1 | `needsInput` | `java.util.zip.Inflater`            |

##### `inflate` (`java.util.zip.Inflater`)

|      % | Samples | Callee              | Location                 |
| -----: | ------: | ------------------- | ------------------------ |
| 100.0% |      69 | `inflateBytesBytes` | `java.util.zip.Inflater` |
|   1.4% |       1 | `inflate`           | `java.util.zip.Inflater` |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

|     % | Samples | Callee                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 98.6% |      68 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `read` (`java.io.FilterInputStream`)

|      % | Samples | Callee | Location                       |
| -----: | ------: | ------ | ------------------------------ |
| 100.0% |      69 | `read` | `java.util.zip.ZipInputStream` |
|   1.4% |       1 | `read` | `java.io.BufferedInputStream`  |

##### `read` (`java.util.zip.ZipInputStream`)

|      % | Samples | Callee | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |      69 | `read` | `java.util.zip.InflaterInputStream` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 69.1% |      47 | `inflate_fast`                      | `<unknown>` |
| 25.0% |      17 | `inflate`                           | `<unknown>` |
|  4.4% |       3 | `jni_GetPrimitiveArrayCritical`     | `<unknown>` |
|  1.5% |       1 | `jni_ReleasePrimitiveArrayCritical` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      62 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `loadClass` (`java.lang.ClassLoader`)

|     % | Samples | Callee                     | Location                                                 |
| ----: | ------: | -------------------------- | -------------------------------------------------------- |
| 95.2% |      59 | `findClass`                | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  3.2% |       2 | `findBootstrapClassOrNull` | `java.lang.ClassLoader`                                  |
|  1.6% |       1 | `findClass`                | `java.net.URLClassLoader`                                |
|  1.6% |       1 | `loadClass`                | `java.lang.ClassLoader`                                  |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 84.7% |      50 | `PhaseIterGVN::transform_old` | `<unknown>` |
|  5.1% |       3 | `RegionNode::hash`            | `<unknown>` |
|  1.7% |       1 | `AddPNode::Value`             | `<unknown>` |
|  1.7% |       1 | `BoolNode::Ideal`             | `<unknown>` |
|  1.7% |       1 | `IfProjNode::Identity`        | `<unknown>` |

##### `defineClass` (`java.lang.ClassLoader`)

|      % | Samples | Callee            | Location                |
| -----: | ------: | ----------------- | ----------------------- |
| 100.0% |      59 | `defineClass`     | `java.lang.ClassLoader` |
| 100.0% |      59 | `defineClass1`    | `java.lang.ClassLoader` |
|   1.7% |       1 | `postDefineClass` | `java.lang.ClassLoader` |

##### `defineClass1` (`java.lang.ClassLoader`)

|     % | Samples | Callee                                    | Location                                                 |
| ----: | ------: | ----------------------------------------- | -------------------------------------------------------- |
| 98.3% |      58 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>`                                              |
| 22.0% |      13 | `loadClass`                               | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|      % | Samples | Callee                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      58 | `jvm_define_class_common` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|      % | Samples | Callee                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      58 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|     % | Samples | Callee                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 96.6% |      56 | `KlassFactory::create_from_stream`           | `<unknown>` |
|  1.7% |       1 | `SystemDictionary::define_instance_class`    | `<unknown>` |
|  1.7% |       1 | `SystemDictionaryShared::lookup_from_stream` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|      % | Samples | Callee                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |      58 | `SystemDictionary::resolve_class_from_stream` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 96.5% |      55 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
|  1.8% |       1 | `BlockBegin::iterate_preorder`       | `<unknown>` |
|  1.8% |       1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `IR::IR` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      57 | `IRScope::IRScope` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

|      % | Samples | Callee                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      57 | `GraphBuilder::GraphBuilder` | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 93.0% |      53 | `ClassFileParser::ClassFileParser`       | `<unknown>` |
|  7.0% |       4 | `ClassFileParser::create_instance_klass` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

|     % | Samples | Callee                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 94.7% |      54 | `Parse::do_all_blocks`    | `<unknown>` |
|  7.0% |       4 | `Parse::build_exits`      | `<unknown>` |
|  1.8% |       1 | `GraphKit::reset_memory`  | `<unknown>` |
|  1.8% |       1 | `GraphKit::set_map_clone` | `<unknown>` |
|  1.8% |       1 | `Parse::create_entry_map` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|      % | Samples | Callee         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      57 | `Parse::Parse` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|     % | Samples | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 98.2% |      54 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
|  1.8% |       1 | `ValueStack::ValueStack`                    | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      54 | `Parse::do_one_block` | `<unknown>` |
|   1.9% |       1 | `Parse::merge_common` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 88.9% |      48 | `Parse::do_call`         | `<unknown>` |
| 18.5% |      10 | `Parse::do_field_access` | `<unknown>` |
|  7.4% |       4 | `Parse::do_checkcast`    | `<unknown>` |
|  5.6% |       3 | `Parse::do_one_bytecode` | `<unknown>` |
|  3.7% |       2 | `Parse::array_load`      | `<unknown>` |

##### `ClassFileParser::ClassFileParser` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 96.2% |      51 | `ClassFileParser::parse_stream`               | `<unknown>` |
|  3.8% |       2 | `ClassFileParser::post_process_parsed_stream` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 34.6% |      18 | `G1RebuildRSAndScrubTask::work`   | `<unknown>` |
| 30.8% |      16 | `G1CMConcurrentMarkingTask::work` | `<unknown>` |
| 28.8% |      15 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |
|  5.8% |       3 | `semaphore_wait_trap`             | `<unknown>` |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Callee          | Location                                                                                                               |
| ----: | ------: | --------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 66.7% |      34 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6`                                  |
| 47.1% |      24 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`                               |
| 13.7% |       7 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$2`                               |
|  5.9% |       3 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask$processCandidatesWithGivenImplicitReceiverAsValue$1` |
|  5.9% |       3 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$1`                               |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

|     % | Samples | Callee                                                                            | Location    |
| ----: | ------: | --------------------------------------------------------------------------------- | ----------- |
| 88.9% |      16 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `<unknown>` |
| 11.1% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      18 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|      % | Samples | Callee                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |      18 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Callee                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 64.7% |      11 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|  5.9% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object`                         | `<unknown>` |
|  5.9% |       1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Callee                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      16 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

|     % | Samples | Callee                                                                                                        | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------- | ----------- |
| 68.8% |      11 | `G1CMBitMap::iterate`                                                                                         | `<unknown>` |
| 25.0% |       4 | `G1CMTask::drain_local_queue`                                                                                 | `<unknown>` |
|  6.3% |       1 | `GenericTaskQueueSet<GenericTaskQueue<G1TaskQueueEntry, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|     % | Samples | Callee                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 93.8% |      15 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `getValue` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Callee   | Location                                                                                                   |
| ----: | ------: | -------- | ---------------------------------------------------------------------------------------------------------- |
| 53.3% |       8 | `invoke` | `kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$0`                                                |
| 20.0% |       3 | `invoke` | `org.jetbrains.kotlin.fir.scopes.impl.FirClassDeclaredMemberScopeImpl$$Lambda.0x000000700162ce28`          |
| 13.3% |       2 | `invoke` | `org.jetbrains.kotlin.fir.java.FirLazyJavaDeclarationList$$Lambda.0x0000007001614508`                      |
| 13.3% |       2 | `invoke` | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer$$Lambda.0x00000070015dc9b0` |
|  6.7% |       1 | `invoke` | `kotlin.reflect.jvm.internal.KClassImpl$$Lambda$0`                                                         |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Callee   | Location                                                                             |
| ----: | ------: | -------- | ------------------------------------------------------------------------------------ |
| 13.3% |       2 | `invoke` | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$$Lambda.0x0000007001758000`           |
| 13.3% |       2 | `invoke` | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile$$Lambda.0x0000007001388ad0` |
| 13.3% |       2 | `invoke` | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass$$Lambda.0x0000007001614db0` |
| 13.3% |       2 | `invoke` | `org.jetbrains.kotlin.ir.descriptors.IrBasedDeclarationDescriptor$annotations$2`     |
|  6.7% |       1 | `invoke` | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen$$Lambda.0x000000700188fb18`   |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 60.0% |       9 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |
| 40.0% |       6 | `G1EvacuateRegionsTask::scan_roots`            | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|     % | Samples | Callee                                                                                         | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------- | ----------- |
| 57.1% |       8 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| 14.3% |       2 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
|  7.1% |       1 | `ClassLoaderData::oops_do`                                                                     | `<unknown>` |
|  7.1% |       1 | `G1CMObjArrayProcessor::process_obj`                                                           | `<unknown>` |
|  7.1% |       1 | `void InstanceMirrorKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>`                         | `<unknown>` |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|     % | Samples | Callee   | Location                                                                                                                                                   |
| ----: | ------: | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 72.7% |       8 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x000000700168dcf8`                                                                        |
| 18.2% |       2 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName$$Lambda.0x0000007001667c98`                                                         |
|  9.1% |       1 | `invoke` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformer$BodyResolveTransformerComponents$$Lambda.0x000000700159b4c0` |
|  9.1% |       1 | `invoke` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryClassSignatureParser$$Lambda.0x0000007001610928`                                           |
|  9.1% |       1 | `invoke` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaClass$$Lambda.0x000000700160b3f8`                                                      |

##### `G1CMBitMap::iterate` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 54.5% |       6 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |
| 36.4% |       4 | `G1CMTask::drain_local_queue`                  | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 63.6% |       7 | `G1CardSet::add_card` | `<unknown>` |
|  9.1% |       1 | `tlv_get_addr`        | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Callee                    | Location                         |
| ----: | ------: | ------------------------- | -------------------------------- |
| 40.0% |       4 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|     % | Samples | Callee                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 50.0% |       5 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |
| 30.0% |       3 | `fwd_copy_again`                                  | `<unknown>` |
| 10.0% |       1 | `_platform_memset`                                | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

|      % | Samples | Callee                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       9 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

|     % | Samples | Callee                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 44.4% |       4 | `G1ParScanThreadState::steal_and_trim_queue`       | `<unknown>` |
| 33.3% |       3 | `G1ParScanThreadState::trim_queue_to_threshold`    | `<unknown>` |
| 22.2% |       2 | `G1ParEvacuateFollowersClosure::offer_termination` | `<unknown>` |

##### `accessor$DescriptorKProperty$lambda0` (`kotlin.reflect.jvm.internal.DescriptorKProperty`)

|      % | Samples | Callee                        | Location                                          |
| -----: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% |       8 | `javaField_delegate$lambda$0` | `kotlin.reflect.jvm.internal.DescriptorKProperty` |

##### `G1CMTask::drain_local_queue` (`<unknown>`)

|      % | Samples | Callee                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       8 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `G1CardSet::add_card` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 37.5% |       3 | `G1CardSetHashTable::get_or_add` | `<unknown>` |
| 25.0% |       2 | `G1CardSet::add_to_howl`         | `<unknown>` |
| 12.5% |       1 | `G1CardSet::add_card`            | `<unknown>` |
| 12.5% |       1 | `G1CardSet::coarsen_container`   | `<unknown>` |
| 12.5% |       1 | `G1CardSetHashTable::grow`       | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|     % | Samples | Callee                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 28.6% |       2 | `SharedRuntime::fixup_callers_callsite` | `<unknown>` |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 66.7% |       4 | `G1RemSet::scan_heap_roots`       | `<unknown>` |
| 33.3% |       2 | `G1RootProcessor::evacuate_roots` | `<unknown>` |

##### `G1CollectedHeap::register_nmethod` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       4 | `nmethod::oops_do` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.3% |      43 | `inflate_fast` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                      |
| 1.3% |      17 | `PhaseChaitin::Split` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                              |
| 1.1% |      15 | `PhaseChaitin::gather_lrg_masks` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                   |
| 0.8% |      11 | `PhaseChaitin::build_ifg_physical` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                 |
| 0.8% |      10 | `PhaseChaitin::elide_copy` ← `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                            |
| 0.7% |       9 | `Arena::contains` ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                |
| 0.7% |       9 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                           |
| 0.6% |       8 | `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                         |
| 0.6% |       8 | `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                               |
| 0.5% |       7 | `Matcher::find_shared` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                              |
| 0.5% |       6 | `Matcher::match_tree` ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                            |
| 0.5% |       6 | `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                    |
| 0.5% |       6 | `PhaseCFG::partial_latency_of_defs` ← `PhaseCFG::global_code_motion` ← `PhaseCFG::do_global_code_motion` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                               |
| 0.5% |       6 | `PhaseIdealLoop::build_loop_early` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                              |
| 0.5% |       6 | `inflate` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                           |
| 0.5% |       6 | `inflate_table` ← `inflate` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                         |
| 0.4% |       5 | `IntervalWalker::walk_to` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start` |
| 0.4% |       5 | `PhaseAggressiveCoalesce::insert_copies` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                           |
| 0.4% |       5 | `PhaseIFG::effective_degree` ← `PhaseIFG::Compute_Effective_Degree` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                |
| 0.4% |       5 | `PhaseIdealLoop::Dominators` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                    |
