# Sampling profile

Collected 1,319 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Compiler          | 47.7% |     629 |
| Native            | 32.4% |     427 |
| Ours              | 10.4% |     137 |
| Garbage collector |  4.5% |      59 |
| Standard library  |  3.9% |      51 |
| JIT               |  1.1% |      15 |
| Unknown           |  0.1% |       1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 891 samples (67.6%) Thread::call_run
│   ├── 809 samples (61.3%) JavaThread::thread_main_inner
│   │   └── 809 samples (61.3%) CompileBroker::compiler_thread_loop
│   │       ├── 799 samples (60.6%) CompileBroker::invoke_compiler_on_method
│   │       │   ├── 561 samples (42.5%) C2Compiler::compile_method
│   │       │   │   └── 561 samples (42.5%) Compile::Compile
│   │       │   │       ├── 285 samples (21.6%) Compile::Code_Gen
│   │       │   │       │   ├── 156 samples (11.8%) PhaseChaitin::Register_Allocate
│   │       │   │       │   │   ├── 29 samples (2.2%, self 1.4%) PhaseChaitin::Split
│   │       │   │       │   │   │   └── 11 samples (0.8%) 9 more callees, led by (0.2%) MachNode::rematerialize
│   │       │   │       │   │   ├── 14 samples (1.1%, self 0.9%) PhaseChaitin::gather_lrg_masks
│   │       │   │       │   │   └── 112 samples (8.5%) 23 more callees, led by (1.8%) PhaseChaitin::build_ifg_physical
│   │       │   │       │   └── 129 samples (9.8%) 8 more callees, led by (3.2%) Matcher::match
│   │       │   │       └── 276 samples (20.9%) 6 more callees, led by (16.3%) Compile::Optimize
│   │       │   └── … 232 samples (17.6%) Compilation::compile_method
│   │       │       ├── 214 samples (16.2%) Compilation::compile_java_method
│   │       │       │   ├── 72 samples (5.5%) Compilation::build_hir
│   │       │       │   │   ├── … 46 samples (3.5%) GraphBuilder::iterate_bytecodes_for_block
│   │       │       │   │   │   ├── 29 samples (2.2%) GraphBuilder::invoke
│   │       │       │   │   │   │   ├── … 7 samples (0.5%) ciMethod::ciMethod
│   │       │       │   │   │   │   │   └── … 2 samples (0.2%, self 1.9% globally) SymbolTable::do_lookup
│   │       │       │   │   │   │   └── 16 samples (1.2%) 3 more callees, led by (1.1%) GraphBuilder::try_inline
│   │       │       │   │   │   └── 16 samples (1.2%) 7 more callees, led by (0.5%) GraphBuilder::access_field
│   │       │       │   │   └── 20 samples (1.5%) 7 more callees, led by (0.5%) GlobalValueNumbering::GlobalValueNumbering
│   │       │       │   └── 142 samples (10.8%) 3 more callees, led by (7.1%) Compilation::emit_lir
│   │       │       └── 18 samples (1.4%) 2 more callees, led by (1.2%) ciEnv::register_method
│   │       └── … 8 samples (0.6%) __psynch_cvwait
│   └── 82 samples (6.2%) 4 more callees, led by (5.4%) WorkerThread::run
├── 420 samples (31.8%) main at org.jetbrains.kotlin.preloading.Preloader
│   └── 420 samples (31.8%) run
│       ├── … 348 samples (26.4%) invokeExact_MT at java.lang.invoke.Invokers$Holder
│       │   └── … 339 samples (25.7%) exec at org.jetbrains.kotlin.cli.common.CLICompiler
│       │       ├── … 322 samples (24.4%) invoke at org.jetbrains.kotlin.config.phaser.NamedCompilerPhase
│       │       │   └── 322 samples (24.4%) 3 more callees, led by (22.8%) phaseBody at org.jetbrains.kotlin.cli.pipeline.PipelinePhase
│       │       └── 13 samples (1.0%) 2 more callees, led by (0.6%) <clinit> at org.jetbrains.kotlin.cli.common.ArgumentsKt
│       └── … 65 samples (4.9%) read at java.io.FilterInputStream
│           └── … 60 samples (4.5%) Java_java_util_zip_Inflater_inflateBytesBytes
│               ├── 46 samples (3.5%) inflate_fast
│               └── 12 samples (0.9%) inflate
└── 3 samples (0.2%) [break_stack_range]
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                                                                                 | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.6% |      47 | `inflate_fast`                                                                                                                                           | `<unknown>` |
| 1.9% |      25 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| 1.4% |      18 | `PhaseChaitin::Split`                                                                                                                                    | `<unknown>` |
| 1.3% |      17 | `IndexSetIterator::advance_and_next`                                                                                                                     | `<unknown>` |
| 1.1% |      15 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| 1.1% |      14 | `tlv_get_addr`                                                                                                                                           | `<unknown>` |
| 1.0% |      13 | `IntervalWalker::walk_to`                                                                                                                                | `<unknown>` |
| 0.9% |      12 | `PhaseChaitin::gather_lrg_masks`                                                                                                                         | `<unknown>` |
| 0.9% |      12 | `__psynch_cvwait`                                                                                                                                        | `<unknown>` |
| 0.8% |      11 | `LinearScanWalker::alloc_free_reg`                                                                                                                       | `<unknown>` |
| 0.8% |      11 | `PhaseChaitin::build_ifg_physical`                                                                                                                       | `<unknown>` |
| 0.8% |      11 | `PhaseIdealLoop::Dominators`                                                                                                                             | `<unknown>` |
| 0.8% |      11 | `PhaseIdealLoop::build_loop_late`                                                                                                                        | `<unknown>` |
| 0.8% |      11 | `__psynch_mutexwait`                                                                                                                                     | `<unknown>` |
| 0.8% |      10 | `Node::dominates`                                                                                                                                        | `<unknown>` |
| 0.8% |      10 | `_platform_memset`                                                                                                                                       | `<unknown>` |
| 0.8% |      10 | `ciObjectFactory::get_metadata`                                                                                                                          | `<unknown>` |
| 0.8% |      10 | `fwd_copy_again`                                                                                                                                         | `<unknown>` |
| 0.8% |      10 | `sys_icache_invalidate`                                                                                                                                  | `<unknown>` |
| 0.7% |       9 | `InstanceKlass::find_method_index`                                                                                                                       | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|    % | Samples | Function                                        | Location    |
| ---: | ------: | ----------------------------------------------- | ----------- |
| 1.4% |      18 | `PhaseChaitin::Split`                           | `<unknown>` |
| 1.3% |      17 | `IndexSetIterator::advance_and_next`            | `<unknown>` |
| 1.0% |      13 | `IntervalWalker::walk_to`                       | `<unknown>` |
| 0.9% |      12 | `PhaseChaitin::gather_lrg_masks`                | `<unknown>` |
| 0.8% |      11 | `LinearScanWalker::alloc_free_reg`              | `<unknown>` |
| 0.8% |      11 | `PhaseChaitin::build_ifg_physical`              | `<unknown>` |
| 0.8% |      11 | `PhaseIdealLoop::Dominators`                    | `<unknown>` |
| 0.8% |      11 | `PhaseIdealLoop::build_loop_late`               | `<unknown>` |
| 0.8% |      10 | `Node::dominates`                               | `<unknown>` |
| 0.8% |      10 | `ciObjectFactory::get_metadata`                 | `<unknown>` |
| 0.7% |       9 | `PhaseChaitin::post_allocate_copy_removal`      | `<unknown>` |
| 0.7% |       9 | `PhaseIdealLoop::build_loop_late_post_work`     | `<unknown>` |
| 0.6% |       8 | `Compile::identify_useful_nodes`                | `<unknown>` |
| 0.6% |       8 | `PhaseChaitin::elide_copy`                      | `<unknown>` |
| 0.6% |       8 | `PhaseIdealLoop::build_loop_early`              | `<unknown>` |
| 0.5% |       7 | `LinearScanWalker::free_collect_inactive_fixed` | `<unknown>` |
| 0.5% |       7 | `PhaseAggressiveCoalesce::insert_copies`        | `<unknown>` |
| 0.5% |       7 | `PhaseLive::compute`                            | `<unknown>` |
| 0.5% |       7 | `Type::cmp`                                     | `<unknown>` |
| 0.5% |       6 | `LIR_OpVisitState::visit`                       | `<unknown>` |

##### Native

|    % | Samples | Function                                                                                                                                                 | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.6% |      47 | `inflate_fast`                                                                                                                                           | `<unknown>` |
| 1.9% |      25 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| 1.1% |      15 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| 1.1% |      14 | `tlv_get_addr`                                                                                                                                           | `<unknown>` |
| 0.9% |      12 | `__psynch_cvwait`                                                                                                                                        | `<unknown>` |
| 0.8% |      11 | `__psynch_mutexwait`                                                                                                                                     | `<unknown>` |
| 0.8% |      10 | `_platform_memset`                                                                                                                                       | `<unknown>` |
| 0.8% |      10 | `fwd_copy_again`                                                                                                                                         | `<unknown>` |
| 0.8% |      10 | `sys_icache_invalidate`                                                                                                                                  | `<unknown>` |
| 0.7% |       9 | `InstanceKlass::find_method_index`                                                                                                                       | `<unknown>` |
| 0.7% |       9 | `pthread_jit_write_protect_np`                                                                                                                           | `<unknown>` |
| 0.6% |       8 | `inflate`                                                                                                                                                | `<unknown>` |
| 0.5% |       7 | `Arena::contains`                                                                                                                                        | `<unknown>` |
| 0.5% |       6 | `inflate_table`                                                                                                                                          | `<unknown>` |
| 0.5% |       6 | `vmSymbols::find_sid`                                                                                                                                    | `<unknown>` |
| 0.4% |       5 | `Dictionary::find`                                                                                                                                       | `<unknown>` |
| 0.4% |       5 | `SymbolTable::lookup_shared`                                                                                                                             | `<unknown>` |
| 0.4% |       5 | `__psynch_cvbroad`                                                                                                                                       | `<unknown>` |
| 0.3% |       4 | `CodeCache::make_marked_nmethods_deoptimized`                                                                                                            | `<unknown>` |
| 0.3% |       4 | `UTF8::is_legal_utf8`                                                                                                                                    | `<unknown>` |

##### Ours

|    % | Samples | Function                                                     | Location                                                                                                                  |
| ---: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| 0.2% |       2 | `isArrayType`                                                | `org.jetbrains.kotlin.fir.types.ConeBuiltinTypeUtilsKt`                                                                   |
| 0.2% |       2 | `processCandidatesWithGivenImplicitReceiverAsValue`          | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                                                        |
| 0.2% |       2 | `readMethod`                                                 | `org.jetbrains.org.objectweb.asm.ClassReader`                                                                             |
| 0.2% |       2 | `resolvePlainArgumentType`                                   | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`                                                 |
| 0.2% |       2 | `transformFunctionCallInternal$org_jetbrains_kotlin_resolve` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`                             |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.codegen.inline.MethodInliner`                                                                       |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.fir.analysis.checkers.FirModifier$FirLightModifier`                                                 |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.fir.analysis.checkers.FirTypeRefSource`                                                             |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator$applyArgumentsWithReorderingIfNeeded$ArgumentInfo` |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`                                                         |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder$$Lambda.0x000000d801551b98`               |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.fir.resolve.dfa.MutableFlow`                                                                        |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer`                                                             |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImpl`                                                                     |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation`                                                                       |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.types.AbstractTypeApproximator$Cache`                                                               |
| 0.1% |       1 | `<init>`                                                     | `org.jetbrains.kotlin.utils.SmartSet`                                                                                     |
| 0.1% |       1 | `accept`                                                     | `org.jetbrains.kotlin.ir.expressions.IrGetValue`                                                                          |
| 0.1% |       1 | `acceptChildren`                                             | `org.jetbrains.kotlin.ir.declarations.IrFunction`                                                                         |
| 0.1% |       1 | `access$addEqualityConstraintAndIncorporateIt`               | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`                                              |

##### Garbage collector

|    % | Samples | Function                                                                                                                     | Location    |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 0.7% |       9 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
| 0.5% |       7 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
| 0.5% |       7 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                       | `<unknown>` |
| 0.5% |       6 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `<unknown>` |
| 0.5% |       6 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                               | `<unknown>` |
| 0.3% |       4 | `G1CardSet::add_card`                                                                                                        | `<unknown>` |
| 0.3% |       4 | `void G1CMTask::process_grey_task_entry<true>`                                                                               | `<unknown>` |
| 0.2% |       3 | `G1CodeRootSet::add`                                                                                                         | `<unknown>` |
| 0.2% |       2 | `G1CMBitMap::iterate`                                                                                                        | `<unknown>` |
| 0.2% |       2 | `G1CardSet::add_to_howl`                                                                                                     | `<unknown>` |
| 0.2% |       2 | `G1CardSetHashTable::get_or_add`                                                                                             | `<unknown>` |
| 0.2% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                                     | `<unknown>` |
| 0.1% |       1 | `G1AllocRegion::new_alloc_region_and_allocate`                                                                               | `<unknown>` |
| 0.1% |       1 | `G1CardSet::add_to_container`                                                                                                | `<unknown>` |
| 0.1% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                                            | `<unknown>` |
| 0.1% |       1 | `G1SATBMarkQueueSet::filter`                                                                                                 | `<unknown>` |
| 0.1% |       1 | `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>`                                                          | `<unknown>` |

##### Standard library

|    % | Samples | Function                      | Location                                                                              |
| ---: | ------: | ----------------------------- | ------------------------------------------------------------------------------------- |
| 0.4% |       5 | `checkNotNullParameter`       | `kotlin.jvm.internal.Intrinsics`                                                      |
| 0.2% |       2 | `checkIndex`                  | `java.lang.String`                                                                    |
| 0.2% |       2 | `putVal`                      | `java.util.HashMap`                                                                   |
| 0.2% |       2 | `sanitizeStackTrace`          | `kotlin.jvm.internal.Intrinsics`                                                      |
| 0.1% |       1 | `<init>`                      | `java.lang.AbstractStringBuilder`                                                     |
| 0.1% |       1 | `<init>`                      | `java.lang.Object`                                                                    |
| 0.1% |       1 | `<init>`                      | `java.util.Arrays$ArrayList`                                                          |
| 0.1% |       1 | `<init>`                      | `java.util.LinkedHashMap$LinkedHashIterator`                                          |
| 0.1% |       1 | `<init>`                      | `kotlin.collections.builders.MapBuilder`                                              |
| 0.1% |       1 | `<init>`                      | `kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$TypeTable`                        |
| 0.1% |       1 | `<init>`                      | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMapBuilder` |
| 0.1% |       1 | `addElementType`              | `java.lang.reflect.Proxy$ProxyBuilder`                                                |
| 0.1% |       1 | `allocateUninitializedArray0` | `jdk.internal.misc.Unsafe`                                                            |
| 0.1% |       1 | `appendElement`               | `kotlin.text.StringsKt__AppendableKt`                                                 |
| 0.1% |       1 | `asReversed`                  | `kotlin.collections.CollectionsKt__ReversedViewsKt`                                   |
| 0.1% |       1 | `checkAndAddEntry`            | `java.util.zip.ZipFile$Source`                                                        |
| 0.1% |       1 | `clinit`                      | `java.lang.invoke.InvokerBytecodeGenerator`                                           |
| 0.1% |       1 | `contains`                    | `java.util.ArrayList`                                                                 |
| 0.1% |       1 | `containsKey`                 | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap`        |
| 0.1% |       1 | `copyOf`                      | `java.util.Arrays`                                                                    |

##### JIT

|    % | Samples | Function                  | Location    |
| ---: | ------: | ------------------------- | ----------- |
| 0.5% |       6 | `I2C/C2I adapters(0xb)`   | `<unknown>` |
| 0.2% |       3 | `itable stub`             | `<unknown>` |
| 0.2% |       2 | `I2C/C2I adapters(0xbbb)` | `<unknown>` |
| 0.2% |       2 | `zero_blocks`             | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbab)` | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbb)`  | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      47 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `SymbolTable::do_lookup` (`<unknown>`)

|     % | Samples | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 60.0% |      15 | `SymbolTable::lookup_only`                     | `<unknown>` |
| 20.0% |       5 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |
| 20.0% |       5 | `SymbolTable::new_symbol`                      | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      18 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 17.6% |       3 | `PhaseChaitin::Simplify`           | `<unknown>` |
| 11.8% |       2 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |
| 11.8% |       2 | `PhaseIFG::SquareUp`               | `<unknown>` |
| 11.8% |       2 | `PhaseIFG::re_insert`              | `<unknown>` |
| 11.8% |       2 | `PhaseIFG::remove_node`            | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 80.0% |      12 | `DebugInformationRecorder::describe_scope`         | `<unknown>` |
| 20.0% |       3 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |

##### `tlv_get_addr` (`<unknown>`)

|    % | Samples | Caller                                      | Location    |
| ---: | ------: | ------------------------------------------- | ----------- |
| 7.1% |       1 | `AddPNode::Identity`                        | `<unknown>` |
| 7.1% |       1 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| 7.1% |       1 | `LIRGenerator::block_do`                    | `<unknown>` |
| 7.1% |       1 | `LIR_Assembler::emit_typecheck_helper`      | `<unknown>` |
| 7.1% |       1 | `LinearScan::build_intervals`               | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 69.2% |       9 | `IntervalWalker::walk_to`        | `<unknown>` |
| 15.4% |       2 | `LinearScan::allocate_registers` | `<unknown>` |
| 15.4% |       2 | `LinearScan::compute_oop_map`    | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      12 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      12 | `PlatformMonitor::wait` | `<unknown>` |

##### `LinearScanWalker::alloc_free_reg` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      11 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      11 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      11 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      11 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `Node::dominates` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      10 | `MemNode::all_controls_dominate` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 10.0% |       1 | `BlockListBuilder::make_block_at`                | `<unknown>` |
| 10.0% |       1 | `Compile::Compile`                               | `<unknown>` |
| 10.0% |       1 | `ComputeLinearScanOrder::ComputeLinearScanOrder` | `<unknown>` |
| 10.0% |       1 | `MergeMemNode::MergeMemNode`                     | `<unknown>` |
| 10.0% |       1 | `MethodData::allocate`                           | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|     % | Samples | Caller                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 50.0% |       5 | `ciEnv::get_klass_by_name_impl`                  | `<unknown>` |
| 10.0% |       1 | `ciBytecodeStream::get_method`                   | `<unknown>` |
| 10.0% |       1 | `ciEnv::get_klass_by_index_impl`                 | `<unknown>` |
| 10.0% |       1 | `ciInstanceKlass::compute_transitive_interfaces` | `<unknown>` |
| 10.0% |       1 | `ciMethod::ensure_method_data`                   | `<unknown>` |

##### `fwd_copy_again` (`<unknown>`)

|     % | Samples | Caller                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 80.0% |       8 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |
| 10.0% |       1 | `CodeBuffer::copy_code_to`                      | `<unknown>` |
| 10.0% |       1 | `ciMethod::ensure_method_data`                  | `<unknown>` |

##### `sys_icache_invalidate` (`<unknown>`)

|     % | Samples | Caller                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 30.0% |       3 | `ICStub::finalize`                          | `<unknown>` |
| 20.0% |       2 | `InlineCacheBuffer::create_transition_stub` | `<unknown>` |
| 10.0% |       1 | `CompiledIC::set_to_megamorphic`            | `<unknown>` |
| 10.0% |       1 | `CompiledIC::set_to_monomorphic`            | `<unknown>` |
| 10.0% |       1 | `SharedRuntime::reresolve_call_site`        | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 88.9% |       8 | `InstanceKlass::uncached_lookup_method` | `<unknown>` |
| 11.1% |       1 | `LinkResolver::resolve_method`          | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       9 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       9 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                                      | Location                                 |
| ----: | ------: | ------------------------------------------- | ---------------------------------------- |
| 22.2% |       2 | `Unsafe_AllocateInstance`                   | `<unknown>`                              |
| 11.1% |       1 | `<init>`                                    | `kotlin.collections.builders.MapBuilder` |
| 11.1% |       1 | `InterpreterRuntime::build_method_counters` | `<unknown>`                              |
| 11.1% |       1 | `InterpreterRuntime::resolve_ldc`           | `<unknown>`                              |
| 11.1% |       1 | `JVM_FindLoadedClass`                       | `<unknown>`                              |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|     % | Samples | Caller                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 88.9% |       8 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |
| 11.1% |       1 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |

##### `Compile::identify_useful_nodes` (`<unknown>`)

|     % | Samples | Caller                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 62.5% |       5 | `Matcher::specialize_generic_vector_operands` | `<unknown>` |
| 37.5% |       3 | `PhaseRemoveUseless::PhaseRemoveUseless`      | `<unknown>` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       8 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       8 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `inflate` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       8 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_fixed` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       7 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       7 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseLive::compute` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       7 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `Type::cmp` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |       7 | `Dict::Insert` | `<unknown>` |

##### `Arena::contains` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |       7 | `Matcher::xform` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       7 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |       7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `LIR_OpVisitState::visit` (`<unknown>`)

|     % | Samples | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 50.0% |       3 | `LinearScan::compute_local_live_sets` | `<unknown>` |
| 33.3% |       2 | `LinearScan::assign_reg_num`          | `<unknown>` |
| 16.7% |       1 | `LinearScan::build_intervals`         | `<unknown>` |

##### `inflate_table` (`<unknown>`)

|      % | Samples | Caller    | Location    |
| -----: | ------: | --------- | ----------- |
| 100.0% |       6 | `inflate` | `<unknown>` |

##### `vmSymbols::find_sid` (`<unknown>`)

|     % | Samples | Caller                                  | Location    |
| ----: | ------: | --------------------------------------- | ----------- |
| 83.3% |       5 | `ciObjectFactory::get_symbol`           | `<unknown>` |
| 16.7% |       1 | `AnnotationCollector::annotation_index` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|     % | Samples | Caller                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 66.7% |       4 | `G1ParScanThreadState::steal_and_trim_queue` | `<unknown>` |
| 33.3% |       2 | `G1ScanHRForRegionClosure::scan_memregion`   | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       6 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller                           | Location                                                                                                       |
| ----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 16.7% |       1 | `checkOptions`                   | `jdk.internal.jrtfs.JrtFileSystem`                                                                             |
| 16.7% |       1 | `generate`                       | `java.lang.invoke.InnerClassLambdaMetafactory$ForwardingMethodGenerator`                                       |
| 16.7% |       1 | `generateClassFile`              | `java.lang.reflect.ProxyGenerator`                                                                             |
| 16.7% |       1 | `isArrayTypeOrNullableArrayType` | `org.jetbrains.kotlin.fir.types.ConeBuiltinTypeUtilsKt`                                                        |
| 16.7% |       1 | `visitArray`                     | `org.jetbrains.kotlin.load.kotlin.header.ReadKotlinClassHeaderAnnotationVisitor$KotlinMetadataArgumentVisitor` |

##### `Dictionary::find` (`<unknown>`)

|     % | Samples | Caller                                                       | Location    |
| ----: | ------: | ------------------------------------------------------------ | ----------- |
| 60.0% |       3 | `SystemDictionary::resolve_instance_class_or_null`           | `<unknown>` |
| 40.0% |       2 | `SystemDictionary::find_constrained_instance_or_array_klass` | `<unknown>` |

##### `SymbolTable::lookup_shared` (`<unknown>`)

|     % | Samples | Caller                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 60.0% |       3 | `SymbolTable::lookup_only` | `<unknown>` |
| 40.0% |       2 | `SymbolTable::new_symbol`  | `<unknown>` |

##### `__psynch_cvbroad` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       5 | `CompileBroker::create_compile_task` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller                                   | Location                                                                         |
| ----: | ------: | ---------------------------------------- | -------------------------------------------------------------------------------- |
| 20.0% |       1 | `<init>`                                 | `org.jetbrains.kotlin.cli.jvm.index.JvmDependenciesIndexImpl$ClassSearchRequest` |
| 20.0% |       1 | `getOriginalForSubstitutionOverrideAttr` | `org.jetbrains.kotlin.fir.ClassMembersKt`                                        |
| 20.0% |       1 | `hasNoInferAnnotation`                   | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl`     |
| 20.0% |       1 | `isClassType`                            | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt`                 |
| 20.0% |       1 | `isIntersection`                         | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl`     |

##### `CodeCache::make_marked_nmethods_deoptimized` (`<unknown>`)

|      % | Samples | Caller                                  | Location    |
| -----: | ------: | --------------------------------------- | ----------- |
| 100.0% |       4 | `Deoptimization::deoptimize_all_marked` | `<unknown>` |

##### `UTF8::is_legal_utf8` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       4 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `G1CardSet::add_card` (`<unknown>`)

|     % | Samples | Caller                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 50.0% |       2 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| 25.0% |       1 | `G1CardSet::transfer_cards_in_howl`                                                                    | `<unknown>` |
| 25.0% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object`                         | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 50.0% |       2 | `G1CMBitMap::iterate`         | `<unknown>` |
| 25.0% |       1 | `G1CMTask::do_marking_step`   | `<unknown>` |
| 25.0% |       1 | `G1CMTask::drain_local_queue` | `<unknown>` |

##### `G1CodeRootSet::add` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       3 | `nmethod::oops_do` | `<unknown>` |

##### `itable stub` (`<unknown>`)

|     % | Samples | Caller                    | Location                                                |
| ----: | ------: | ------------------------- | ------------------------------------------------------- |
| 33.3% |       1 | `collectionSizeOrDefault` | `kotlin.collections.CollectionsKt__IterablesKt`         |
| 33.3% |       1 | `getExtension`            | `com.intellij.openapi.util.io.FileUtilRt`               |
| 33.3% |       1 | `runIsPossibleSubtype`    | `org.jetbrains.kotlin.types.AbstractNullabilityChecker` |

##### `isArrayType` (`org.jetbrains.kotlin.fir.types.ConeBuiltinTypeUtilsKt`)

|      % | Samples | Caller                           | Location                                                |
| -----: | ------: | -------------------------------- | ------------------------------------------------------- |
| 100.0% |       2 | `isArrayTypeOrNullableArrayType` | `org.jetbrains.kotlin.fir.types.ConeBuiltinTypeUtilsKt` |

##### `processCandidatesWithGivenImplicitReceiverAsValue` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`)

|     % | Samples | Caller                                                     | Location                                                           |
| ----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------ |
| 50.0% |       1 | `access$processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |
| 50.0% |       1 | `runResolverForNoReceiver`                                 | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |

##### `readMethod` (`org.jetbrains.org.objectweb.asm.ClassReader`)

|      % | Samples | Caller   | Location                                      |
| -----: | ------: | -------- | --------------------------------------------- |
| 100.0% |       2 | `accept` | `org.jetbrains.org.objectweb.asm.ClassReader` |

##### `resolvePlainArgumentType` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`)

|     % | Samples | Caller                             | Location                                                                  |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------- |
| 50.0% |       1 | `resolveExtensionReceiver`         | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckExtensionReceiver`    |
| 50.0% |       1 | `resolvePlainArgumentType$default` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |

##### `transformFunctionCallInternal$org_jetbrains_kotlin_resolve` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`)

|      % | Samples | Caller                  | Location                                                                                      |
| -----: | ------: | ----------------------- | --------------------------------------------------------------------------------------------- |
| 100.0% |       2 | `transformFunctionCall` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `G1CMBitMap::iterate` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |       2 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CardSet::add_to_howl` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       2 | `G1CardSet::add_card` | `<unknown>` |

##### `G1CardSetHashTable::get_or_add` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       2 | `G1CardSet::add_card` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|      % | Samples | Caller                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `checkIndex` (`java.lang.String`)

|      % | Samples | Caller   | Location                 |
| -----: | ------: | -------- | ------------------------ |
| 100.0% |       2 | `charAt` | `java.lang.StringLatin1` |

##### `putVal` (`java.util.HashMap`)

|      % | Samples | Caller | Location            |
| -----: | ------: | ------ | ------------------- |
| 100.0% |       2 | `put`  | `java.util.HashMap` |

##### `sanitizeStackTrace` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller                    | Location                         |
| -----: | ------: | ------------------------- | -------------------------------- |
| 100.0% |       2 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `I2C/C2I adapters(0xbbb)` (`<unknown>`)

|     % | Samples | Caller                             | Location                                                                      |
| ----: | ------: | ---------------------------------- | ----------------------------------------------------------------------------- |
| 50.0% |       1 | `enqueueResolveTasksForNoReceiver` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension` |
| 50.0% |       1 | `visitFunctionCall`                | `org.jetbrains.kotlin.fir.visitors.FirVisitorVoid`                            |

##### `zero_blocks` (`<unknown>`)

|      % | Samples | Caller   | Location                        |
| -----: | ------: | -------- | ------------------------------- |
| 100.0% |       2 | `<init>` | `java.io.ByteArrayOutputStream` |

##### `<init>` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`)

|      % | Samples | Caller       | Location                                                   |
| -----: | ------: | ------------ | ---------------------------------------------------------- |
| 100.0% |       1 | `inlineCall` | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen` |

##### `<init>` (`org.jetbrains.kotlin.fir.analysis.checkers.FirModifier$FirLightModifier`)

|      % | Samples | Caller         | Location                                                                          |
| -----: | ------: | -------------- | --------------------------------------------------------------------------------- |
| 100.0% |       1 | `getModifiers` | `org.jetbrains.kotlin.fir.analysis.checkers.FirModifierList$FirLightModifierList` |

##### `<init>` (`org.jetbrains.kotlin.fir.analysis.checkers.FirTypeRefSource`)

|      % | Samples | Caller                          | Location                                                                    |
| -----: | ------: | ------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |       1 | `toTypeArgumentsWithSourceInfo` | `org.jetbrains.kotlin.fir.analysis.checkers.FirUpperBoundViolatedHelpersKt` |

##### `<init>` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator$applyArgumentsWithReorderingIfNeeded$ArgumentInfo`)

|      % | Samples | Caller                                 | Location                                                                |
| -----: | ------: | -------------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |       1 | `applyArgumentsWithReorderingIfNeeded` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `<init>` (`org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`)

|      % | Samples | Caller   | Location                                                          |
| -----: | ------: | -------- | ----------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl` |

##### `<init>` (`org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder$$Lambda.0x000000d801551b98`)

|      % | Samples | Caller             | Location                                     |
| -----: | ------: | ------------------ | -------------------------------------------- |
| 100.0% |       1 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.dfa.MutableFlow`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |       1 | `joinFlow` | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem` |

##### `<init>` (`org.jetbrains.kotlin.fir.serialization.FirElementSerializer`)

|      % | Samples | Caller                  | Location                                                      |
| -----: | ------: | ----------------------- | ------------------------------------------------------------- |
| 100.0% |       1 | `createChildSerializer` | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer` |

##### `<init>` (`org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImpl`)

|      % | Samples | Caller             | Location                                                |
| -----: | ------: | ------------------ | ------------------------------------------------------- |
| 100.0% |       1 | `IrSimpleTypeImpl` | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt` |

##### `<init>` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation` |

##### `<init>` (`org.jetbrains.kotlin.types.AbstractTypeApproximator$Cache`)

|      % | Samples | Caller                   | Location                                              |
| -----: | ------: | ------------------------ | ----------------------------------------------------- |
| 100.0% |       1 | `approximateToSuperType` | `org.jetbrains.kotlin.types.AbstractTypeApproximator` |

##### `<init>` (`org.jetbrains.kotlin.utils.SmartSet`)

|      % | Samples | Caller   | Location                                        |
| -----: | ------: | -------- | ----------------------------------------------- |
| 100.0% |       1 | `create` | `org.jetbrains.kotlin.utils.SmartSet$Companion` |

##### `accept` (`org.jetbrains.kotlin.ir.expressions.IrGetValue`)

|      % | Samples | Caller      | Location                                           |
| -----: | ------: | ----------- | -------------------------------------------------- |
| 100.0% |       1 | `transform` | `org.jetbrains.kotlin.ir.expressions.IrExpression` |

##### `acceptChildren` (`org.jetbrains.kotlin.ir.declarations.IrFunction`)

|      % | Samples | Caller               | Location                                        |
| -----: | ------: | -------------------- | ----------------------------------------------- |
| 100.0% |       1 | `acceptChildrenVoid` | `org.jetbrains.kotlin.ir.visitors.IrVisitorsKt` |

##### `access$addEqualityConstraintAndIncorporateIt` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

|      % | Samples | Caller                         | Location                                                                     |
| -----: | ------: | ------------------------------ | ---------------------------------------------------------------------------- |
| 100.0% |       1 | `addInitialEqualityConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `G1AllocRegion::new_alloc_region_and_allocate` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       1 | `G1CollectedHeap::attempt_allocation_slow` | `<unknown>` |

##### `G1CardSet::add_to_container` (`<unknown>`)

|      % | Samples | Caller                                                                      | Location    |
| -----: | ------: | --------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `void InstanceRefKlass::oop_oop_iterate<narrowOop, G1RebuildRemSetClosure>` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|      % | Samples | Caller                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1SATBMarkQueueSet::filter` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       1 | `SATBMarkQueueSet::enqueue_known_active` | `<unknown>` |

##### `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |       1 | `ClassLoaderData::oops_do` | `<unknown>` |

##### `<init>` (`java.lang.AbstractStringBuilder`)

|      % | Samples | Caller   | Location                  |
| -----: | ------: | -------- | ------------------------- |
| 100.0% |       1 | `<init>` | `java.lang.StringBuilder` |

##### `<init>` (`java.lang.Object`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       1 | `<init>` | `java.util.BitSet` |

##### `<init>` (`java.util.Arrays$ArrayList`)

|      % | Samples | Caller   | Location           |
| -----: | ------: | -------- | ------------------ |
| 100.0% |       1 | `asList` | `java.util.Arrays` |

##### `<init>` (`java.util.LinkedHashMap$LinkedHashIterator`)

|      % | Samples | Caller   | Location                                      |
| -----: | ------: | -------- | --------------------------------------------- |
| 100.0% |       1 | `<init>` | `java.util.LinkedHashMap$LinkedEntryIterator` |

##### `<init>` (`kotlin.collections.builders.MapBuilder`)

|      % | Samples | Caller   | Location                                 |
| -----: | ------: | -------- | ---------------------------------------- |
| 100.0% |       1 | `<init>` | `kotlin.collections.builders.MapBuilder` |

##### `<init>` (`kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$TypeTable`)

|      % | Samples | Caller   | Location                                                       |
| -----: | ------: | -------- | -------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$TypeTable` |

##### `<init>` (`kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMapBuilder`)

|      % | Samples | Caller    | Location                                                                       |
| -----: | ------: | --------- | ------------------------------------------------------------------------------ |
| 100.0% |       1 | `builder` | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap` |

##### `addElementType` (`java.lang.reflect.Proxy$ProxyBuilder`)

|      % | Samples | Caller            | Location                               |
| -----: | ------: | ----------------- | -------------------------------------- |
| 100.0% |       1 | `referencedTypes` | `java.lang.reflect.Proxy$ProxyBuilder` |

##### `allocateUninitializedArray0` (`jdk.internal.misc.Unsafe`)

|      % | Samples | Caller                       | Location                   |
| -----: | ------: | ---------------------------- | -------------------------- |
| 100.0% |       1 | `allocateUninitializedArray` | `jdk.internal.misc.Unsafe` |

##### `appendElement` (`kotlin.text.StringsKt__AppendableKt`)

|      % | Samples | Caller   | Location                                           |
| -----: | ------: | -------- | -------------------------------------------------- |
| 100.0% |       1 | `joinTo` | `kotlin.collections.CollectionsKt___CollectionsKt` |

##### `asReversed` (`kotlin.collections.CollectionsKt__ReversedViewsKt`)

|      % | Samples | Caller                    | Location                                                                         |
| -----: | ------: | ------------------------- | -------------------------------------------------------------------------------- |
| 100.0% |       1 | `isCallTheFirstStatement` | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder` |

##### `checkAndAddEntry` (`java.util.zip.ZipFile$Source`)

|      % | Samples | Caller    | Location                       |
| -----: | ------: | --------- | ------------------------------ |
| 100.0% |       1 | `initCEN` | `java.util.zip.ZipFile$Source` |

##### `clinit` (`java.lang.invoke.InvokerBytecodeGenerator`)

|      % | Samples | Caller                        | Location                                    |
| -----: | ------: | ----------------------------- | ------------------------------------------- |
| 100.0% |       1 | `generateCustomizedCodeBytes` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `contains` (`java.util.ArrayList`)

|      % | Samples | Caller     | Location                                           |
| -----: | ------: | ---------- | -------------------------------------------------- |
| 100.0% |       1 | `contains` | `kotlin.collections.CollectionsKt___CollectionsKt` |

##### `containsKey` (`kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap`)

|      % | Samples | Caller        | Location                                                                                  |
| -----: | ------: | ------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       1 | `containsKey` | `kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMap` |

##### `copyOf` (`java.util.Arrays`)

|      % | Samples | Caller                   | Location                          |
| -----: | ------: | ------------------------ | --------------------------------- |
| 100.0% |       1 | `ensureCapacityInternal` | `java.lang.AbstractStringBuilder` |

##### `I2C/C2I adapters(0xbab)` (`<unknown>`)

|      % | Samples | Caller | Location                         |
| -----: | ------: | ------ | -------------------------------- |
| 100.0% |       1 | `run`  | `sun.invoke.util.VerifyAccess$1` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|      % | Samples | Caller                   | Location                                                                           |
| -----: | ------: | ------------------------ | ---------------------------------------------------------------------------------- |
| 100.0% |       1 | `toDeprecationsProvider` | `org.jetbrains.kotlin.fir.declarations.DeprecationAnnotationInfoPerUseSiteStorage` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                   | Location                                                |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 67.6% |     892 | `_pthread_start`                           | `<unknown>`                                             |
| 67.6% |     892 | `thread_start`                             | `<unknown>`                                             |
| 67.6% |     891 | `Thread::call_run`                         | `<unknown>`                                             |
| 67.6% |     891 | `thread_native_entry`                      | `<unknown>`                                             |
| 61.3% |     809 | `CompileBroker::compiler_thread_loop`      | `<unknown>`                                             |
| 61.3% |     809 | `JavaThread::thread_main_inner`            | `<unknown>`                                             |
| 60.6% |     799 | `CompileBroker::invoke_compiler_on_method` | `<unknown>`                                             |
| 42.5% |     561 | `C2Compiler::compile_method`               | `<unknown>`                                             |
| 42.5% |     561 | `Compile::Compile`                         | `<unknown>`                                             |
| 31.8% |     420 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`             |
| 31.8% |     420 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`             |
| 26.4% |     348 | `invoke`                                   | `java.lang.invoke.LambdaForm$MH.0x000000d801009400`     |
| 26.4% |     348 | `invoke`                                   | `java.lang.reflect.Method`                              |
| 26.4% |     348 | `invoke`                                   | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 26.4% |     348 | `invokeExact_MT`                           | `java.lang.invoke.Invokers$Holder`                      |
| 26.4% |     348 | `invokeImpl`                               | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 26.4% |     348 | `invokeStatic`                             | `java.lang.invoke.LambdaForm$DMH.0x000000d801008000`    |
| 26.4% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
| 26.4% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`  |
| 26.3% |     347 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|     % | Samples | Function                                   | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 61.3% |     809 | `CompileBroker::compiler_thread_loop`      | `<unknown>` |
| 60.6% |     799 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
| 42.5% |     561 | `C2Compiler::compile_method`               | `<unknown>` |
| 42.5% |     561 | `Compile::Compile`                         | `<unknown>` |
| 21.6% |     285 | `Compile::Code_Gen`                        | `<unknown>` |
| 17.6% |     232 | `Compilation::Compilation`                 | `<unknown>` |
| 17.6% |     232 | `Compilation::compile_method`              | `<unknown>` |
| 16.3% |     215 | `Compile::Optimize`                        | `<unknown>` |
| 16.2% |     214 | `Compilation::compile_java_method`         | `<unknown>` |
| 11.8% |     156 | `PhaseChaitin::Register_Allocate`          | `<unknown>` |
| 10.0% |     132 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
|  9.0% |     119 | `PhaseIdealLoop::PhaseIdealLoop`           | `<unknown>` |
|  9.0% |     119 | `PhaseIdealLoop::build_and_optimize`       | `<unknown>` |
|  7.1% |      93 | `Compilation::emit_lir`                    | `<unknown>` |
|  6.1% |      81 | `LinearScan::do_linear_scan`               | `<unknown>` |
|  5.5% |      72 | `Compilation::build_hir`                   | `<unknown>` |
|  4.5% |      60 | `Compile::optimize_loops`                  | `<unknown>` |
|  4.0% |      53 | `PhaseIterGVN::optimize`                   | `<unknown>` |
|  3.9% |      52 | `GraphBuilder::GraphBuilder`               | `<unknown>` |
|  3.8% |      50 | `PhaseIterGVN::transform_old`              | `<unknown>` |

##### Native

|     % | Samples | Function                                        | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 67.6% |     892 | `_pthread_start`                                | `<unknown>` |
| 67.6% |     892 | `thread_start`                                  | `<unknown>` |
| 67.6% |     891 | `Thread::call_run`                              | `<unknown>` |
| 67.6% |     891 | `thread_native_entry`                           | `<unknown>` |
| 61.3% |     809 | `JavaThread::thread_main_inner`                 | `<unknown>` |
| 17.6% |     232 | `Compiler::compile_method`                      | `<unknown>` |
|  5.4% |      71 | `WorkerThread::run`                             | `<unknown>` |
|  4.8% |      63 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |
|  4.4% |      58 | `Java_java_lang_ClassLoader_defineClass1`       | `<unknown>` |
|  4.4% |      58 | `KlassFactory::create_from_stream`              | `<unknown>` |
|  4.3% |      57 | `JVM_DefineClassWithSource`                     | `<unknown>` |
|  4.3% |      57 | `Parse::Parse`                                  | `<unknown>` |
|  4.3% |      57 | `Parse::do_all_blocks`                          | `<unknown>` |
|  4.3% |      57 | `Parse::do_one_block`                           | `<unknown>` |
|  4.3% |      57 | `ParseGenerator::generate`                      | `<unknown>` |
|  4.3% |      57 | `SystemDictionary::resolve_class_from_stream`   | `<unknown>` |
|  4.3% |      57 | `jvm_define_class_common`                       | `<unknown>` |
|  4.1% |      54 | `Parse::do_call`                                | `<unknown>` |
|  3.9% |      52 | `IR::IR`                                        | `<unknown>` |
|  3.9% |      52 | `IRScope::IRScope`                              | `<unknown>` |

##### Ours

|     % | Samples | Function                                   | Location                                                         |
| ----: | ------: | ------------------------------------------ | ---------------------------------------------------------------- |
| 31.8% |     420 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`                      |
| 31.8% |     420 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`                      |
| 26.4% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                     |
| 26.4% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`           |
| 26.3% |     347 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 26.2% |     346 | `doMainNoExit`                             | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 26.2% |     346 | `doMainNoExit$default`                     | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 26.2% |     346 | `exec`                                     | `org.jetbrains.kotlin.cli.common.CLICompiler`                    |
| 25.2% |     333 | `doExecutePhased`                          | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                     |
| 25.2% |     333 | `execImpl`                                 | `org.jetbrains.kotlin.cli.common.CLICompiler`                    |
| 25.2% |     332 | `execute`                                  | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.2% |     332 | `executeAndReturnPipeLineArtifact`         | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.2% |     332 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.2% |     332 | `runPhasedPipeline`                        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 24.9% |     329 | `invoke`                                   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`      |
| 24.9% |     329 | `invoke`                                   | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`          |
| 24.9% |     329 | `invokeToplevel`                           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`             |
| 24.9% |     329 | `phaseBody`                                | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
| 16.6% |     219 | `executePhase`                             | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
| 12.1% |     160 | `resolveAndCheckFir`                       | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |

##### Garbage collector

|    % | Samples | Function                                                                                                                                                        | Location    |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.0% |      39 | `G1EvacuateRegionsBaseTask::work`                                                                                                                               | `<unknown>` |
| 2.3% |      30 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                                                                 | `<unknown>` |
| 1.5% |      20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region`                                                                              | `<unknown>` |
| 1.5% |      20 | `G1RebuildRSAndScrubTask::work`                                                                                                                                 | `<unknown>` |
| 1.5% |      20 | `HeapRegionManager::par_iterate`                                                                                                                                | `<unknown>` |
| 1.4% |      19 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                                                                        | `<unknown>` |
| 1.3% |      17 | `G1EvacuateRegionsTask::scan_roots`                                                                                                                             | `<unknown>` |
| 1.2% |      16 | `G1EvacuateRegionsTask::evacuate_live_objects`                                                                                                                  | `<unknown>` |
| 1.2% |      16 | `G1ParEvacuateFollowersClosure::do_void`                                                                                                                        | `<unknown>` |
| 1.1% |      15 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                                                               | `<unknown>` |
| 1.1% |      15 | `G1ParScanThreadState::steal_and_trim_queue`                                                                                                                    | `<unknown>` |
| 1.1% |      15 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                                                          | `<unknown>` |
| 1.1% |      14 | `G1RemSet::scan_heap_roots`                                                                                                                                     | `<unknown>` |
| 1.1% |      14 | `G1ScanHRForRegionClosure::do_heap_region`                                                                                                                      | `<unknown>` |
| 1.1% |      14 | `G1ScanHRForRegionClosure::scan_heap_roots`                                                                                                                     | `<unknown>` |
| 1.1% |      14 | `G1ScanHRForRegionClosure::scan_memregion`                                                                                                                      | `<unknown>` |
| 1.1% |      14 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `<unknown>` |
| 1.0% |      13 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                                                                               | `<unknown>` |
| 0.9% |      12 | `G1CMConcurrentMarkingTask::work`                                                                                                                               | `<unknown>` |
| 0.9% |      12 | `G1CMTask::do_marking_step`                                                                                                                                     | `<unknown>` |

##### Standard library

|     % | Samples | Function                | Location                                              |
| ----: | ------: | ----------------------- | ----------------------------------------------------- |
| 26.4% |     348 | `invoke`                | `java.lang.invoke.LambdaForm$MH.0x000000d801009400`   |
| 26.4% |     348 | `invoke`                | `java.lang.reflect.Method`                            |
| 26.4% |     348 | `invoke`                | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 26.4% |     348 | `invokeExact_MT`        | `java.lang.invoke.Invokers$Holder`                    |
| 26.4% |     348 | `invokeImpl`            | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 26.4% |     348 | `invokeStatic`          | `java.lang.invoke.LambdaForm$DMH.0x000000d801008000`  |
|  5.1% |      67 | `loadClass`             | `java.lang.ClassLoader`                               |
|  5.0% |      66 | `read`                  | `java.io.FilterInputStream`                           |
|  4.9% |      65 | `read`                  | `java.util.zip.ZipInputStream`                        |
|  4.9% |      64 | `inflate`               | `java.util.zip.Inflater`                              |
|  4.8% |      63 | `inflateBytesBytes`     | `java.util.zip.Inflater`                              |
|  4.8% |      63 | `read`                  | `java.util.zip.InflaterInputStream`                   |
|  4.6% |      61 | `defineClass`           | `java.lang.ClassLoader`                               |
|  4.5% |      60 | `defineClass1`          | `java.lang.ClassLoader`                               |
|  4.2% |      56 | `resumeWith`            | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |
|  1.1% |      15 | `getValue`              | `kotlin.UnsafeLazyImpl`                               |
|  0.9% |      12 | `getValue`              | `kotlin.SafePublicationLazyImpl`                      |
|  0.8% |      10 | `getValue`              | `kotlin.SynchronizedLazyImpl`                         |
|  0.6% |       8 | `checkNotNullParameter` | `kotlin.jvm.internal.Intrinsics`                      |
|  0.6% |       8 | `getValue`              | `kotlin.reflect.jvm.internal.ReflectProperties$Val`   |

##### JIT

|    % | Samples | Function                  | Location    |
| ---: | ------: | ------------------------- | ----------- |
| 0.5% |       6 | `I2C/C2I adapters(0xb)`   | `<unknown>` |
| 0.2% |       3 | `itable stub`             | `<unknown>` |
| 0.2% |       2 | `I2C/C2I adapters(0xbbb)` | `<unknown>` |
| 0.2% |       2 | `zero_blocks`             | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbab)` | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbb)`  | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     892 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     891 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     891 | `_pthread_start` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     809 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     809 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     799 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |     561 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |     561 | `C2Compiler::compile_method` | `<unknown>` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     420 | `main` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x000000d801009400`)

|      % | Samples | Caller           | Location                           |
| -----: | ------: | ---------------- | ---------------------------------- |
| 100.0% |     348 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invoke` (`java.lang.reflect.Method`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     348 | `run`  | `org.jetbrains.kotlin.preloading.Preloader` |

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

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x000000d801008000`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |     348 | `invoke` | `java.lang.invoke.LambdaForm$MH.0x000000d801009400` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     348 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000d801008000` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|      % | Samples | Caller | Location                                     |
| -----: | ------: | ------ | -------------------------------------------- |
| 100.0% |     348 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMain` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |     347 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `doMainNoExit` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller                 | Location                                                |
| -----: | ------: | ---------------------- | ------------------------------------------------------- |
| 100.0% |     346 | `doMainNoExit$default` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit$default` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller   | Location                                                |
| -----: | ------: | -------- | ------------------------------------------------------- |
| 100.0% |     346 | `doMain` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller         | Location                                                |
| -----: | ------: | -------------- | ------------------------------------------------------- |
| 100.0% |     346 | `doMainNoExit` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
| 100.0% |     346 | `exec`         | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `doExecutePhased` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller            | Location                                      |
| -----: | ------: | ----------------- | --------------------------------------------- |
| 100.0% |     333 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`  |
| 100.0% |     333 | `execImpl`        | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execImpl` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller | Location                                      |
| -----: | ------: | ------ | --------------------------------------------- |
| 100.0% |     333 | `exec` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execute` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller            | Location                                     |
| -----: | ------: | ----------------- | -------------------------------------------- |
| 100.0% |     332 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |     332 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller    | Location                                                |
| -----: | ------: | --------- | ------------------------------------------------------- |
| 100.0% |     332 | `execute` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `runPhasedPipeline` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                             | Location                                                |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 100.0% |     332 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Caller           | Location                                             |
| -----: | ------: | ---------------- | ---------------------------------------------------- |
| 100.0% |     329 | `invokeToplevel` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Caller     | Location                                                          |
| -----: | ------: | ---------- | ----------------------------------------------------------------- |
| 100.0% |     329 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
|   5.5% |      18 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
|   1.2% |       4 | `runPhase` | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |

##### `invokeToplevel` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Caller              | Location                                                |
| -----: | ------: | ------------------- | ------------------------------------------------------- |
| 100.0% |     329 | `runPhasedPipeline` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `phaseBody` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|      % | Samples | Caller      | Location                                                |
| -----: | ------: | ----------- | ------------------------------------------------------- |
| 100.0% |     329 | `invoke`    | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |
| 100.0% |     329 | `phaseBody` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`       |

##### `Compile::Code_Gen` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     285 | `Compile::Compile` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     232 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     232 | `Compilation::Compilation` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |     232 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `executePhase` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`)

|      % | Samples | Caller         | Location                                                         |
| -----: | ------: | -------------- | ---------------------------------------------------------------- |
| 100.0% |     219 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
| 100.0% |     219 | `phaseBody`    | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     215 | `Compile::Compile` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |     214 | `Compilation::compile_method` | `<unknown>` |

##### `resolveAndCheckFir` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`)

|      % | Samples | Caller         | Location                                                         |
| -----: | ------: | -------------- | ---------------------------------------------------------------- |
| 100.0% |     160 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |     156 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 54.5% |      72 | `Compile::Optimize`       | `<unknown>` |
| 45.5% |      60 | `Compile::optimize_loops` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     119 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     119 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      93 | `Compilation::compile_java_method` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      81 | `Compilation::emit_lir` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      72 | `Compilation::compile_java_method` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      71 | `Thread::call_run` | `<unknown>` |

##### `loadClass` (`java.lang.ClassLoader`)

|     % | Samples | Caller                      | Location                                                                                          |
| ----: | ------: | --------------------------- | ------------------------------------------------------------------------------------------------- |
| 97.0% |      65 | `loadClass`                 | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                                          |
|  3.0% |       2 | `defineClass1`              | `java.lang.ClassLoader`                                                                           |
|  3.0% |       2 | `loadClass`                 | `java.lang.ClassLoader`                                                                           |
|  1.5% |       1 | `getDefault`                | `org.jetbrains.kotlin.scripting.definitions.ScriptDefinition$Companion`                           |
|  1.5% |       1 | `registerProjectComponents` | `org.jetbrains.kotlin.scripting.compiler.plugin.ScriptingCompilerConfigurationComponentRegistrar` |

##### `read` (`java.io.FilterInputStream`)

|     % | Samples | Caller                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 98.5% |      65 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
|  3.0% |       2 | `read`                   | `java.io.PushbackInputStream`                          |

##### `read` (`java.util.zip.ZipInputStream`)

|      % | Samples | Caller | Location                    |
| -----: | ------: | ------ | --------------------------- |
| 100.0% |      65 | `read` | `java.io.FilterInputStream` |

##### `inflate` (`java.util.zip.Inflater`)

|     % | Samples | Caller                         | Location                                                          |
| ----: | ------: | ------------------------------ | ----------------------------------------------------------------- |
| 96.9% |      62 | `read`                         | `java.util.zip.InflaterInputStream`                               |
|  3.1% |       2 | `contentsToByteArray$lambda$0` | `org.jetbrains.kotlin.cli.jvm.compiler.jarfs.ZipImplementationKt` |
|  3.1% |       2 | `inflate`                      | `java.util.zip.Inflater`                                          |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|      % | Samples | Caller              | Location                 |
| -----: | ------: | ------------------- | ------------------------ |
| 100.0% |      63 | `inflateBytesBytes` | `java.util.zip.Inflater` |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

|      % | Samples | Caller    | Location                 |
| -----: | ------: | --------- | ------------------------ |
| 100.0% |      63 | `inflate` | `java.util.zip.Inflater` |

##### `read` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Caller     | Location                       |
| ----: | ------: | ---------- | ------------------------------ |
| 98.4% |      62 | `read`     | `java.util.zip.ZipInputStream` |
|  1.6% |       1 | `getBytes` | `jdk.internal.loader.Resource` |

##### `defineClass` (`java.lang.ClassLoader`)

|     % | Samples | Caller        | Location                                                 |
| ----: | ------: | ------------- | -------------------------------------------------------- |
| 96.7% |      59 | `defineClass` | `java.lang.ClassLoader`                                  |
| 96.7% |      59 | `findClass`   | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  3.3% |       2 | `defineClass` | `java.security.SecureClassLoader`                        |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      60 | `Compile::Optimize` | `<unknown>` |

##### `defineClass1` (`java.lang.ClassLoader`)

|      % | Samples | Caller        | Location                |
| -----: | ------: | ------------- | ----------------------- |
| 100.0% |      60 | `defineClass` | `java.lang.ClassLoader` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|      % | Samples | Caller         | Location                |
| -----: | ------: | -------------- | ----------------------- |
| 100.0% |      58 | `defineClass1` | `java.lang.ClassLoader` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|     % | Samples | Caller                                               | Location    |
| ----: | ------: | ---------------------------------------------------- | ----------- |
| 94.8% |      55 | `SystemDictionary::resolve_class_from_stream`        | `<unknown>` |
|  3.4% |       2 | `ClassLoader::load_class`                            | `<unknown>` |
|  1.7% |       1 | `SystemDictionary::resolve_hidden_class_from_stream` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|      % | Samples | Caller                                    | Location    |
| -----: | ------: | ----------------------------------------- | ----------- |
| 100.0% |      57 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      57 | `ParseGenerator::generate` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      57 | `Parse::Parse` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |      57 | `Parse::do_all_blocks` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 96.5% |      55 | `Compile::Compile`                 | `<unknown>` |
| 68.4% |      39 | `PredictedCallGenerator::generate` | `<unknown>` |
| 57.9% |      33 | `Parse::do_call`                   | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      57 | `jvm_define_class_common` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      57 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Caller             | Location                                                              |
| ----: | ------: | ------------------ | --------------------------------------------------------------------- |
| 92.9% |      52 | `resumeTask`       | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`    |
| 51.8% |      29 | `processCandidate` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |
|  3.6% |       2 | `run`              | `kotlinx.coroutines.DispatchedTask`                                   |
|  1.8% |       1 | `hasNext`          | `kotlin.sequences.SequenceBuilderIterator`                            |

##### `Parse::do_call` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      54 | `Parse::do_one_block` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 54.7% |      29 | `Compile::Optimize`                    | `<unknown>` |
| 24.5% |      13 | `PhaseIdealLoop::optimize`             | `<unknown>` |
| 15.1% |       8 | `PhaseMacroExpand::expand_macro_nodes` | `<unknown>` |
|  5.7% |       3 | `Compile::remove_speculative_types`    | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      52 | `IRScope::IRScope` | `<unknown>` |

##### `IR::IR` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      52 | `Compilation::build_hir` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

|      % | Samples | Caller   | Location    |
| -----: | ------: | -------- | ----------- |
| 100.0% |      52 | `IR::IR` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      50 | `PhaseIterGVN::optimize` | `<unknown>` |
|   2.0% |       1 | `IfNode::Ideal_common`   | `<unknown>` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      39 | `WorkerThread::run` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|     % | Samples | Caller                                                              | Location    |
| ----: | ------: | ------------------------------------------------------------------- | ----------- |
| 46.7% |      14 | `G1ScanHRForRegionClosure::scan_memregion`                          | `<unknown>` |
| 43.3% |      13 | `G1ParScanThreadState::steal_and_trim_queue`                        | `<unknown>` |
|  6.7% |       2 | `void G1ParCopyClosure<(G1Barrier)0, false>::do_oop_work<oopDesc*>` | `<unknown>` |
|  3.3% |       1 | `G1ParEvacuateFollowersClosure::do_void`                            | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      20 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      20 | `WorkerThread::run` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      20 | `G1RebuildRSAndScrubTask::work` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Caller                                                                             | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 63.2% |      12 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`  | `<unknown>` |
| 36.8% |       7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      17 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      16 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |      16 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      15 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |      15 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |      15 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|     % | Samples | Caller                                                 | Location                                                                           |
| ----: | ------: | ------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| 66.7% |      10 | `resolveVariableAccessAndSelectCandidateImpl$lambda$1` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                           |
| 13.3% |       2 | `getSystem`                                            | `org.jetbrains.kotlin.fir.resolve.calls.candidate.Candidate`                       |
|  6.7% |       1 | `approximateParametrizedType$lambda$1`                 | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                              |
|  6.7% |       1 | `getClassifierResolverResult`                          | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.PlainJavaClassifierType` |
|  6.7% |       1 | `getReversedFilteredLocalScopes`                       | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName`            |

##### `G1RemSet::scan_heap_roots` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      14 | `G1EvacuateRegionsTask::scan_roots` | `<unknown>` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      14 | `G1RemSet::scan_heap_roots` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_heap_roots` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      14 | `G1ScanHRForRegionClosure::do_heap_region` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`<unknown>`)

|      % | Samples | Caller                                                                                                                                                          | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      14 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `<unknown>` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      14 | `G1ScanHRForRegionClosure::scan_heap_roots` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|      % | Samples | Caller                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |      13 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      12 | `WorkerThread::run` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      12 | `G1CMConcurrentMarkingTask::work` | `<unknown>` |

##### `getValue` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Caller                                     | Location                                                                          |
| ----: | ------: | ------------------------------------------ | --------------------------------------------------------------------------------- |
| 58.3% |       7 | `getJavaField`                             | `kotlin.reflect.jvm.internal.DescriptorKProperty`                                 |
| 25.0% |       3 | `getAnnotationInfo`                        | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer`   |
|  8.3% |       1 | `getImplicitScope`                         | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue`                    |
|  8.3% |       1 | `getOptionalAnnotationClassNamesByPackage` | `org.jetbrains.kotlin.fir.java.deserialization.OptionalAnnotationClassesProvider` |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Caller                            | Location                                                                 |
| ----: | ------: | --------------------------------- | ------------------------------------------------------------------------ |
| 20.0% |       2 | `getInstance`                     | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$Companion`                |
| 10.0% |       1 | `getAnnotations`                  | `org.jetbrains.kotlin.ir.descriptors.IrBasedDeclarationDescriptor`       |
| 10.0% |       1 | `getDefaultPerformanceManager`    | `org.jetbrains.kotlin.cli.common.CLICompiler`                            |
| 10.0% |       1 | `getErrorTypeForCapturedTypeStub` | `org.jetbrains.kotlin.fir.backend.Fir2IrTypeConverter`                   |
| 10.0% |       1 | `getMAP`                          | `org.jetbrains.kotlin.fir.analysis.diagnostics.FirErrorsDefaultMessages` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller                                   | Location                                                                         |
| ----: | ------: | ---------------------------------------- | -------------------------------------------------------------------------------- |
| 12.5% |       1 | `<init>`                                 | `org.jetbrains.kotlin.cli.jvm.index.JvmDependenciesIndexImpl$ClassSearchRequest` |
| 12.5% |       1 | `<init>`                                 | `org.jetbrains.kotlin.fir.declarations.impl.FirDeclarationStatusImpl`            |
| 12.5% |       1 | `getOriginalForSubstitutionOverrideAttr` | `org.jetbrains.kotlin.fir.ClassMembersKt`                                        |
| 12.5% |       1 | `getValue`                               | `org.jetbrains.kotlin.fir.caches.FirCacheWithPostComputeKt`                      |
| 12.5% |       1 | `hasNoInferAnnotation`                   | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl`     |

##### `getValue` (`kotlin.reflect.jvm.internal.ReflectProperties$Val`)

|     % | Samples | Caller             | Location                                                     |
| ----: | ------: | ------------------ | ------------------------------------------------------------ |
| 87.5% |       7 | `getDescriptor`    | `kotlin.reflect.jvm.internal.DescriptorKProperty`            |
| 50.0% |       4 | `getDescriptor`    | `kotlin.reflect.jvm.internal.KClassImpl$Data`                |
| 37.5% |       3 | `getModuleData`    | `kotlin.reflect.jvm.internal.KDeclarationContainerImpl$Data` |
| 12.5% |       1 | `getQualifiedName` | `kotlin.reflect.jvm.internal.KClassImpl$Data`                |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller                           | Location                                                                                                       |
| ----: | ------: | -------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 16.7% |       1 | `checkOptions`                   | `jdk.internal.jrtfs.JrtFileSystem`                                                                             |
| 16.7% |       1 | `generate`                       | `java.lang.invoke.InnerClassLambdaMetafactory$ForwardingMethodGenerator`                                       |
| 16.7% |       1 | `generateClassFile`              | `java.lang.reflect.ProxyGenerator`                                                                             |
| 16.7% |       1 | `isArrayTypeOrNullableArrayType` | `org.jetbrains.kotlin.fir.types.ConeBuiltinTypeUtilsKt`                                                        |
| 16.7% |       1 | `visitArray`                     | `org.jetbrains.kotlin.load.kotlin.header.ReadKotlinClassHeaderAnnotationVisitor$KotlinMetadataArgumentVisitor` |

##### `itable stub` (`<unknown>`)

|     % | Samples | Caller                    | Location                                                |
| ----: | ------: | ------------------------- | ------------------------------------------------------- |
| 33.3% |       1 | `collectionSizeOrDefault` | `kotlin.collections.CollectionsKt__IterablesKt`         |
| 33.3% |       1 | `getExtension`            | `com.intellij.openapi.util.io.FileUtilRt`               |
| 33.3% |       1 | `runIsPossibleSubtype`    | `org.jetbrains.kotlin.types.AbstractNullabilityChecker` |

##### `I2C/C2I adapters(0xbbb)` (`<unknown>`)

|     % | Samples | Caller                             | Location                                                                      |
| ----: | ------: | ---------------------------------- | ----------------------------------------------------------------------------- |
| 50.0% |       1 | `enqueueResolveTasksForNoReceiver` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension` |
| 50.0% |       1 | `visitFunctionCall`                | `org.jetbrains.kotlin.fir.visitors.FirVisitorVoid`                            |

##### `zero_blocks` (`<unknown>`)

|      % | Samples | Caller   | Location                        |
| -----: | ------: | -------- | ------------------------------- |
| 100.0% |       2 | `<init>` | `java.io.ByteArrayOutputStream` |

##### `I2C/C2I adapters(0xbab)` (`<unknown>`)

|      % | Samples | Caller | Location                         |
| -----: | ------: | ------ | -------------------------------- |
| 100.0% |       1 | `run`  | `sun.invoke.util.VerifyAccess$1` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|      % | Samples | Caller                   | Location                                                                           |
| -----: | ------: | ------------------------ | ---------------------------------------------------------------------------------- |
| 100.0% |       1 | `toDeprecationsProvider` | `org.jetbrains.kotlin.fir.declarations.DeprecationAnnotationInfoPerUseSiteStorage` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 99.9% |     891 | `thread_native_entry` | `<unknown>` |
|  0.1% |       1 | `ThreadJavaMain`      | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     892 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 90.8% |     809 | `JavaThread::thread_main_inner` | `<unknown>` |
|  8.0% |      71 | `WorkerThread::run`             | `<unknown>` |
|  0.7% |       6 | `VMThread::run`                 | `<unknown>` |
|  0.3% |       3 | `WatcherThread::run`            | `<unknown>` |
|  0.2% |       2 | `ConcurrentGCThread::run`       | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     891 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 98.8% |     799 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
|  1.2% |      10 | `CompileQueue::get`                        | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Callee                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     809 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 70.2% |     561 | `C2Compiler::compile_method`    | `<unknown>` |
| 29.0% |     232 | `Compiler::compile_method`      | `<unknown>` |
|  0.5% |       4 | `ciEnv::get_method_from_handle` | `<unknown>` |
|  0.3% |       2 | `ciEnv::ciEnv`                  | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     561 | `Compile::Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 50.8% |     285 | `Compile::Code_Gen`                      | `<unknown>` |
| 38.3% |     215 | `Compile::Optimize`                      | `<unknown>` |
|  9.8% |      55 | `ParseGenerator::generate`               | `<unknown>` |
|  0.4% |       2 | `Compile::inline_string_calls`           | `<unknown>` |
|  0.4% |       2 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `main` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Callee | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     420 | `run`  | `org.jetbrains.kotlin.preloading.Preloader` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

|     % | Samples | Callee           | Location                                               |
| ----: | ------: | ---------------- | ------------------------------------------------------ |
| 82.9% |     348 | `invoke`         | `java.lang.reflect.Method`                             |
| 16.9% |      71 | `preloadClasses` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
|  0.2% |       1 | `getMethod`      | `java.lang.Class`                                      |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x000000d801009400`)

|      % | Samples | Callee         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     348 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000d801008000` |

##### `invoke` (`java.lang.reflect.Method`)

|      % | Samples | Callee   | Location                                          |
| -----: | ------: | -------- | ------------------------------------------------- |
| 100.0% |     348 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee       | Location                                          |
| -----: | ------: | ------------ | ------------------------------------------------- |
| 100.0% |     348 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Callee         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     348 | `invoke`       | `java.lang.invoke.LambdaForm$MH.0x000000d801009400`  |
|   1.4% |       5 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x000000d801230000` |
|   0.3% |       1 | `invokeStatic` | `java.lang.invoke.DirectMethodHandle$Holder`         |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee           | Location                           |
| -----: | ------: | ---------------- | ---------------------------------- |
| 100.0% |     348 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x000000d801008000`)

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

|     % | Samples | Callee                         | Location                                                |
| ----: | ------: | ------------------------------ | ------------------------------------------------------- |
| 99.7% |     346 | `doMainNoExit$default`         | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  0.3% |       1 | `setupIdeaStandaloneExecution` | `org.jetbrains.kotlin.cli.jvm.compiler.CompatKt`        |

##### `doMainNoExit` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Callee | Location                                      |
| -----: | ------: | ------ | --------------------------------------------- |
| 100.0% |     346 | `exec` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doMainNoExit$default` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Callee         | Location                                                |
| -----: | ------: | -------------- | ------------------------------------------------------- |
| 100.0% |     346 | `doMainNoExit` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee                              | Location                                                                |
| -----: | ------: | ----------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |     346 | `exec`                              | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|  96.2% |     333 | `execImpl`                          | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|   2.3% |       8 | `<clinit>`                          | `org.jetbrains.kotlin.cli.common.ArgumentsKt`                           |
|   1.4% |       5 | `parseCommandLineArguments$default` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |

##### `doExecutePhased` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Callee                         | Location                                                |
| -----: | ------: | ------------------------------ | ------------------------------------------------------- |
| 100.0% |     333 | `doExecutePhased`              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
|  99.7% |     332 | `execute`                      | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|   0.3% |       1 | `getDefaultPerformanceManager` | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `execImpl` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee            | Location                                     |
| -----: | ------: | ----------------- | -------------------------------------------- |
| 100.0% |     333 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execute` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |     332 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee              | Location                                                |
| -----: | ------: | ------------------- | ------------------------------------------------------- |
| 100.0% |     332 | `runPhasedPipeline` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                             | Location                                                |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 100.0% |     332 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `runPhasedPipeline` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|     % | Samples | Callee                     | Location                                                                    |
| ----: | ------: | -------------------------- | --------------------------------------------------------------------------- |
| 99.1% |     329 | `invokeToplevel`           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`                        |
|  0.6% |       2 | `reportToMessageCollector` | `org.jetbrains.kotlin.cli.common.fir.FirDiagnosticsCompilerResultsReporter` |
|  0.3% |       1 | `createCompoundPhase`      | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmCliPipeline`                      |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Callee   | Location                                                |
| -----: | ------: | -------- | ------------------------------------------------------- |
| 100.0% |     329 | `invoke` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Callee      | Location                                                         |
| -----: | ------: | ----------- | ---------------------------------------------------------------- |
| 100.0% |     329 | `phaseBody` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
|   5.5% |      18 | `phaseBody` | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|   1.2% |       4 | `phaseBody` | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |

##### `invokeToplevel` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Callee   | Location                                                    |
| -----: | ------: | -------- | ----------------------------------------------------------- |
| 100.0% |     329 | `invoke` | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |

##### `phaseBody` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|      % | Samples | Callee         | Location                                                              |
| -----: | ------: | -------------- | --------------------------------------------------------------------- |
| 100.0% |     329 | `phaseBody`    | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                     |
|  66.6% |     219 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`      |
|  23.4% |      77 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase`       |
|   9.1% |      30 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFir2IrPipelinePhase`        |
|   0.9% |       3 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmConfigurationPipelinePhase` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 54.7% |     156 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| 14.7% |      42 | `Matcher::match`                  | `<unknown>` |
| 14.0% |      40 | `PhaseOutput::Output`             | `<unknown>` |
| 13.7% |      39 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
|  1.4% |       4 | `PhaseOutput::install_code`       | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Callee                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |     232 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 92.2% |     214 | `Compilation::compile_java_method` | `<unknown>` |
|  6.9% |      16 | `ciEnv::register_method`           | `<unknown>` |
|  0.9% |       2 | `Dependencies::assert_common_1`    | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     232 | `Compilation::Compilation` | `<unknown>` |

##### `executePhase` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`)

|      % | Samples | Callee                        | Location                                                         |
| -----: | ------: | ----------------------------- | ---------------------------------------------------------------- |
| 100.0% |     219 | `executePhase`                | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|  73.1% |     160 | `resolveAndCheckFir`          | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |
|  10.0% |      22 | `createEnvironmentAndSources` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|   7.3% |      16 | `buildFirViaLightTree`        | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |
|   6.8% |      15 | `prepareJvmSessions`          | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 33.5% |      72 | `PhaseIdealLoop::optimize`             | `<unknown>` |
| 27.9% |      60 | `Compile::optimize_loops`              | `<unknown>` |
| 13.5% |      29 | `PhaseIterGVN::optimize`               | `<unknown>` |
|  5.6% |      12 | `PhaseMacroExpand::expand_macro_nodes` | `<unknown>` |
|  5.1% |      11 | `PhaseCCP::PhaseCCP`                   | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 43.5% |      93 | `Compilation::emit_lir`        | `<unknown>` |
| 33.6% |      72 | `Compilation::build_hir`       | `<unknown>` |
| 22.4% |      48 | `Compilation::emit_code_body`  | `<unknown>` |
|  0.5% |       1 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `resolveAndCheckFir` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`)

|     % | Samples | Callee          | Location                                      |
| ----: | ------: | --------------- | --------------------------------------------- |
| 76.9% |     123 | `runResolution` | `org.jetbrains.kotlin.fir.pipeline.AnalyseKt` |
| 23.1% |      37 | `runCheckers`   | `org.jetbrains.kotlin.fir.pipeline.AnalyseKt` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 18.6% |      29 | `PhaseChaitin::Split`                      | `<unknown>` |
| 15.4% |      24 | `PhaseChaitin::build_ifg_physical`         | `<unknown>` |
| 12.2% |      19 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |
|  9.0% |      14 | `PhaseChaitin::gather_lrg_masks`           | `<unknown>` |
|  7.7% |      12 | `PhaseLive::compute`                       | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 90.2% |     119 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
|  9.8% |      13 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |     119 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 32.8% |      39 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
| 17.6% |      21 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| 13.4% |      16 | `PhaseIdealLoop::Dominators`           | `<unknown>` |
|  9.2% |      11 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
|  6.7% |       8 | `PhaseIdealLoop::build_loop_tree`      | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 87.1% |      81 | `LinearScan::do_linear_scan`     | `<unknown>` |
| 10.8% |      10 | `BlockList::iterate_forward`     | `<unknown>` |
|  1.1% |       1 | `ControlFlowOptimizer::optimize` | `<unknown>` |
|  1.1% |       1 | `LinearScan::resolve_data_flow`  | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 45.7% |      37 | `LinearScan::allocate_registers`       | `<unknown>` |
| 19.8% |      16 | `LinearScan::assign_reg_num`           | `<unknown>` |
|  9.9% |       8 | `LinearScan::build_intervals`          | `<unknown>` |
|  9.9% |       8 | `LinearScan::compute_local_live_sets`  | `<unknown>` |
|  2.5% |       2 | `LinearScan::compute_global_live_sets` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 72.2% |      52 | `IR::IR`                                     | `<unknown>` |
|  9.7% |       7 | `GlobalValueNumbering::GlobalValueNumbering` | `<unknown>` |
|  5.6% |       4 | `IR::compute_use_counts`                     | `<unknown>` |
|  5.6% |       4 | `IR::eliminate_null_checks`                  | `<unknown>` |
|  2.8% |       2 | `IR::compute_code`                           | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 54.9% |      39 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |
| 28.2% |      20 | `G1RebuildRSAndScrubTask::work`   | `<unknown>` |
| 16.9% |      12 | `G1CMConcurrentMarkingTask::work` | `<unknown>` |

##### `loadClass` (`java.lang.ClassLoader`)

|     % | Samples | Callee                     | Location                                                 |
| ----: | ------: | -------------------------- | -------------------------------------------------------- |
| 91.0% |      61 | `findClass`                | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  4.5% |       3 | `findBootstrapClassOrNull` | `java.lang.ClassLoader`                                  |
|  3.0% |       2 | `findClass`                | `java.net.URLClassLoader`                                |
|  3.0% |       2 | `loadClass`                | `java.lang.ClassLoader`                                  |
|  1.5% |       1 | `findLoadedClass`          | `java.lang.ClassLoader`                                  |

##### `read` (`java.io.FilterInputStream`)

|     % | Samples | Callee | Location                       |
| ----: | ------: | ------ | ------------------------------ |
| 98.5% |      65 | `read` | `java.util.zip.ZipInputStream` |
|  3.0% |       2 | `read` | `java.io.BufferedInputStream`  |

##### `read` (`java.util.zip.ZipInputStream`)

|     % | Samples | Callee   | Location                            |
| ----: | ------: | -------- | ----------------------------------- |
| 95.4% |      62 | `read`   | `java.util.zip.InflaterInputStream` |
|  4.6% |       3 | `update` | `java.util.zip.CRC32`               |

##### `inflate` (`java.util.zip.Inflater`)

|     % | Samples | Callee                            | Location                 |
| ----: | ------: | --------------------------------- | ------------------------ |
| 98.4% |      63 | `inflateBytesBytes`               | `java.util.zip.Inflater` |
|  3.1% |       2 | `inflate`                         | `java.util.zip.Inflater` |
|  1.6% |       1 | `monitorexit_nofpu Runtime1 stub` | `<unknown>`              |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|     % | Samples | Callee                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 74.6% |      47 | `inflate_fast`                      | `<unknown>` |
| 22.2% |      14 | `inflate`                           | `<unknown>` |
|  1.6% |       1 | `jni_GetPrimitiveArrayCritical`     | `<unknown>` |
|  1.6% |       1 | `jni_ReleasePrimitiveArrayCritical` | `<unknown>` |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

|      % | Samples | Callee                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      63 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `read` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Callee    | Location                            |
| ----: | ------: | --------- | ----------------------------------- |
| 98.4% |      62 | `inflate` | `java.util.zip.Inflater`            |
|  1.6% |       1 | `fill`    | `java.util.zip.InflaterInputStream` |

##### `defineClass` (`java.lang.ClassLoader`)

|     % | Samples | Callee            | Location                |
| ----: | ------: | ----------------- | ----------------------- |
| 98.4% |      60 | `defineClass1`    | `java.lang.ClassLoader` |
| 96.7% |      59 | `defineClass`     | `java.lang.ClassLoader` |
|  1.6% |       1 | `postDefineClass` | `java.lang.ClassLoader` |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      60 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `defineClass1` (`java.lang.ClassLoader`)

|     % | Samples | Callee                                    | Location                                                 |
| ----: | ------: | ----------------------------------------- | -------------------------------------------------------- |
| 96.7% |      58 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>`                                              |
| 16.7% |      10 | `loadClass`                               | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  3.3% |       2 | `loadClass`                               | `java.lang.ClassLoader`                                  |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 98.3% |      57 | `JVM_DefineClassWithSource` | `<unknown>` |
|  1.7% |       1 | `_platform_memmove`         | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 84.5% |      49 | `ClassFileParser::ClassFileParser`       | `<unknown>` |
| 15.5% |       9 | `ClassFileParser::create_instance_klass` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|      % | Samples | Callee                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      57 | `jvm_define_class_common` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

|      % | Samples | Callee                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      57 | `Parse::do_all_blocks`    | `<unknown>` |
|   7.0% |       4 | `Parse::do_exits`         | `<unknown>` |
|   3.5% |       2 | `Parse::build_exits`      | `<unknown>` |
|   1.8% |       1 | `Parse::create_entry_map` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      57 | `Parse::do_one_block` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 94.7% |      54 | `Parse::do_call`         | `<unknown>` |
| 28.1% |      16 | `Parse::do_field_access` | `<unknown>` |
|  3.5% |       2 | `Parse::do_checkcast`    | `<unknown>` |
|  3.5% |       2 | `Parse::do_one_bytecode` | `<unknown>` |
|  3.5% |       2 | `Parse::return_current`  | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|      % | Samples | Callee         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      57 | `Parse::Parse` | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 96.5% |      55 | `KlassFactory::create_from_stream`        | `<unknown>` |
|  3.5% |       2 | `SystemDictionary::define_instance_class` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|      % | Samples | Callee                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |      57 | `SystemDictionary::resolve_class_from_stream` | `<unknown>` |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Callee          | Location                                                                                                      |
| ----: | ------: | --------------- | ------------------------------------------------------------------------------------------------------------- |
| 64.3% |      36 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6`                         |
| 51.8% |      29 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`                      |
| 14.3% |       8 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$2`                      |
|  5.4% |       3 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$4`                      |
|  3.6% |       2 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension$enqueueResolverTasksForInvoke$3` |

##### `Parse::do_call` (`<unknown>`)

|     % | Samples | Callee                                                | Location    |
| ----: | ------: | ----------------------------------------------------- | ----------- |
| 79.6% |      43 | `PredictedCallGenerator::generate`                    | `<unknown>` |
| 61.1% |      33 | `ParseGenerator::generate`                            | `<unknown>` |
| 14.8% |       8 | `Compile::call_generator`                             | `<unknown>` |
|  7.4% |       4 | `GraphKit::record_profiled_arguments_for_speculation` | `<unknown>` |
|  5.6% |       3 | `LibraryIntrinsic::generate`                          | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 94.3% |      50 | `PhaseIterGVN::transform_old`             | `<unknown>` |
|  1.9% |       1 | `PhaseIterGVN::remove_globally_dead_node` | `<unknown>` |
|  1.9% |       1 | `PhiNode::Value`                          | `<unknown>` |
|  1.9% |       1 | `PhiNode::hash`                           | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 88.5% |      46 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
|  5.8% |       3 | `BlockBegin::iterate_preorder`       | `<unknown>` |
|  1.9% |       1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `IR::IR` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      52 | `IRScope::IRScope` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

|      % | Samples | Callee                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      52 | `GraphBuilder::GraphBuilder` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 14.0% |       7 | `StoreNode::Ideal`           | `<unknown>` |
| 10.0% |       5 | `IfNode::Ideal`              | `<unknown>` |
| 10.0% |       5 | `NodeHash::hash_find_insert` | `<unknown>` |
|  8.0% |       4 | `PhaseIterGVN::subsume_node` | `<unknown>` |
|  6.0% |       3 | `PhiNode::Ideal`             | `<unknown>` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 43.6% |      17 | `G1EvacuateRegionsTask::scan_roots`            | `<unknown>` |
| 41.0% |      16 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |
| 15.4% |       6 | `G1RemSet::scan_collection_set_code_roots`     | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|     % | Samples | Callee                                                                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 50.0% |      15 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
| 26.7% |       8 | `fwd_copy_again`                                                                                                             | `<unknown>` |
|  3.3% |       1 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

|     % | Samples | Callee                                                                            | Location    |
| ----: | ------: | --------------------------------------------------------------------------------- | ----------- |
| 65.0% |      13 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `<unknown>` |
| 35.0% |       7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      20 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|      % | Samples | Callee                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |      20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Callee                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 78.9% |      15 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|  5.3% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object`                         | `<unknown>` |
|  5.3% |       1 | `void InstanceRefKlass::oop_oop_iterate<narrowOop, G1RebuildRemSetClosure>`                            | `<unknown>` |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 82.4% |      14 | `G1RemSet::scan_heap_roots`       | `<unknown>` |
| 17.6% |       3 | `G1RootProcessor::evacuate_roots` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

|      % | Samples | Callee                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |      16 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

|     % | Samples | Callee                                          | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 93.8% |      15 | `G1ParScanThreadState::steal_and_trim_queue`    | `<unknown>` |
|  6.3% |       1 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|     % | Samples | Callee                                                                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 53.3% |       8 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

|     % | Samples | Callee                                                                                                    | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | ----------- |
| 86.7% |      13 | `G1ParScanThreadState::trim_queue_to_threshold`                                                           | `<unknown>` |
| 13.3% |       2 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 53.3% |       8 | `G1CardSet::add_card` | `<unknown>` |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|     % | Samples | Callee   | Location                                                                                              |
| ----: | ------: | -------- | ----------------------------------------------------------------------------------------------------- |
| 66.7% |      10 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x000000d8016828a0`                   |
|  6.7% |       1 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.Candidate$$Lambda.0x000000d801670000`               |
|  6.7% |       1 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName$$Lambda.0x000000d80165fce0`    |
|  6.7% |       1 | `invoke` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaClass$$Lambda.0x000000d8016089c8` |
|  6.7% |       1 | `invoke` | `org.jetbrains.kotlin.types.AbstractTypeApproximator$$Lambda.0x000000d80169b7d0`                      |

##### `G1RemSet::scan_heap_roots` (`<unknown>`)

|      % | Samples | Callee                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      14 | `G1ScanHRForRegionClosure::do_heap_region` | `<unknown>` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      14 | `G1ScanHRForRegionClosure::scan_heap_roots` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_heap_roots` (`<unknown>`)

|      % | Samples | Callee                                                                                                                                                          | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      14 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`<unknown>`)

|      % | Samples | Callee                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      14 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` (`<unknown>`)

|      % | Samples | Callee                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      14 | `G1ScanHRForRegionClosure::scan_memregion` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|     % | Samples | Callee                                                                   | Location    |
| ----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 92.3% |      12 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Callee                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      12 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 83.3% |      10 | `G1CMBitMap::iterate`                          | `<unknown>` |
|  8.3% |       1 | `G1CMTask::drain_local_queue`                  | `<unknown>` |
|  8.3% |       1 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `getValue` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Callee   | Location                                                                                                     |
| ----: | ------: | -------- | ------------------------------------------------------------------------------------------------------------ |
| 58.3% |       7 | `invoke` | `kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$0`                                                  |
| 25.0% |       3 | `invoke` | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer$$Lambda.0x000000d8015d74a0`   |
|  8.3% |       1 | `invoke` | `org.jetbrains.kotlin.fir.java.deserialization.OptionalAnnotationClassesProvider$$Lambda.0x000000d801476790` |
|  8.3% |       1 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue$$Lambda.0x000000d801655c20`                    |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Callee   | Location                                                                             |
| ----: | ------: | -------- | ------------------------------------------------------------------------------------ |
| 20.0% |       2 | `invoke` | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$$Lambda.0x000000d801755fe8`           |
| 10.0% |       1 | `invoke` | `org.jetbrains.kotlin.backend.jvm.JvmIrCodegenFactory$$Lambda.0x000000d801820000`    |
| 10.0% |       1 | `invoke` | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen$$Lambda.0x000000d801890d18`   |
| 10.0% |       1 | `invoke` | `org.jetbrains.kotlin.cli.common.CLICompiler$$Lambda.0x000000d80100a000`             |
| 10.0% |       1 | `invoke` | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile$$Lambda.0x000000d801390000` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Callee                    | Location                         |
| ----: | ------: | ------------------------- | -------------------------------- |
| 37.5% |       3 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `getValue` (`kotlin.reflect.jvm.internal.ReflectProperties$Val`)

|      % | Samples | Callee   | Location                                                    |
| -----: | ------: | -------- | ----------------------------------------------------------- |
| 100.0% |       8 | `invoke` | `kotlin.reflect.jvm.internal.ReflectProperties$LazySoftVal` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.2% |      42 | `inflate_fast` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                                         |
| 1.4% |      18 | `PhaseChaitin::Split` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                 |
| 0.9% |      12 | `PhaseChaitin::gather_lrg_masks` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                      |
| 0.8% |      11 | `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                    |
| 0.8% |      11 | `PhaseChaitin::build_ifg_physical` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                    |
| 0.7% |       9 | `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                            |
| 0.6% |       8 | `IntervalWalker::walk_to` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                    |
| 0.6% |       8 | `PhaseChaitin::elide_copy` ← `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                               |
| 0.6% |       8 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                              |
| 0.5% |       7 | `Arena::contains` ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                   |
| 0.5% |       7 | `LinearScanWalker::free_collect_inactive_fixed` ← `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`  |
| 0.5% |       7 | `PhaseAggressiveCoalesce::insert_copies` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                              |
| 0.5% |       7 | `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                  |
| 0.5% |       6 | `PhaseIdealLoop::Dominators` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                           |
| 0.5% |       6 | `PhaseIdealLoop::build_loop_late` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                  |
| 0.5% |       6 | `PhaseIdealLoop::build_loop_late_post_work` ← `PhaseIdealLoop::build_loop_late` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                        |
| 0.5% |       6 | `fwd_copy_again` ← `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ScanHRForRegionClosure::scan_memregion` ← `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` ← `G1ScanHRForRegionClosure::scan_heap_roots` ← `G1ScanHRForRegionClosure::do_heap_region` ← `G1RemSet::scan_heap_roots` ← `G1EvacuateRegionsTask::scan_roots` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start` |
| 0.4% |       5 | `Compile::identify_useful_nodes` ← `Matcher::specialize_generic_vector_operands` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                       |
| 0.4% |       5 | `PhaseCFG::partial_latency_of_defs` ← `PhaseCFG::global_code_motion` ← `PhaseCFG::do_global_code_motion` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                  |
| 0.4% |       5 | `PhaseIFG::SquareUp` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                  |
