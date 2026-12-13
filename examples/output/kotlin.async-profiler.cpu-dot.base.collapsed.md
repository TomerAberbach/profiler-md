# Sampling profile

Collected 1,283 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Compiler          | 48.2% |     619 |
| Native            | 32.0% |     410 |
| Ours              | 11.2% |     144 |
| Standard library  |  4.4% |      57 |
| Garbage collector |  2.9% |      37 |
| JIT               |  1.2% |      16 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 854 samples (66.6%) Thread::call_run
│   ├── 808 samples (63.0%) JavaThread::thread_main_inner
│   │   └── 808 samples (63.0%) CompileBroker::compiler_thread_loop
│   │       ├── 793 samples (61.8%) CompileBroker::invoke_compiler_on_method
│   │       │   ├── 555 samples (43.3%) C2Compiler::compile_method
│   │       │   │   └── 554 samples (43.2%) Compile::Compile
│   │       │   │       └── 554 samples (43.2%) 10 more callees, led by (20.9%) Compile::Code_Gen
│   │       │   ├── … 227 samples (17.7%) Compilation::compile_method
│   │       │   │   ├── 211 samples (16.4%) Compilation::compile_java_method
│   │       │   │   │   ├── 73 samples (5.7%) Compilation::build_hir
│   │       │   │   │   │   ├── … 52 samples (4.1%) GraphBuilder::iterate_bytecodes_for_block
│   │       │   │   │   │   │   ├── 30 samples (2.3%) GraphBuilder::invoke
│   │       │   │   │   │   │   │   ├── 8 samples (0.6%) ciBytecodeStream::get_method
│   │       │   │   │   │   │   │   │   └── 5 samples (0.4%, self 1.0% globally) ciObjectFactory::get_metadata
│   │       │   │   │   │   │   │   ├── 2 samples (0.2%, self 1.9% globally) tlv_get_addr
│   │       │   │   │   │   │   │   └── 20 samples (1.6%) 5 more callees, led by (1.2%) GraphBuilder::try_inline
│   │       │   │   │   │   │   ├── … 2 samples (0.2%, self 1.2% globally) _platform_memset
│   │       │   │   │   │   │   └── 15 samples (1.2%) 10 more callees, led by (0.2%) GraphBuilder::access_field
│   │       │   │   │   │   └── 17 samples (1.3%) 5 more callees, led by (0.4%) IR::compute_use_counts
│   │       │   │   │   └── 138 samples (10.8%) 3 more callees, led by (7.4%) Compilation::emit_lir
│   │       │   │   └── 16 samples (1.2%) ciEnv::register_method
│   │       │   │       ├── 15 samples (1.2%) nmethod::new_nmethod …
│   │       │   │       └── … 1 sample (0.1%, self 0.7% globally) __psynch_mutexwait
│   │       │   └── 3 samples (0.2%) ciEnv::get_method_from_handle
│   │       └── … 9 samples (0.7%) __psynch_cvwait
│   └── 46 samples (3.6%) 3 more callees, led by (3.3%) WorkerThread::run
└── 422 samples (32.9%) main at org.jetbrains.kotlin.preloading.Preloader
    └── 422 samples (32.9%) run
        ├── … 346 samples (27.0%) invokeExact_MT at java.lang.invoke.Invokers$Holder
        │   ├── … 337 samples (26.3%) exec at org.jetbrains.kotlin.cli.common.CLICompiler
        │   │   ├── … 323 samples (25.2%) invoke at org.jetbrains.kotlin.config.phaser.NamedCompilerPhase
        │   │   │   └── 323 samples (25.2%) 4 more callees, led by (23.4%) phaseBody at org.jetbrains.kotlin.cli.pipeline.PipelinePhase
        │   │   └── … 6 samples (0.5%) <clinit> at org.jetbrains.kotlin.cli.common.ArgumentsKt
        │   └── … 6 samples (0.5%) invokeStatic at java.lang.invoke.LambdaForm$DMH.0x0000000301234000
        └── 74 samples (5.8%) preloadClasses at org.jetbrains.kotlin.preloading.ClassPreloadingUtils
            └── … 73 samples (5.7%) loadAllClassesFromJars at org.jetbrains.kotlin.preloading.ClassPreloadingUtils
                ├── … 64 samples (5.0%) Java_java_util_zip_Inflater_inflateBytesBytes
                │   ├── 50 samples (3.9%) inflate_fast
                │   └── 14 samples (1.1%) 2 more callees, led by (1.0%) inflate
                └── 4 samples (0.3%) toByteArray at java.io.ByteArrayOutputStream
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                                                                                 | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.9% |      50 | `inflate_fast`                                                                                                                                           | `<unknown>` |
| 1.9% |      24 | `tlv_get_addr`                                                                                                                                           | `<unknown>` |
| 1.3% |      17 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| 1.2% |      16 | `_platform_memset`                                                                                                                                       | `<unknown>` |
| 1.2% |      15 | `PhaseChaitin::Split`                                                                                                                                    | `<unknown>` |
| 1.1% |      14 | `IndexSetIterator::advance_and_next`                                                                                                                     | `<unknown>` |
| 1.1% |      14 | `PhaseChaitin::build_ifg_physical`                                                                                                                       | `<unknown>` |
| 1.0% |      13 | `ciObjectFactory::get_metadata`                                                                                                                          | `<unknown>` |
| 0.8% |      10 | `PhaseChaitin::gather_lrg_masks`                                                                                                                         | `<unknown>` |
| 0.8% |      10 | `__psynch_cvwait`                                                                                                                                        | `<unknown>` |
| 0.7% |       9 | `InstanceKlass::find_method_index`                                                                                                                       | `<unknown>` |
| 0.7% |       9 | `IntervalWalker::walk_to`                                                                                                                                | `<unknown>` |
| 0.7% |       9 | `LinearScanWalker::free_collect_inactive_fixed`                                                                                                          | `<unknown>` |
| 0.7% |       9 | `PhaseAggressiveCoalesce::insert_copies`                                                                                                                 | `<unknown>` |
| 0.7% |       9 | `PhaseIdealLoop::build_loop_late_post_work`                                                                                                              | `<unknown>` |
| 0.7% |       9 | `PhaseLive::compute`                                                                                                                                     | `<unknown>` |
| 0.7% |       9 | `__psynch_mutexwait`                                                                                                                                     | `<unknown>` |
| 0.7% |       9 | `_platform_memmove`                                                                                                                                      | `<unknown>` |
| 0.6% |       8 | `Arena::contains`                                                                                                                                        | `<unknown>` |
| 0.6% |       8 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|    % | Samples | Function                                        | Location    |
| ---: | ------: | ----------------------------------------------- | ----------- |
| 1.2% |      15 | `PhaseChaitin::Split`                           | `<unknown>` |
| 1.1% |      14 | `IndexSetIterator::advance_and_next`            | `<unknown>` |
| 1.1% |      14 | `PhaseChaitin::build_ifg_physical`              | `<unknown>` |
| 1.0% |      13 | `ciObjectFactory::get_metadata`                 | `<unknown>` |
| 0.8% |      10 | `PhaseChaitin::gather_lrg_masks`                | `<unknown>` |
| 0.7% |       9 | `IntervalWalker::walk_to`                       | `<unknown>` |
| 0.7% |       9 | `LinearScanWalker::free_collect_inactive_fixed` | `<unknown>` |
| 0.7% |       9 | `PhaseAggressiveCoalesce::insert_copies`        | `<unknown>` |
| 0.7% |       9 | `PhaseIdealLoop::build_loop_late_post_work`     | `<unknown>` |
| 0.7% |       9 | `PhaseLive::compute`                            | `<unknown>` |
| 0.6% |       8 | `LIR_OpVisitState::visit`                       | `<unknown>` |
| 0.6% |       8 | `PhaseChaitin::post_allocate_copy_removal`      | `<unknown>` |
| 0.6% |       8 | `PhaseIdealLoop::build_loop_early`              | `<unknown>` |
| 0.6% |       8 | `PhaseIdealLoop::build_loop_late`               | `<unknown>` |
| 0.5% |       7 | `LinearScan::build_intervals`                   | `<unknown>` |
| 0.5% |       7 | `PhaseIdealLoop::Dominators`                    | `<unknown>` |
| 0.5% |       7 | `PhaseIdealLoop::is_dominator`                  | `<unknown>` |
| 0.5% |       6 | `Compile::disconnect_useless_nodes`             | `<unknown>` |
| 0.5% |       6 | `PhaseChaitin::elide_copy`                      | `<unknown>` |
| 0.5% |       6 | `PhaseLive::add_liveout`                        | `<unknown>` |

##### Native

|    % | Samples | Function                                                                                                                                                 | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.9% |      50 | `inflate_fast`                                                                                                                                           | `<unknown>` |
| 1.9% |      24 | `tlv_get_addr`                                                                                                                                           | `<unknown>` |
| 1.3% |      17 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| 1.2% |      16 | `_platform_memset`                                                                                                                                       | `<unknown>` |
| 0.8% |      10 | `__psynch_cvwait`                                                                                                                                        | `<unknown>` |
| 0.7% |       9 | `InstanceKlass::find_method_index`                                                                                                                       | `<unknown>` |
| 0.7% |       9 | `__psynch_mutexwait`                                                                                                                                     | `<unknown>` |
| 0.7% |       9 | `_platform_memmove`                                                                                                                                      | `<unknown>` |
| 0.6% |       8 | `Arena::contains`                                                                                                                                        | `<unknown>` |
| 0.6% |       8 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| 0.6% |       8 | `inflate_table`                                                                                                                                          | `<unknown>` |
| 0.6% |       8 | `pthread_jit_write_protect_np`                                                                                                                           | `<unknown>` |
| 0.4% |       5 | `_qsort`                                                                                                                                                 | `<unknown>` |
| 0.4% |       5 | `inflate`                                                                                                                                                | `<unknown>` |
| 0.4% |       5 | `sys_icache_invalidate`                                                                                                                                  | `<unknown>` |
| 0.3% |       4 | `ClassVerifier::verify_invoke_instructions`                                                                                                              | `<unknown>` |
| 0.3% |       4 | `CodeCache::make_marked_nmethods_deoptimized`                                                                                                            | `<unknown>` |
| 0.3% |       4 | `SymbolTable::lookup_only`                                                                                                                               | `<unknown>` |
| 0.3% |       4 | `bsearch`                                                                                                                                                | `<unknown>` |
| 0.3% |       4 | `compare_immediate_pair`                                                                                                                                 | `<unknown>` |

##### Ours

|    % | Samples | Function                | Location                                                                                  |
| ---: | ------: | ----------------------- | ----------------------------------------------------------------------------------------- |
| 0.2% |       2 | `advance`               | `org.jetbrains.kotlin.lexer._JetLexer`                                                    |
| 0.2% |       2 | `readMethod`            | `org.jetbrains.org.objectweb.asm.ClassReader`                                             |
| 0.1% |       1 | `<init>`                | `com.intellij.lang.impl.PsiBuilderImpl$Token`                                             |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackContext`                      |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.fir.declarations.FirDeclaration`                                    |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.fir.resolve.TypeResolutionConfiguration`                            |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor$ArgumentContext` |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.fir.resolve.dfa.RealVariable`                                       |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`                                 |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.load.kotlin.FileBasedKotlinClass$4`                                 |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`                        |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.metadata.jvm.JvmModuleProtoBuf$PackageParts`                        |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.protobuf.ByteString$Output`                                         |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.util.AttributeArrayOwner`                                           |
| 0.1% |       1 | `<init>`                | `org.jetbrains.kotlin.util.OneElementArrayMap`                                            |
| 0.1% |       1 | `<init>`                | `org.jetbrains.org.objectweb.asm.tree.FieldInsnNode`                                      |
| 0.1% |       1 | `InvokeResolvePriority` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`                                 |
| 0.1% |       1 | `accept`                | `org.jetbrains.kotlin.fir.declarations.FirNamedFunction`                                  |
| 0.1% |       1 | `accept`                | `org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`                                       |
| 0.1% |       1 | `accept`                | `org.jetbrains.kotlin.ir.expressions.IrTypeOperatorCall`                                  |

##### Standard library

|    % | Samples | Function                               | Location                                                                       |
| ---: | ------: | -------------------------------------- | ------------------------------------------------------------------------------ |
| 0.6% |       8 | `checkNotNullParameter`                | `kotlin.jvm.internal.Intrinsics`                                               |
| 0.5% |       6 | `sanitizeStackTrace`                   | `kotlin.jvm.internal.Intrinsics`                                               |
| 0.2% |       2 | `hasNext`                              | `kotlin.collections.EmptyIterator`                                             |
| 0.1% |       1 | `<init>`                               | `java.lang.invoke.MemberName`                                                  |
| 0.1% |       1 | `<init>`                               | `java.util.ArrayList`                                                          |
| 0.1% |       1 | `<init>`                               | `java.util.concurrent.locks.ReentrantLock$Sync`                                |
| 0.1% |       1 | `<init>`                               | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap` |
| 0.1% |       1 | `addUninitializedType`                 | `jdk.internal.org.objectweb.asm.SymbolTable`                                   |
| 0.1% |       1 | `basicType`                            | `java.lang.invoke.LambdaForm$BasicType`                                        |
| 0.1% |       1 | `checkForComodification$kotlin_stdlib` | `kotlin.collections.builders.MapBuilder$Itr`                                   |
| 0.1% |       1 | `checkIndex`                           | `java.lang.String`                                                             |
| 0.1% |       1 | `checkIndex`                           | `java.util.Objects`                                                            |
| 0.1% |       1 | `checkNotNull`                         | `kotlin.jvm.internal.Intrinsics`                                               |
| 0.1% |       1 | `copyOf`                               | `java.util.Arrays`                                                             |
| 0.1% |       1 | `copyOfRangeByte`                      | `java.util.Arrays`                                                             |
| 0.1% |       1 | `drop`                                 | `kotlin.collections.CollectionsKt___CollectionsKt`                             |
| 0.1% |       1 | `equals`                               | `java.lang.String`                                                             |
| 0.1% |       1 | `erase`                                | `java.lang.invoke.MethodType`                                                  |
| 0.1% |       1 | `get`                                  | `java.lang.ThreadLocal`                                                        |
| 0.1% |       1 | `getBytes`                             | `java.lang.String`                                                             |

##### Garbage collector

|    % | Samples | Function                                                                                                                                                        | Location    |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 0.3% |       4 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                                                                  | `<unknown>` |
| 0.2% |       3 | `G1CardSet::add_card`                                                                                                                                           | `<unknown>` |
| 0.2% |       3 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                                                          | `<unknown>` |
| 0.2% |       3 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                                                          | `<unknown>` |
| 0.2% |       2 | `G1CardSet::add_to_howl`                                                                                                                                        | `<unknown>` |
| 0.2% |       2 | `G1CardSetHashTable::get_or_add`                                                                                                                                | `<unknown>` |
| 0.2% |       2 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                                                               | `<unknown>` |
| 0.2% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                                                                        | `<unknown>` |
| 0.2% |       2 | `void G1CMTask::process_grey_task_entry<true>`                                                                                                                  | `<unknown>` |
| 0.2% |       2 | `void G1ScanCardClosure::do_oop_work<narrowOop>`                                                                                                                | `<unknown>` |
| 0.2% |       2 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>`                                    | `<unknown>` |
| 0.1% |       1 | `G1CMTask::drain_global_stack`                                                                                                                                  | `<unknown>` |
| 0.1% |       1 | `G1CollectedHeap::register_nmethod`                                                                                                                             | `<unknown>` |
| 0.1% |       1 | `G1ConcurrentMark::mark_in_bitmap`                                                                                                                              | `<unknown>` |
| 0.1% |       1 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                                                                 | `<unknown>` |
| 0.1% |       1 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`                                                                                                        | `<unknown>` |
| 0.1% |       1 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `<unknown>` |
| 0.1% |       1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                                                                  | `<unknown>` |
| 0.1% |       1 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                                                         | `<unknown>` |
| 0.1% |       1 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                                                         | `<unknown>` |

##### JIT

|    % | Samples | Function                        | Location    |
| ---: | ------: | ------------------------------- | ----------- |
| 0.5% |       6 | `I2C/C2I adapters(0xb)`         | `<unknown>` |
| 0.3% |       4 | `I2C/C2I adapters(0xbb)`        | `<unknown>` |
| 0.2% |       3 | `itable stub`                   | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xa)`         | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbebaabaa)` | `<unknown>` |
| 0.1% |       1 | `zero_blocks`                   | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      50 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `tlv_get_addr` (`<unknown>`)

|    % | Samples | Caller                               | Location    |
| ---: | ------: | ------------------------------------ | ----------- |
| 8.3% |       2 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |
| 8.3% |       2 | `GraphBuilder::invoke`               | `<unknown>` |
| 8.3% |       2 | `TypeInstPtr::make`                  | `<unknown>` |
| 4.2% |       1 | `BlockBegin::try_merge`              | `<unknown>` |
| 4.2% |       1 | `GraphBuilder::method_return`        | `<unknown>` |

##### `SymbolTable::do_lookup` (`<unknown>`)

|     % | Samples | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 64.7% |      11 | `SymbolTable::lookup_only`                     | `<unknown>` |
| 17.6% |       3 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |
| 17.6% |       3 | `SymbolTable::new_symbol`                      | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 12.5% |       2 | `ConNode::make`                 | `<unknown>` |
| 12.5% |       2 | `GraphBuilder::append_with_bci` | `<unknown>` |
|  6.3% |       1 | `ConstMethod::allocate`         | `<unknown>` |
|  6.3% |       1 | `ConstantPool::allocate`        | `<unknown>` |
|  6.3% |       1 | `LinearScan::do_linear_scan`    | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      15 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|     % | Samples | Caller                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 21.4% |       3 | `PhaseLive::add_liveout`           | `<unknown>` |
| 14.3% |       2 | `PhaseChaitin::Simplify`           | `<unknown>` |
| 14.3% |       2 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |
| 14.3% |       2 | `PhaseIFG::effective_degree`       | `<unknown>` |
|  7.1% |       1 | `PhaseChaitin::Select`             | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      14 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 30.8% |       4 | `ciEnv::get_klass_by_index_impl` | `<unknown>` |
| 15.4% |       2 | `ciBytecodeStream::get_method`   | `<unknown>` |
| 15.4% |       2 | `ciEnv::get_klass_by_name_impl`  | `<unknown>` |
| 15.4% |       2 | `ciMethod::ensure_method_data`   | `<unknown>` |
|  7.7% |       1 | `ciEnv::get_method_from_handle`  | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      10 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      10 | `PlatformMonitor::wait` | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|     % | Samples | Caller                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 55.6% |       5 | `InstanceKlass::uncached_lookup_method`           | `<unknown>` |
| 11.1% |       1 | `InstanceKlass::find_local_method`                | `<unknown>` |
| 11.1% |       1 | `InstanceKlass::find_method`                      | `<unknown>` |
| 11.1% |       1 | `InstanceKlass::initialize_impl`                  | `<unknown>` |
| 11.1% |       1 | `LinkResolver::lookup_instance_method_in_klasses` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 77.8% |       7 | `IntervalWalker::walk_to`        | `<unknown>` |
| 11.1% |       1 | `LinearScan::allocate_registers` | `<unknown>` |
| 11.1% |       1 | `LinearScan::compute_oop_map`    | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_fixed` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |       9 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       9 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

|     % | Samples | Caller                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 88.9% |       8 | `PhaseIdealLoop::build_loop_late`    | `<unknown>` |
| 11.1% |       1 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseLive::compute` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       9 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       9 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `_platform_memmove` (`<unknown>`)

|     % | Samples | Caller                              | Location    |
| ----: | ------: | ----------------------------------- | ----------- |
| 22.2% |       2 | `PhaseIdealLoop::set_idom`          | `<unknown>` |
| 22.2% |       2 | `PhaseOutput::Output`               | `<unknown>` |
| 11.1% |       1 | `Node_Array::grow`                  | `<unknown>` |
| 11.1% |       1 | `SharedRuntime::resolve_sub_helper` | `<unknown>` |
| 11.1% |       1 | `Type::Initialize`                  | `<unknown>` |

##### `Arena::contains` (`<unknown>`)

|     % | Samples | Caller           | Location    |
| ----: | ------: | ---------------- | ----------- |
| 87.5% |       7 | `Matcher::xform` | `<unknown>` |
| 12.5% |       1 | `Matcher::match` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 87.5% |       7 | `DebugInformationRecorder::describe_scope`         | `<unknown>` |
| 12.5% |       1 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |

##### `LIR_OpVisitState::visit` (`<unknown>`)

|     % | Samples | Caller                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 50.0% |       4 | `LinearScan::assign_reg_num`          | `<unknown>` |
| 25.0% |       2 | `LinearScan::build_intervals`         | `<unknown>` |
| 25.0% |       2 | `LinearScan::compute_local_live_sets` | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |       8 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       8 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       8 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `inflate_table` (`<unknown>`)

|      % | Samples | Caller    | Location    |
| -----: | ------: | --------- | ----------- |
| 100.0% |       8 | `inflate` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 37.5% |       3 | `JVM_Clone`                     | `<unknown>` |
| 25.0% |       2 | `JVM_IHashCode`                 | `<unknown>` |
| 12.5% |       1 | `InterpreterRuntime::anewarray` | `<unknown>` |
| 12.5% |       1 | `jni_GetByteArrayRegion`        | `<unknown>` |
| 12.5% |       1 | `jni_GetPrimitiveArrayCritical` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller                     | Location                                                           |
| ----: | ------: | -------------------------- | ------------------------------------------------------------------ |
| 12.5% |       1 | `enqueueResolverTask`      | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |
| 12.5% |       1 | `getClassId`               | `org.jetbrains.kotlin.fir.types.ConeTypeUtilsKt`                   |
| 12.5% |       1 | `getExtensionFunctionType` | `org.jetbrains.kotlin.fir.types.CompilerConeAttributesKt`          |
| 12.5% |       1 | `getValue`                 | `org.jetbrains.kotlin.config.AnalysisFlag$Delegate`                |
| 12.5% |       1 | `isExtensionFunctionType`  | `org.jetbrains.kotlin.fir.types.CompilerConeAttributesKt`          |

##### `LinearScan::build_intervals` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       7 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::is_dominator` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |       7 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|     % | Samples | Caller                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 83.3% |       5 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
| 16.7% |       1 | `PhaseCCP::transform`                    | `<unknown>` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       6 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `PhaseLive::add_liveout` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |       6 | `PhaseLive::compute` | `<unknown>` |

##### `sanitizeStackTrace` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller                    | Location                         |
| -----: | ------: | ------------------------- | -------------------------------- |
| 100.0% |       6 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller            | Location                                                                                                                  |
| ----: | ------: | ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 16.7% |       1 | `<init>`          | `org.jetbrains.kotlin.resolve.calls.inference.components.TrivialConstraintTypeInferenceOracle$$Lambda.0x00000003016be1f8` |
| 16.7% |       1 | `arguments`       | `java.lang.invoke.LambdaForm`                                                                                             |
| 16.7% |       1 | `check`           | `org.jetbrains.kotlin.fir.resolve.calls.stages.MapArguments`                                                              |
| 16.7% |       1 | `computeIrOrigin` | `org.jetbrains.kotlin.fir.backend.utils.OriginUtilsKt`                                                                    |
| 16.7% |       1 | `mapRawSignature` | `org.jetbrains.kotlin.backend.jvm.codegen.JvmMethodSignatureClashDetector`                                                |

##### `_qsort` (`<unknown>`)

|     % | Samples | Caller                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 60.0% |       3 | `TypeInterfaces::make`          | `<unknown>` |
| 20.0% |       1 | `PhaseBlockLayout::grow_traces` | `<unknown>` |
| 20.0% |       1 | `_qsort`                        | `<unknown>` |

##### `inflate` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       5 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `sys_icache_invalidate` (`<unknown>`)

|     % | Samples | Caller                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 40.0% |       2 | `CompiledIC::set_to_monomorphic` | `<unknown>` |
| 20.0% |       1 | `CodeBuffer::copy_code_to`       | `<unknown>` |
| 20.0% |       1 | `CompiledIC::set_to_clean`       | `<unknown>` |
| 20.0% |       1 | `nmethod::nmethod`               | `<unknown>` |

##### `ClassVerifier::verify_invoke_instructions` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       4 | `ClassVerifier::verify_method` | `<unknown>` |

##### `CodeCache::make_marked_nmethods_deoptimized` (`<unknown>`)

|      % | Samples | Caller                                  | Location    |
| -----: | ------: | --------------------------------------- | ----------- |
| 100.0% |       4 | `Deoptimization::deoptimize_all_marked` | `<unknown>` |

##### `SymbolTable::lookup_only` (`<unknown>`)

|     % | Samples | Caller                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 75.0% |       3 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |
| 25.0% |       1 | `ClassFileParser::parse_constant_pool`         | `<unknown>` |

##### `bsearch` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       4 | `encoding_for_logical_immediate` | `<unknown>` |

##### `compare_immediate_pair` (`<unknown>`)

|      % | Samples | Caller    | Location    |
| -----: | ------: | --------- | ----------- |
| 100.0% |       4 | `bsearch` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       4 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|     % | Samples | Caller               | Location                                                                                                                         |
| ----: | ------: | -------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 25.0% |       1 | `functionProto`      | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer`                                                                    |
| 25.0% |       1 | `invoke`             | `org.jetbrains.kotlin.backend.common.linkage.issues.SignatureClashDetector$$Lambda.0x00000003018cb2c0`                           |
| 25.0% |       1 | `isEnabledByDefault` | `org.jetbrains.kotlin.config.LanguageVersionSettingsKt`                                                                          |
| 25.0% |       1 | `revert`             | `org.jetbrains.kotlin.codegen.optimization.nullCheck.RedundantNullCheckMethodTransformer$TransformerPass$NullabilityAssumptions` |

##### `G1CardSet::add_card` (`<unknown>`)

|     % | Samples | Caller                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 66.7% |       2 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| 33.3% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                               | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |       3 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |       3 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `itable stub` (`<unknown>`)

|     % | Samples | Caller                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 33.3% |       1 | `checkElement`                 | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
| 33.3% |       1 | `getSubstitutedUnderlyingType` | `org.jetbrains.kotlin.types.ExpandedTypeUtilsKt`                                        |
| 33.3% |       1 | `isIntersection`               | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt`                        |

##### `advance` (`org.jetbrains.kotlin.lexer._JetLexer`)

|      % | Samples | Caller        | Location                         |
| -----: | ------: | ------------- | -------------------------------- |
| 100.0% |       2 | `locateToken` | `com.intellij.lexer.FlexAdapter` |

##### `readMethod` (`org.jetbrains.org.objectweb.asm.ClassReader`)

|      % | Samples | Caller   | Location                                      |
| -----: | ------: | -------- | --------------------------------------------- |
| 100.0% |       2 | `accept` | `org.jetbrains.org.objectweb.asm.ClassReader` |

##### `hasNext` (`kotlin.collections.EmptyIterator`)

|     % | Samples | Caller                                  | Location                                                                         |
| ----: | ------: | --------------------------------------- | -------------------------------------------------------------------------------- |
| 50.0% |       1 | `flattenTo`                             | `org.jetbrains.kotlin.utils.addToStdlib.AddToStdlibKt`                           |
| 50.0% |       1 | `loadExperimentalitiesFromAnnotationTo` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageBaseChecker` |

##### `G1CardSet::add_to_howl` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       2 | `G1CardSet::add_card` | `<unknown>` |

##### `G1CardSetHashTable::get_or_add` (`<unknown>`)

|     % | Samples | Caller                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 50.0% |       1 | `G1CardSet::add_card`                                                                                  | `<unknown>` |
| 50.0% |       1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       2 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|      % | Samples | Caller                                                                            | Location    |
| -----: | ------: | --------------------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       2 | `G1CMBitMap::iterate` | `<unknown>` |

##### `void G1ScanCardClosure::do_oop_work<narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                                                           | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `void OopOopIterateBoundedDispatch<G1ScanCardClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                            | Location    |
| -----: | ------: | ------------------------------------------------- | ----------- |
| 100.0% |       2 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |

##### `<init>` (`com.intellij.lang.impl.PsiBuilderImpl$Token`)

|      % | Samples | Caller   | Location                                                 |
| -----: | ------: | -------- | -------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `com.intellij.lang.impl.PsiBuilderImpl$SingleLexemeNode` |

##### `<init>` (`org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackContext`)

|      % | Samples | Caller      | Location                                                                       |
| -----: | ------: | ----------- | ------------------------------------------------------------------------------ |
| 100.0% |       1 | `transform` | `org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackMethodTransformer` |

##### `<init>` (`org.jetbrains.kotlin.fir.declarations.FirDeclaration`)

|      % | Samples | Caller   | Location                                               |
| -----: | ------: | -------- | ------------------------------------------------------ |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.declarations.FirDeclaration` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.TypeResolutionConfiguration`)

|      % | Samples | Caller   | Location                                                       |
| -----: | ------: | -------- | -------------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.resolve.TypeResolutionConfiguration` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor$ArgumentContext`)

|      % | Samples | Caller                      | Location                                                                  |
| -----: | ------: | --------------------------- | ------------------------------------------------------------------------- |
| 100.0% |       1 | `resolveArgumentExpression` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.dfa.RealVariable`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |       1 | `get`  | `org.jetbrains.kotlin.fir.resolve.dfa.VariableStorage` |

##### `<init>` (`org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`)

|      % | Samples | Caller   | Location                                                  |
| -----: | ------: | -------- | --------------------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol` |

##### `<init>` (`org.jetbrains.kotlin.load.kotlin.FileBasedKotlinClass$4`)

|      % | Samples | Caller         | Location                                                |
| -----: | ------: | -------------- | ------------------------------------------------------- |
| 100.0% |       1 | `visitMembers` | `org.jetbrains.kotlin.load.kotlin.FileBasedKotlinClass` |

##### `<init>` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`)

|      % | Samples | Caller   | Location                                                           |
| -----: | ------: | -------- | ------------------------------------------------------------------ |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value` |

##### `<init>` (`org.jetbrains.kotlin.metadata.jvm.JvmModuleProtoBuf$PackageParts`)

|      % | Samples | Caller   | Location                                                           |
| -----: | ------: | -------- | ------------------------------------------------------------------ |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.metadata.jvm.JvmModuleProtoBuf$PackageParts` |

##### `<init>` (`org.jetbrains.kotlin.protobuf.ByteString$Output`)

|      % | Samples | Caller      | Location                                   |
| -----: | ------: | ----------- | ------------------------------------------ |
| 100.0% |       1 | `newOutput` | `org.jetbrains.kotlin.protobuf.ByteString` |

##### `<init>` (`org.jetbrains.kotlin.util.AttributeArrayOwner`)

|      % | Samples | Caller   | Location                                        |
| -----: | ------: | -------- | ----------------------------------------------- |
| 100.0% |       1 | `<init>` | `org.jetbrains.kotlin.util.AttributeArrayOwner` |

##### `<init>` (`org.jetbrains.kotlin.util.OneElementArrayMap`)

|      % | Samples | Caller              | Location                                        |
| -----: | ------: | ------------------- | ----------------------------------------------- |
| 100.0% |       1 | `registerComponent` | `org.jetbrains.kotlin.util.AttributeArrayOwner` |

##### `<init>` (`org.jetbrains.org.objectweb.asm.tree.FieldInsnNode`)

|      % | Samples | Caller           | Location                                          |
| -----: | ------: | ---------------- | ------------------------------------------------- |
| 100.0% |       1 | `visitFieldInsn` | `org.jetbrains.org.objectweb.asm.tree.MethodNode` |

##### `InvokeResolvePriority` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`)

|      % | Samples | Caller                | Location                                                                 |
| -----: | ------: | --------------------- | ------------------------------------------------------------------------ |
| 100.0% |       1 | `interceptTowerGroup` | `org.jetbrains.kotlin.fir.resolve.calls.tower.InvokeReceiverResolveTask` |

##### `accept` (`org.jetbrains.kotlin.fir.declarations.FirNamedFunction`)

|      % | Samples | Caller         | Location                                                                                |
| -----: | ------: | -------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       1 | `checkElement` | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |

##### `accept` (`org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`)

|      % | Samples | Caller         | Location                                                                                |
| -----: | ------: | -------------- | --------------------------------------------------------------------------------------- |
| 100.0% |       1 | `checkElement` | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |

##### `accept` (`org.jetbrains.kotlin.ir.expressions.IrTypeOperatorCall`)

|      % | Samples | Caller           | Location                                                    |
| -----: | ------: | ---------------- | ----------------------------------------------------------- |
| 100.0% |       1 | `acceptChildren` | `org.jetbrains.kotlin.ir.expressions.IrContainerExpression` |

##### `<init>` (`java.lang.invoke.MemberName`)

|      % | Samples | Caller                           | Location                               |
| -----: | ------: | -------------------------------- | -------------------------------------- |
| 100.0% |       1 | `varHandleOperationLinkerMethod` | `java.lang.invoke.MethodHandleNatives` |

##### `<init>` (`java.util.ArrayList`)

|      % | Samples | Caller     | Location                                               |
| -----: | ------: | ---------- | ------------------------------------------------------ |
| 100.0% |       1 | `toIrType` | `org.jetbrains.kotlin.fir.backend.Fir2IrTypeConverter` |

##### `<init>` (`java.util.concurrent.locks.ReentrantLock$Sync`)

|      % | Samples | Caller   | Location                                               |
| -----: | ------: | -------- | ------------------------------------------------------ |
| 100.0% |       1 | `<init>` | `java.util.concurrent.locks.ReentrantLock$NonfairSync` |

##### `<init>` (`kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap`)

|      % | Samples | Caller | Location                                                                       |
| -----: | ------: | ------ | ------------------------------------------------------------------------------ |
| 100.0% |       1 | `put`  | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap` |

##### `addUninitializedType` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|      % | Samples | Caller    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |       1 | `execute` | `jdk.internal.org.objectweb.asm.Frame` |

##### `basicType` (`java.lang.invoke.LambdaForm$BasicType`)

|      % | Samples | Caller       | Location                                    |
| -----: | ------: | ------------ | ------------------------------------------- |
| 100.0% |       1 | `returnType` | `java.lang.invoke.LambdaForm$NamedFunction` |

##### `checkForComodification$kotlin_stdlib` (`kotlin.collections.builders.MapBuilder$Itr`)

|      % | Samples | Caller | Location                                            |
| -----: | ------: | ------ | --------------------------------------------------- |
| 100.0% |       1 | `next` | `kotlin.collections.builders.MapBuilder$EntriesItr` |

##### `checkIndex` (`java.lang.String`)

|      % | Samples | Caller   | Location                 |
| -----: | ------: | -------- | ------------------------ |
| 100.0% |       1 | `charAt` | `java.lang.StringLatin1` |

##### `checkIndex` (`java.util.Objects`)

|      % | Samples | Caller | Location              |
| -----: | ------: | ------ | --------------------- |
| 100.0% |       1 | `get`  | `java.util.ArrayList` |

##### `checkNotNull` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller      | Location                                                                                           |
| -----: | ------: | ----------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `transform` | `org.jetbrains.kotlin.codegen.optimization.temporaryVals.TemporaryVariablesEliminationTransformer` |

##### `copyOf` (`java.util.Arrays`)

|      % | Samples | Caller                   | Location                          |
| -----: | ------: | ------------------------ | --------------------------------- |
| 100.0% |       1 | `ensureCapacityInternal` | `java.lang.AbstractStringBuilder` |

##### `copyOfRangeByte` (`java.util.Arrays`)

|      % | Samples | Caller        | Location           |
| -----: | ------: | ------------- | ------------------ |
| 100.0% |       1 | `copyOfRange` | `java.util.Arrays` |

##### `drop` (`kotlin.collections.CollectionsKt___CollectionsKt`)

|      % | Samples | Caller                | Location                                                                    |
| -----: | ------: | --------------------- | --------------------------------------------------------------------------- |
| 100.0% |       1 | `capitalizeFirstWord` | `org.jetbrains.kotlin.util.capitalizeDecapitalize.CapitalizeDecapitalizeKt` |

##### `equals` (`java.lang.String`)

|      % | Samples | Caller    | Location            |
| -----: | ------: | --------- | ------------------- |
| 100.0% |       1 | `getNode` | `java.util.HashMap` |

##### `erase` (`java.lang.invoke.MethodType`)

|      % | Samples | Caller              | Location                      |
| -----: | ------: | ------------------- | ----------------------------- |
| 100.0% |       1 | `checkForTypeAlias` | `java.lang.invoke.MemberName` |

##### `get` (`java.lang.ThreadLocal`)

|      % | Samples | Caller | Location                |
| -----: | ------: | ------ | ----------------------- |
| 100.0% |       1 | `get`  | `java.lang.ThreadLocal` |

##### `getBytes` (`java.lang.String`)

|      % | Samples | Caller        | Location                          |
| -----: | ------: | ------------- | --------------------------------- |
| 100.0% |       1 | `putStringAt` | `java.lang.AbstractStringBuilder` |

##### `G1CMTask::drain_global_stack` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |       1 | `G1CMBitMap::iterate` | `<unknown>` |

##### `G1CollectedHeap::register_nmethod` (`<unknown>`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |       1 | `nmethod::new_nmethod` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |       1 | `G1CMTask::make_reference_grey` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       1 | `G1ScanHRForRegionClosure::scan_memregion` | `<unknown>` |

##### `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       1 | `G1ParScanThreadState::do_partial_array` | `<unknown>` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |       1 | `G1ScanHRForRegionClosure::scan_heap_roots` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       1 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `G1ConcurrentMark::scan_root_region` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       1 | `G1ConcurrentMark::scan_root_region` | `<unknown>` |

##### `I2C/C2I adapters(0xa)` (`<unknown>`)

|      % | Samples | Caller   | Location                                       |
| -----: | ------: | -------- | ---------------------------------------------- |
| 100.0% |       1 | `<init>` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `zero_blocks` (`<unknown>`)

|      % | Samples | Caller   | Location                                 |
| -----: | ------: | -------- | ---------------------------------------- |
| 100.0% |       1 | `<init>` | `kotlin.collections.builders.MapBuilder` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                   | Location                                                |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 66.6% |     855 | `_pthread_start`                           | `<unknown>`                                             |
| 66.6% |     855 | `thread_start`                             | `<unknown>`                                             |
| 66.6% |     854 | `Thread::call_run`                         | `<unknown>`                                             |
| 66.6% |     854 | `thread_native_entry`                      | `<unknown>`                                             |
| 63.0% |     808 | `CompileBroker::compiler_thread_loop`      | `<unknown>`                                             |
| 63.0% |     808 | `JavaThread::thread_main_inner`            | `<unknown>`                                             |
| 61.8% |     793 | `CompileBroker::invoke_compiler_on_method` | `<unknown>`                                             |
| 43.3% |     555 | `C2Compiler::compile_method`               | `<unknown>`                                             |
| 43.2% |     554 | `Compile::Compile`                         | `<unknown>`                                             |
| 32.9% |     422 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`             |
| 32.9% |     422 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`             |
| 27.1% |     348 | `invoke`                                   | `java.lang.invoke.LambdaForm$MH.0x0000000301009800`     |
| 27.1% |     348 | `invoke`                                   | `java.lang.reflect.Method`                              |
| 27.1% |     348 | `invoke`                                   | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 27.1% |     348 | `invokeExact_MT`                           | `java.lang.invoke.Invokers$Holder`                      |
| 27.1% |     348 | `invokeImpl`                               | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 27.1% |     348 | `invokeStatic`                             | `java.lang.invoke.LambdaForm$DMH.0x0000000301008400`    |
| 27.1% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
| 27.1% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`  |
| 27.0% |     347 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|     % | Samples | Function                                   | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 63.0% |     808 | `CompileBroker::compiler_thread_loop`      | `<unknown>` |
| 61.8% |     793 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
| 43.3% |     555 | `C2Compiler::compile_method`               | `<unknown>` |
| 43.2% |     554 | `Compile::Compile`                         | `<unknown>` |
| 20.9% |     268 | `Compile::Code_Gen`                        | `<unknown>` |
| 17.8% |     228 | `Compilation::Compilation`                 | `<unknown>` |
| 17.7% |     227 | `Compilation::compile_method`              | `<unknown>` |
| 16.4% |     211 | `Compilation::compile_java_method`         | `<unknown>` |
| 16.0% |     205 | `Compile::Optimize`                        | `<unknown>` |
| 12.1% |     155 | `PhaseChaitin::Register_Allocate`          | `<unknown>` |
|  9.4% |     121 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
|  8.3% |     106 | `PhaseIdealLoop::PhaseIdealLoop`           | `<unknown>` |
|  8.3% |     106 | `PhaseIdealLoop::build_and_optimize`       | `<unknown>` |
|  7.4% |      95 | `Compilation::emit_lir`                    | `<unknown>` |
|  6.5% |      84 | `LinearScan::do_linear_scan`               | `<unknown>` |
|  5.7% |      73 | `Compilation::build_hir`                   | `<unknown>` |
|  4.8% |      62 | `Compile::optimize_loops`                  | `<unknown>` |
|  4.7% |      60 | `PhaseIterGVN::optimize`                   | `<unknown>` |
|  4.4% |      56 | `GraphBuilder::GraphBuilder`               | `<unknown>` |
|  4.4% |      56 | `PhaseIterGVN::transform_old`              | `<unknown>` |

##### Native

|     % | Samples | Function                                        | Location    |
| ----: | ------: | ----------------------------------------------- | ----------- |
| 66.6% |     855 | `_pthread_start`                                | `<unknown>` |
| 66.6% |     855 | `thread_start`                                  | `<unknown>` |
| 66.6% |     854 | `Thread::call_run`                              | `<unknown>` |
| 66.6% |     854 | `thread_native_entry`                           | `<unknown>` |
| 63.0% |     808 | `JavaThread::thread_main_inner`                 | `<unknown>` |
| 17.8% |     228 | `Compiler::compile_method`                      | `<unknown>` |
|  5.1% |      65 | `Parse::Parse`                                  | `<unknown>` |
|  5.1% |      65 | `Parse::do_all_blocks`                          | `<unknown>` |
|  5.1% |      65 | `Parse::do_one_block`                           | `<unknown>` |
|  5.1% |      65 | `ParseGenerator::generate`                      | `<unknown>` |
|  5.0% |      64 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |
|  4.4% |      56 | `IR::IR`                                        | `<unknown>` |
|  4.4% |      56 | `IRScope::IRScope`                              | `<unknown>` |
|  4.3% |      55 | `Parse::do_call`                                | `<unknown>` |
|  3.9% |      50 | `Java_java_lang_ClassLoader_defineClass1`       | `<unknown>` |
|  3.9% |      50 | `inflate_fast`                                  | `<unknown>` |
|  3.8% |      49 | `JVM_DefineClassWithSource`                     | `<unknown>` |
|  3.8% |      49 | `jvm_define_class_common`                       | `<unknown>` |
|  3.7% |      48 | `SystemDictionary::resolve_class_from_stream`   | `<unknown>` |
|  3.5% |      45 | `KlassFactory::create_from_stream`              | `<unknown>` |

##### Ours

|     % | Samples | Function                                   | Location                                                         |
| ----: | ------: | ------------------------------------------ | ---------------------------------------------------------------- |
| 32.9% |     422 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`                      |
| 32.9% |     422 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`                      |
| 27.1% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                     |
| 27.1% |     348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`           |
| 27.0% |     347 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 27.0% |     347 | `doMainNoExit$default`                     | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 27.0% |     346 | `doMainNoExit`                             | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`          |
| 27.0% |     346 | `exec`                                     | `org.jetbrains.kotlin.cli.common.CLICompiler`                    |
| 26.0% |     333 | `doExecutePhased`                          | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                     |
| 26.0% |     333 | `execImpl`                                 | `org.jetbrains.kotlin.cli.common.CLICompiler`                    |
| 25.9% |     332 | `execute`                                  | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.9% |     332 | `executeAndReturnPipeLineArtifact`         | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.9% |     332 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.7% |     330 | `runPhasedPipeline`                        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`          |
| 25.6% |     329 | `invoke`                                   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`      |
| 25.6% |     329 | `invoke`                                   | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`          |
| 25.6% |     329 | `invokeToplevel`                           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`             |
| 25.6% |     329 | `phaseBody`                                | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
| 17.1% |     220 | `executePhase`                             | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
| 12.2% |     157 | `resolveAndCheckFir`                       | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |

##### Standard library

|     % | Samples | Function                | Location                                              |
| ----: | ------: | ----------------------- | ----------------------------------------------------- |
| 27.1% |     348 | `invoke`                | `java.lang.invoke.LambdaForm$MH.0x0000000301009800`   |
| 27.1% |     348 | `invoke`                | `java.lang.reflect.Method`                            |
| 27.1% |     348 | `invoke`                | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 27.1% |     348 | `invokeExact_MT`        | `java.lang.invoke.Invokers$Holder`                    |
| 27.1% |     348 | `invokeImpl`            | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 27.1% |     348 | `invokeStatic`          | `java.lang.invoke.LambdaForm$DMH.0x0000000301008400`  |
|  5.1% |      65 | `read`                  | `java.io.FilterInputStream`                           |
|  5.1% |      65 | `read`                  | `java.util.zip.InflaterInputStream`                   |
|  5.1% |      65 | `read`                  | `java.util.zip.ZipInputStream`                        |
|  5.0% |      64 | `inflate`               | `java.util.zip.Inflater`                              |
|  5.0% |      64 | `inflateBytesBytes`     | `java.util.zip.Inflater`                              |
|  4.4% |      57 | `loadClass`             | `java.lang.ClassLoader`                               |
|  4.1% |      53 | `defineClass`           | `java.lang.ClassLoader`                               |
|  3.9% |      50 | `defineClass1`          | `java.lang.ClassLoader`                               |
|  3.6% |      46 | `resumeWith`            | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |
|  1.1% |      14 | `checkNotNullParameter` | `kotlin.jvm.internal.Intrinsics`                      |
|  1.1% |      14 | `getValue`              | `kotlin.SafePublicationLazyImpl`                      |
|  1.0% |      13 | `getValue`              | `kotlin.SynchronizedLazyImpl`                         |
|  0.8% |      10 | `linkCallSite`          | `java.lang.invoke.MethodHandleNatives`                |
|  0.8% |      10 | `linkCallSiteImpl`      | `java.lang.invoke.MethodHandleNatives`                |

##### Garbage collector

|    % | Samples | Function                                                                                                                                                        | Location    |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 1.2% |      16 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region`                                                                              | `<unknown>` |
| 1.2% |      16 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                                                                        | `<unknown>` |
| 1.2% |      16 | `G1RebuildRSAndScrubTask::work`                                                                                                                                 | `<unknown>` |
| 1.2% |      16 | `HeapRegionManager::par_iterate`                                                                                                                                | `<unknown>` |
| 1.1% |      14 | `G1EvacuateRegionsBaseTask::work`                                                                                                                               | `<unknown>` |
| 0.9% |      12 | `G1EvacuateRegionsTask::scan_roots`                                                                                                                             | `<unknown>` |
| 0.9% |      12 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                                                                               | `<unknown>` |
| 0.9% |      11 | `G1RemSet::scan_heap_roots`                                                                                                                                     | `<unknown>` |
| 0.9% |      11 | `G1ScanHRForRegionClosure::do_heap_region`                                                                                                                      | `<unknown>` |
| 0.9% |      11 | `G1ScanHRForRegionClosure::scan_heap_roots`                                                                                                                     | `<unknown>` |
| 0.9% |      11 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `<unknown>` |
| 0.8% |      10 | `G1CMConcurrentMarkingTask::work`                                                                                                                               | `<unknown>` |
| 0.8% |      10 | `G1CMTask::do_marking_step`                                                                                                                                     | `<unknown>` |
| 0.8% |      10 | `G1ScanHRForRegionClosure::scan_memregion`                                                                                                                      | `<unknown>` |
| 0.7% |       9 | `void G1CMTask::process_grey_task_entry<true>`                                                                                                                  | `<unknown>` |
| 0.7% |       9 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                                                          | `<unknown>` |
| 0.6% |       8 | `G1CMBitMap::iterate`                                                                                                                                           | `<unknown>` |
| 0.5% |       7 | `G1CardSet::add_card`                                                                                                                                           | `<unknown>` |
| 0.5% |       7 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                                                                 | `<unknown>` |
| 0.3% |       4 | `G1CMTask::drain_local_queue`                                                                                                                                   | `<unknown>` |

##### JIT

|    % | Samples | Function                        | Location    |
| ---: | ------: | ------------------------------- | ----------- |
| 0.5% |       6 | `I2C/C2I adapters(0xb)`         | `<unknown>` |
| 0.3% |       4 | `I2C/C2I adapters(0xbb)`        | `<unknown>` |
| 0.2% |       3 | `itable stub`                   | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xa)`         | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbebaabaa)` | `<unknown>` |
| 0.1% |       1 | `zero_blocks`                   | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     855 | `thread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     854 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     854 | `_pthread_start` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     808 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     808 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     793 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |     555 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |     554 | `C2Compiler::compile_method` | `<unknown>` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     422 | `main` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x0000000301009800`)

|      % | Samples | Caller           | Location                           |
| -----: | ------: | ---------------- | ---------------------------------- |
| 100.0% |     348 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invoke` (`java.lang.reflect.Method`)

|      % | Samples | Caller                       | Location                                                                                |
| -----: | ------: | ---------------------------- | --------------------------------------------------------------------------------------- |
| 100.0% |     348 | `run`                        | `org.jetbrains.kotlin.preloading.Preloader`                                             |
|   0.3% |       1 | `getEnumConstantsShared`     | `java.lang.Class`                                                                       |
|   0.3% |       1 | `processAnnotationArguments` | `kotlin.reflect.jvm.internal.impl.descriptors.runtime.components.ReflectClassStructure` |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller   | Location                   |
| -----: | ------: | -------- | -------------------------- |
| 100.0% |     348 | `invoke` | `java.lang.reflect.Method` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Caller       | Location                                          |
| -----: | ------: | ------------ | ------------------------------------------------- |
| 100.0% |     348 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|   2.3% |       8 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`         |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller   | Location                                          |
| -----: | ------: | -------- | ------------------------------------------------- |
| 100.0% |     348 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x0000000301008400`)

|      % | Samples | Caller   | Location                                            |
| -----: | ------: | -------- | --------------------------------------------------- |
| 100.0% |     348 | `invoke` | `java.lang.invoke.LambdaForm$MH.0x0000000301009800` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     348 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x0000000301008400` |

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
| 100.0% |     330 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Caller           | Location                                             |
| -----: | ------: | ---------------- | ---------------------------------------------------- |
| 100.0% |     329 | `invokeToplevel` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Caller     | Location                                                          |
| -----: | ------: | ---------- | ----------------------------------------------------------------- |
| 100.0% |     329 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
|   5.2% |      17 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
|   1.8% |       6 | `runPhase` | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |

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
| 100.0% |     268 | `Compile::Compile` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     228 | `Compiler::compile_method` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |     228 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     227 | `Compilation::Compilation` | `<unknown>` |

##### `executePhase` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`)

|      % | Samples | Caller         | Location                                                         |
| -----: | ------: | -------------- | ---------------------------------------------------------------- |
| 100.0% |     220 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
| 100.0% |     220 | `phaseBody`    | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |

##### `Compilation::compile_java_method` (`<unknown>`)

|      % | Samples | Caller                        | Location    |
| -----: | ------: | ----------------------------- | ----------- |
| 100.0% |     211 | `Compilation::compile_method` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     205 | `Compile::Compile` | `<unknown>` |

##### `resolveAndCheckFir` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`)

|      % | Samples | Caller         | Location                                                         |
| -----: | ------: | -------------- | ---------------------------------------------------------------- |
| 100.0% |     157 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |     155 | `Compile::Code_Gen` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Caller                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 51.2% |      62 | `Compile::optimize_loops` | `<unknown>` |
| 48.8% |      59 | `Compile::Optimize`       | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     106 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |     106 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      95 | `Compilation::compile_java_method` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      84 | `Compilation::emit_lir` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |      73 | `Compilation::compile_java_method` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      65 | `ParseGenerator::generate` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      65 | `Parse::Parse` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|      % | Samples | Caller                 | Location    |
| -----: | ------: | ---------------------- | ----------- |
| 100.0% |      65 | `Parse::do_all_blocks` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|     % | Samples | Caller                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 95.4% |      62 | `Compile::Compile`                     | `<unknown>` |
| 52.3% |      34 | `PredictedCallGenerator::generate`     | `<unknown>` |
| 47.7% |      31 | `Parse::do_call`                       | `<unknown>` |
|  1.5% |       1 | `CallGenerator::do_late_inline_helper` | `<unknown>` |

##### `read` (`java.io.FilterInputStream`)

|      % | Samples | Caller                   | Location                                               |
| -----: | ------: | ------------------------ | ------------------------------------------------------ |
| 100.0% |      65 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `read` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Caller     | Location                       |
| ----: | ------: | ---------- | ------------------------------ |
| 98.5% |      64 | `read`     | `java.util.zip.ZipInputStream` |
|  1.5% |       1 | `getBytes` | `jdk.internal.loader.Resource` |

##### `read` (`java.util.zip.ZipInputStream`)

|      % | Samples | Caller | Location                    |
| -----: | ------: | ------ | --------------------------- |
| 100.0% |      65 | `read` | `java.io.FilterInputStream` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|      % | Samples | Caller              | Location                 |
| -----: | ------: | ------------------- | ------------------------ |
| 100.0% |      64 | `inflateBytesBytes` | `java.util.zip.Inflater` |

##### `inflate` (`java.util.zip.Inflater`)

|      % | Samples | Caller | Location                            |
| -----: | ------: | ------ | ----------------------------------- |
| 100.0% |      64 | `read` | `java.util.zip.InflaterInputStream` |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

|      % | Samples | Caller    | Location                 |
| -----: | ------: | --------- | ------------------------ |
| 100.0% |      64 | `inflate` | `java.util.zip.Inflater` |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      62 | `Compile::Optimize` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|     % | Samples | Caller                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 56.7% |      34 | `Compile::Optimize`                        | `<unknown>` |
| 25.0% |      15 | `PhaseIdealLoop::optimize`                 | `<unknown>` |
|  6.7% |       4 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |
|  6.7% |       4 | `PhaseMacroExpand::expand_macro_nodes`     | `<unknown>` |
|  3.3% |       2 | `Compile::inline_incrementally_cleanup`    | `<unknown>` |

##### `loadClass` (`java.lang.ClassLoader`)

|     % | Samples | Caller                       | Location                                                                                   |
| ----: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------ |
| 96.5% |      55 | `loadClass`                  | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                                   |
|  1.8% |       1 | `configureScriptDefinitions` | `org.jetbrains.kotlin.scripting.compiler.plugin.ScriptingCompilerConfigurationExtensionKt` |
|  1.8% |       1 | `getDeclaredConstructors0`   | `java.lang.Class`                                                                          |
|  1.8% |       1 | `loadClass`                  | `java.lang.ClassLoader`                                                                    |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      56 | `IRScope::IRScope` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      56 | `PhaseIterGVN::optimize` | `<unknown>` |

##### `IR::IR` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      56 | `Compilation::build_hir` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

|      % | Samples | Caller   | Location    |
| -----: | ------: | -------- | ----------- |
| 100.0% |      56 | `IR::IR` | `<unknown>` |

##### `Parse::do_call` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      55 | `Parse::do_one_block` | `<unknown>` |

##### `defineClass` (`java.lang.ClassLoader`)

|     % | Samples | Caller        | Location                                                 |
| ----: | ------: | ------------- | -------------------------------------------------------- |
| 98.1% |      52 | `defineClass` | `java.lang.ClassLoader`                                  |
| 98.1% |      52 | `findClass`   | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  1.9% |       1 | `defineClass` | `java.security.SecureClassLoader`                        |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|      % | Samples | Caller         | Location                |
| -----: | ------: | -------------- | ----------------------- |
| 100.0% |      50 | `defineClass1` | `java.lang.ClassLoader` |

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      50 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `defineClass1` (`java.lang.ClassLoader`)

|      % | Samples | Caller        | Location                |
| -----: | ------: | ------------- | ----------------------- |
| 100.0% |      50 | `defineClass` | `java.lang.ClassLoader` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|      % | Samples | Caller                                    | Location    |
| -----: | ------: | ----------------------------------------- | ----------- |
| 100.0% |      49 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      49 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      48 | `jvm_define_class_common` | `<unknown>` |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Caller                  | Location                                                              |
| ----: | ------: | ----------------------- | --------------------------------------------------------------------- |
| 87.0% |      40 | `resumeTask`            | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`    |
| 50.0% |      23 | `processCandidate`      | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |
|  2.2% |       1 | `resumeCancellableWith` | `kotlinx.coroutines.internal.DispatchedContinuationKt`                |
|  2.2% |       1 | `run`                   | `kotlinx.coroutines.DispatchedTask`                                   |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|     % | Samples | Caller                                               | Location    |
| ----: | ------: | ---------------------------------------------------- | ----------- |
| 95.6% |      43 | `SystemDictionary::resolve_class_from_stream`        | `<unknown>` |
|  4.4% |       2 | `SystemDictionary::resolve_hidden_class_from_stream` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      16 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Caller                                                                             | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 75.0% |      12 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`  | `<unknown>` |
| 25.0% |       4 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      16 | `WorkerThread::run` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |      16 | `G1RebuildRSAndScrubTask::work` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|    % | Samples | Caller                              | Location                                                           |
| ---: | ------: | ----------------------------------- | ------------------------------------------------------------------ |
| 7.1% |       1 | `computeExpandedTypeForInlineClass` | `org.jetbrains.kotlin.types.ExpandedTypeUtilsKt`                   |
| 7.1% |       1 | `enqueueResolverTask`               | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |
| 7.1% |       1 | `filter`                            | `kotlin.sequences.SequencesKt___SequencesKt`                       |
| 7.1% |       1 | `functionTypeKind`                  | `org.jetbrains.kotlin.fir.types.FunctionalTypeUtilsKt`             |
| 7.1% |       1 | `getClassId`                        | `org.jetbrains.kotlin.fir.types.ConeTypeUtilsKt`                   |

##### `getValue` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Caller                   | Location                                                                        |
| ----: | ------: | ------------------------ | ------------------------------------------------------------------------------- |
| 50.0% |       7 | `getJavaField`           | `kotlin.reflect.jvm.internal.DescriptorKProperty`                               |
| 21.4% |       3 | `getAnnotationInfo`      | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer` |
| 14.3% |       2 | `getImplicitScope`       | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue`                  |
|  7.1% |       1 | `getCallableNamesCached` | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope`            |
|  7.1% |       1 | `getCallablesIndex`      | `org.jetbrains.kotlin.fir.scopes.impl.FirClassDeclaredMemberScopeImpl`          |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      14 | `WorkerThread::run` | `<unknown>` |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Caller                         | Location                                                           |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------ |
| 15.4% |       2 | `getInstance`                  | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$Companion`          |
| 15.4% |       2 | `getMyChildren`                | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile`          |
| 15.4% |       2 | `getSuperTypeRefs`             | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass`          |
|  7.7% |       1 | `getAnnotations`               | `org.jetbrains.kotlin.ir.descriptors.IrBasedDeclarationDescriptor` |
|  7.7% |       1 | `getDefaultPerformanceManager` | `org.jetbrains.kotlin.cli.common.CLICompiler`                      |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      12 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|      % | Samples | Caller                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1RemSet::scan_heap_roots` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      11 | `G1EvacuateRegionsTask::scan_roots` | `<unknown>` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      11 | `G1RemSet::scan_heap_roots` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_heap_roots` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      11 | `G1ScanHRForRegionClosure::do_heap_region` | `<unknown>` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      11 | `G1ScanHRForRegionClosure::scan_heap_roots` | `<unknown>` |

##### `linkCallSite` (`java.lang.invoke.MethodHandleNatives`)

|     % | Samples | Caller                              | Location                                                               |
| ----: | ------: | ----------------------------------- | ---------------------------------------------------------------------- |
| 10.0% |       1 | `<clinit>`                          | `org.jetbrains.kotlin.fir.analysis.diagnostics.FirDiagnosticRenderers` |
| 10.0% |       1 | `<init>`                            | `org.jetbrains.kotlin.fir.analysis.checkers.type.TypeCheckers`         |
| 10.0% |       1 | `Single`                            | `java.util.regex.Pattern`                                              |
| 10.0% |       1 | `collectTopLevel`                   | `org.jetbrains.kotlin.fir.analysis.checkers.FirConflictsHelpersKt`     |
| 10.0% |       1 | `computeSupertypePolicyAndPutInMap` | `org.jetbrains.kotlin.fir.types.FirCorrespondingSupertypesCache`       |

##### `linkCallSiteImpl` (`java.lang.invoke.MethodHandleNatives`)

|      % | Samples | Caller         | Location                               |
| -----: | ------: | -------------- | -------------------------------------- |
| 100.0% |      10 | `linkCallSite` | `java.lang.invoke.MethodHandleNatives` |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Caller              | Location    |
| -----: | ------: | ------------------- | ----------- |
| 100.0% |      10 | `WorkerThread::run` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |      10 | `G1CMConcurrentMarkingTask::work` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`<unknown>`)

|      % | Samples | Caller                                                                                                                                                          | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      10 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|     % | Samples | Caller                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 55.6% |       5 | `G1CMBitMap::iterate`         | `<unknown>` |
| 44.4% |       4 | `G1CMTask::drain_local_queue` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |       9 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `G1CMBitMap::iterate` (`<unknown>`)

|      % | Samples | Caller                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |       8 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CardSet::add_card` (`<unknown>`)

|     % | Samples | Caller                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 71.4% |       5 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| 14.3% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                               | `<unknown>` |
| 14.3% |       1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|      % | Samples | Caller                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |       7 | `G1ScanHRForRegionClosure::scan_memregion` | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller            | Location                                                                                                                  |
| ----: | ------: | ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 16.7% |       1 | `<init>`          | `org.jetbrains.kotlin.resolve.calls.inference.components.TrivialConstraintTypeInferenceOracle$$Lambda.0x00000003016be1f8` |
| 16.7% |       1 | `arguments`       | `java.lang.invoke.LambdaForm`                                                                                             |
| 16.7% |       1 | `check`           | `org.jetbrains.kotlin.fir.resolve.calls.stages.MapArguments`                                                              |
| 16.7% |       1 | `computeIrOrigin` | `org.jetbrains.kotlin.fir.backend.utils.OriginUtilsKt`                                                                    |
| 16.7% |       1 | `mapRawSignature` | `org.jetbrains.kotlin.backend.jvm.codegen.JvmMethodSignatureClashDetector`                                                |

##### `G1CMTask::drain_local_queue` (`<unknown>`)

|     % | Samples | Caller                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 50.0% |       2 | `G1CMBitMap::iterate`       | `<unknown>` |
| 50.0% |       2 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|     % | Samples | Caller               | Location                                                                                                                         |
| ----: | ------: | -------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 25.0% |       1 | `functionProto`      | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer`                                                                    |
| 25.0% |       1 | `invoke`             | `org.jetbrains.kotlin.backend.common.linkage.issues.SignatureClashDetector$$Lambda.0x00000003018cb2c0`                           |
| 25.0% |       1 | `isEnabledByDefault` | `org.jetbrains.kotlin.config.LanguageVersionSettingsKt`                                                                          |
| 25.0% |       1 | `revert`             | `org.jetbrains.kotlin.codegen.optimization.nullCheck.RedundantNullCheckMethodTransformer$TransformerPass$NullabilityAssumptions` |

##### `itable stub` (`<unknown>`)

|     % | Samples | Caller                         | Location                                                                                |
| ----: | ------: | ------------------------------ | --------------------------------------------------------------------------------------- |
| 33.3% |       1 | `checkElement`                 | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
| 33.3% |       1 | `getSubstitutedUnderlyingType` | `org.jetbrains.kotlin.types.ExpandedTypeUtilsKt`                                        |
| 33.3% |       1 | `isIntersection`               | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt`                        |

##### `I2C/C2I adapters(0xa)` (`<unknown>`)

|      % | Samples | Caller   | Location                                       |
| -----: | ------: | -------- | ---------------------------------------------- |
| 100.0% |       1 | `<init>` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `zero_blocks` (`<unknown>`)

|      % | Samples | Caller   | Location                                 |
| -----: | ------: | -------- | ---------------------------------------- |
| 100.0% |       1 | `<init>` | `kotlin.collections.builders.MapBuilder` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|     % | Samples | Callee                | Location    |
| ----: | ------: | --------------------- | ----------- |
| 99.9% |     854 | `thread_native_entry` | `<unknown>` |
|  0.1% |       1 | `ThreadJavaMain`      | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     855 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 94.6% |     808 | `JavaThread::thread_main_inner` | `<unknown>` |
|  4.9% |      42 | `WorkerThread::run`             | `<unknown>` |
|  0.2% |       2 | `VMThread::run`                 | `<unknown>` |
|  0.2% |       2 | `WatcherThread::run`            | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |     854 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 98.1% |     793 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
|  1.7% |      14 | `CompileQueue::get`                        | `<unknown>` |
|  0.1% |       1 | `CompileTaskWrapper::~CompileTaskWrapper`  | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|      % | Samples | Callee                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |     808 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 70.0% |     555 | `C2Compiler::compile_method`    | `<unknown>` |
| 28.8% |     228 | `Compiler::compile_method`      | `<unknown>` |
|  0.4% |       3 | `ciEnv::get_method_from_handle` | `<unknown>` |
|  0.3% |       2 | `ciEnv::ciEnv`                  | `<unknown>` |
|  0.3% |       2 | `ciEnv::~ciEnv`                 | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|     % | Samples | Callee             | Location    |
| ----: | ------: | ------------------ | ----------- |
| 99.8% |     554 | `Compile::Compile` | `<unknown>` |
|  0.2% |       1 | `Chunk::next_chop` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 48.4% |     268 | `Compile::Code_Gen`                      | `<unknown>` |
| 37.0% |     205 | `Compile::Optimize`                      | `<unknown>` |
| 11.2% |      62 | `ParseGenerator::generate`               | `<unknown>` |
|  1.6% |       9 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
|  0.7% |       4 | `CallGenerator::for_inline`              | `<unknown>` |

##### `main` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Callee | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |     422 | `run`  | `org.jetbrains.kotlin.preloading.Preloader` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

|     % | Samples | Callee           | Location                                               |
| ----: | ------: | ---------------- | ------------------------------------------------------ |
| 82.5% |     348 | `invoke`         | `java.lang.reflect.Method`                             |
| 17.5% |      74 | `preloadClasses` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x0000000301009800`)

|      % | Samples | Callee         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     348 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x0000000301008400` |

##### `invoke` (`java.lang.reflect.Method`)

|      % | Samples | Callee                  | Location                                          |
| -----: | ------: | ----------------------- | ------------------------------------------------- |
| 100.0% |     348 | `invoke`                | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|   0.6% |       2 | `acquireMethodAccessor` | `java.lang.reflect.Method`                        |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee       | Location                                          |
| -----: | ------: | ------------ | ------------------------------------------------- |
| 100.0% |     348 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Callee         | Location                                             |
| -----: | ------: | -------------- | ---------------------------------------------------- |
| 100.0% |     348 | `invoke`       | `java.lang.invoke.LambdaForm$MH.0x0000000301009800`  |
|   1.7% |       6 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH.0x0000000301234000` |
|   0.6% |       2 | `invokeStatic` | `java.lang.invoke.DirectMethodHandle$Holder`         |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee           | Location                           |
| -----: | ------: | ---------------- | ---------------------------------- |
| 100.0% |     348 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH.0x0000000301008400`)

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

|      % | Samples | Callee                                   | Location                                                                |
| -----: | ------: | ---------------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |     346 | `exec`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|  96.2% |     333 | `execImpl`                               | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|   2.0% |       7 | `<clinit>`                               | `org.jetbrains.kotlin.cli.common.ArgumentsKt`                           |
|   1.2% |       4 | `parseCommandLineArguments$default`      | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |
|   0.3% |       1 | `InterpreterRuntime::resolve_from_cache` | `<unknown>`                                                             |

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

|     % | Samples | Callee                     | Location                                                      |
| ----: | ------: | -------------------------- | ------------------------------------------------------------- |
| 99.4% |     330 | `runPhasedPipeline`        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`       |
|  0.3% |       1 | `<init>`                   | `org.jetbrains.kotlin.cli.pipeline.ArgumentsPipelineArtifact` |
|  0.3% |       1 | `disposeRootInWriteAction` | `org.jetbrains.kotlin.cli.common.UtilsKt`                     |

##### `executeAndReturnPipeLineArtifact$default` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                             | Location                                                |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 100.0% |     332 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `runPhasedPipeline` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|     % | Samples | Callee                     | Location                                                                    |
| ----: | ------: | -------------------------- | --------------------------------------------------------------------------- |
| 99.7% |     329 | `invokeToplevel`           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`                        |
|  0.3% |       1 | `reportToMessageCollector` | `org.jetbrains.kotlin.cli.common.fir.FirDiagnosticsCompilerResultsReporter` |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Callee   | Location                                                |
| -----: | ------: | -------- | ------------------------------------------------------- |
| 100.0% |     329 | `invoke` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Callee      | Location                                                         |
| -----: | ------: | ----------- | ---------------------------------------------------------------- |
| 100.0% |     329 | `phaseBody` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
|   4.9% |      16 | `phaseBody` | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|   1.8% |       6 | `phaseBody` | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |
|   0.3% |       1 | `isEnabled` | `org.jetbrains.kotlin.config.phaser.PhaseConfig`                 |

##### `invokeToplevel` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Callee   | Location                                                    |
| -----: | ------: | -------- | ----------------------------------------------------------- |
| 100.0% |     329 | `invoke` | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |

##### `phaseBody` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|      % | Samples | Callee         | Location                                                              |
| -----: | ------: | -------------- | --------------------------------------------------------------------- |
| 100.0% |     329 | `phaseBody`    | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                     |
|  66.9% |     220 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`      |
|  22.8% |      75 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase`       |
|   8.8% |      29 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFir2IrPipelinePhase`        |
|   1.2% |       4 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmConfigurationPipelinePhase` |

##### `Compile::Code_Gen` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 57.8% |     155 | `PhaseChaitin::Register_Allocate`    | `<unknown>` |
| 14.2% |      38 | `Matcher::match`                     | `<unknown>` |
| 13.1% |      35 | `PhaseOutput::Output`                | `<unknown>` |
| 12.7% |      34 | `PhaseCFG::do_global_code_motion`    | `<unknown>` |
|  1.1% |       3 | `PhaseBlockLayout::PhaseBlockLayout` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 99.6% |     227 | `Compilation::compile_method` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |     228 | `Compilation::Compilation` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|     % | Samples | Callee                             | Location    |
| ----: | ------: | ---------------------------------- | ----------- |
| 93.0% |     211 | `Compilation::compile_java_method` | `<unknown>` |
|  7.0% |      16 | `ciEnv::register_method`           | `<unknown>` |

##### `executePhase` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`)

|      % | Samples | Callee                        | Location                                                         |
| -----: | ------: | ----------------------------- | ---------------------------------------------------------------- |
| 100.0% |     220 | `executePhase`                | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|  71.4% |     157 | `resolveAndCheckFir`          | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |
|   9.5% |      21 | `createEnvironmentAndSources` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|   8.2% |      18 | `prepareJvmSessions`          | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|   7.3% |      16 | `buildFirViaLightTree`        | `org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`                   |

##### `Compilation::compile_java_method` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 45.0% |      95 | `Compilation::emit_lir`        | `<unknown>` |
| 34.6% |      73 | `Compilation::build_hir`       | `<unknown>` |
| 19.9% |      42 | `Compilation::emit_code_body`  | `<unknown>` |
|  0.5% |       1 | `ciMethod::ensure_method_data` | `<unknown>` |

##### `Compile::Optimize` (`<unknown>`)

|     % | Samples | Callee                     | Location    |
| ----: | ------: | -------------------------- | ----------- |
| 30.2% |      62 | `Compile::optimize_loops`  | `<unknown>` |
| 28.8% |      59 | `PhaseIdealLoop::optimize` | `<unknown>` |
| 16.6% |      34 | `PhaseIterGVN::optimize`   | `<unknown>` |
|  6.8% |      14 | `PhaseCCP::PhaseCCP`       | `<unknown>` |
|  3.9% |       8 | `PhaseCCP::do_transform`   | `<unknown>` |

##### `resolveAndCheckFir` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`)

|     % | Samples | Callee          | Location                                      |
| ----: | ------: | --------------- | --------------------------------------------- |
| 75.2% |     118 | `runResolution` | `org.jetbrains.kotlin.fir.pipeline.AnalyseKt` |
| 24.8% |      39 | `runCheckers`   | `org.jetbrains.kotlin.fir.pipeline.AnalyseKt` |

##### `PhaseChaitin::Register_Allocate` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 19.4% |      30 | `PhaseChaitin::build_ifg_physical`         | `<unknown>` |
| 14.2% |      22 | `PhaseChaitin::Split`                      | `<unknown>` |
| 13.5% |      21 | `PhaseLive::compute`                       | `<unknown>` |
| 11.6% |      18 | `PhaseChaitin::gather_lrg_masks`           | `<unknown>` |
|  9.0% |      14 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 87.6% |     106 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| 12.4% |      15 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|      % | Samples | Callee                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |     106 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|     % | Samples | Callee                                 | Location    |
| ----: | ------: | -------------------------------------- | ----------- |
| 37.7% |      40 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
| 17.9% |      19 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| 11.3% |      12 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
|  8.5% |       9 | `PhaseIdealLoop::Dominators`           | `<unknown>` |
|  4.7% |       5 | `PhaseIdealLoop::build_loop_tree`      | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 88.4% |      84 | `LinearScan::do_linear_scan` | `<unknown>` |
| 11.6% |      11 | `BlockList::iterate_forward` | `<unknown>` |

##### `LinearScan::do_linear_scan` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 41.7% |      35 | `LinearScan::allocate_registers`      | `<unknown>` |
| 19.0% |      16 | `LinearScan::assign_reg_num`          | `<unknown>` |
| 17.9% |      15 | `LinearScan::build_intervals`         | `<unknown>` |
|  7.1% |       6 | `LinearScan::compute_local_live_sets` | `<unknown>` |
|  2.4% |       2 | `LinearScan::eliminate_spill_moves`   | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

|     % | Samples | Callee                                       | Location    |
| ----: | ------: | -------------------------------------------- | ----------- |
| 76.7% |      56 | `IR::IR`                                     | `<unknown>` |
|  6.8% |       5 | `IR::compute_use_counts`                     | `<unknown>` |
|  5.5% |       4 | `IR::compute_code`                           | `<unknown>` |
|  5.5% |       4 | `IR::eliminate_null_checks`                  | `<unknown>` |
|  4.1% |       3 | `GlobalValueNumbering::GlobalValueNumbering` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

|      % | Samples | Callee                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      65 | `Parse::do_all_blocks`    | `<unknown>` |
|   1.5% |       1 | `GraphKit::set_map_clone` | `<unknown>` |
|   1.5% |       1 | `Parse::build_exits`      | `<unknown>` |
|   1.5% |       1 | `Parse::do_exits`         | `<unknown>` |
|   1.5% |       1 | `ciMethod::method_data`   | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|      % | Samples | Callee                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      65 | `Parse::do_one_block` | `<unknown>` |
|   1.5% |       1 | `Parse::merge_common` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 84.6% |      55 | `Parse::do_call`         | `<unknown>` |
| 15.4% |      10 | `Parse::do_field_access` | `<unknown>` |
|  6.2% |       4 | `Parse::do_one_bytecode` | `<unknown>` |
|  4.6% |       3 | `Parse::do_if`           | `<unknown>` |
|  3.1% |       2 | `Parse::array_load`      | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|      % | Samples | Callee         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |      65 | `Parse::Parse` | `<unknown>` |

##### `read` (`java.io.FilterInputStream`)

|      % | Samples | Callee | Location                       |
| -----: | ------: | ------ | ------------------------------ |
| 100.0% |      65 | `read` | `java.util.zip.ZipInputStream` |

##### `read` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Callee    | Location                                           |
| ----: | ------: | --------- | -------------------------------------------------- |
| 98.5% |      64 | `inflate` | `java.util.zip.Inflater`                           |
|  1.5% |       1 | `fill`    | `java.util.zip.ZipFile$ZipFileInflaterInputStream` |

##### `read` (`java.util.zip.ZipInputStream`)

|     % | Samples | Callee   | Location                            |
| ----: | ------: | -------- | ----------------------------------- |
| 98.5% |      64 | `read`   | `java.util.zip.InflaterInputStream` |
|  1.5% |       1 | `update` | `java.util.zip.CRC32`               |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 78.1% |      50 | `inflate_fast`                  | `<unknown>` |
| 20.3% |      13 | `inflate`                       | `<unknown>` |
|  1.6% |       1 | `jni_GetPrimitiveArrayCritical` | `<unknown>` |

##### `inflate` (`java.util.zip.Inflater`)

|      % | Samples | Callee              | Location                 |
| -----: | ------: | ------------------- | ------------------------ |
| 100.0% |      64 | `inflateBytesBytes` | `java.util.zip.Inflater` |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

|      % | Samples | Callee                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      64 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|      % | Samples | Callee                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      62 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 93.3% |      56 | `PhaseIterGVN::transform_old`             | `<unknown>` |
|  1.7% |       1 | `LoadNode::Value`                         | `<unknown>` |
|  1.7% |       1 | `PhaseIterGVN::remove_globally_dead_node` | `<unknown>` |

##### `loadClass` (`java.lang.ClassLoader`)

|     % | Samples | Callee                     | Location                                                 |
| ----: | ------: | -------------------------- | -------------------------------------------------------- |
| 94.7% |      54 | `findClass`                | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  1.8% |       1 | `findBootstrapClassOrNull` | `java.lang.ClassLoader`                                  |
|  1.8% |       1 | `findClass`                | `java.net.URLClassLoader`                                |
|  1.8% |       1 | `loadClass`                | `java.lang.ClassLoader`                                  |
|  1.8% |       1 | `loadClass`                | `jdk.internal.jrtfs.JrtFileSystemProvider$JrtFsLoader`   |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 92.9% |      52 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
|  5.4% |       3 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |
|  1.8% |       1 | `BlockBegin::iterate_preorder`       | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|     % | Samples | Callee                       | Location    |
| ----: | ------: | ---------------------------- | ----------- |
| 10.7% |       6 | `RegionNode::Ideal`          | `<unknown>` |
|  8.9% |       5 | `IfNode::Ideal`              | `<unknown>` |
|  7.1% |       4 | `MergeMemNode::Ideal`        | `<unknown>` |
|  7.1% |       4 | `NodeHash::hash_find_insert` | `<unknown>` |
|  7.1% |       4 | `PhaseIterGVN::subsume_node` | `<unknown>` |

##### `IR::IR` (`<unknown>`)

|      % | Samples | Callee             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |      56 | `IRScope::IRScope` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

|      % | Samples | Callee                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |      56 | `GraphBuilder::GraphBuilder` | `<unknown>` |

##### `Parse::do_call` (`<unknown>`)

|     % | Samples | Callee                                               | Location    |
| ----: | ------: | ---------------------------------------------------- | ----------- |
| 69.1% |      38 | `PredictedCallGenerator::generate`                   | `<unknown>` |
| 56.4% |      31 | `ParseGenerator::generate`                           | `<unknown>` |
| 20.0% |      11 | `Compile::call_generator`                            | `<unknown>` |
|  3.6% |       2 | `GraphKit::record_profiled_receiver_for_speculation` | `<unknown>` |
|  1.8% |       1 | `Compile::optimize_inlining`                         | `<unknown>` |

##### `defineClass` (`java.lang.ClassLoader`)

|     % | Samples | Callee            | Location                |
| ----: | ------: | ----------------- | ----------------------- |
| 98.1% |      52 | `defineClass`     | `java.lang.ClassLoader` |
| 94.3% |      50 | `defineClass1`    | `java.lang.ClassLoader` |
|  3.8% |       2 | `postDefineClass` | `java.lang.ClassLoader` |
|  1.9% |       1 | `preDefineClass`  | `java.lang.ClassLoader` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 98.0% |      49 | `JVM_DefineClassWithSource` | `<unknown>` |
|  2.0% |       1 | `jni_GetByteArrayRegion`    | `<unknown>` |

##### `defineClass1` (`java.lang.ClassLoader`)

|      % | Samples | Callee                                    | Location                                                 |
| -----: | ------: | ----------------------------------------- | -------------------------------------------------------- |
| 100.0% |      50 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>`                                              |
|  12.0% |       6 | `loadClass`                               | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|      % | Samples | Callee                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      49 | `jvm_define_class_common` | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|     % | Samples | Callee                                        | Location    |
| ----: | ------: | --------------------------------------------- | ----------- |
| 98.0% |      48 | `SystemDictionary::resolve_class_from_stream` | `<unknown>` |
|  2.0% |       1 | `SymbolTable::new_symbol`                     | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 89.6% |      43 | `KlassFactory::create_from_stream`         | `<unknown>` |
|  8.3% |       4 | `SystemDictionary::define_instance_class`  | `<unknown>` |
|  2.1% |       1 | `SystemDictionary::is_system_class_loader` | `<unknown>` |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Callee          | Location                                                                                                               |
| ----: | ------: | --------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 69.6% |      32 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6`                                  |
| 50.0% |      23 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`                               |
|  4.3% |       2 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension$enqueueResolverTasksForInvoke$3`          |
|  4.3% |       2 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask$processCandidatesWithGivenImplicitReceiverAsValue$1` |
|  4.3% |       2 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$2`                               |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 93.3% |      42 | `ClassFileParser::ClassFileParser`       | `<unknown>` |
|  6.7% |       3 | `ClassFileParser::create_instance_klass` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

|     % | Samples | Callee                                                                            | Location    |
| ----: | ------: | --------------------------------------------------------------------------------- | ----------- |
| 75.0% |      12 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `<unknown>` |
| 25.0% |       4 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

|     % | Samples | Callee                                                                                                 | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| 56.3% |       9 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| 25.0% |       4 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
|  6.3% |       1 | `G1CardSet::add_card`                                                                                  | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

|      % | Samples | Callee                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |      16 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|      % | Samples | Callee                                                                             | Location    |
| -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| 100.0% |      16 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Callee                    | Location                         |
| ----: | ------: | ------------------------- | -------------------------------- |
| 42.9% |       6 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `getValue` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Callee   | Location                                                                                                     |
| ----: | ------: | -------- | ------------------------------------------------------------------------------------------------------------ |
| 50.0% |       7 | `invoke` | `kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$0`                                                  |
| 21.4% |       3 | `invoke` | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer$$Lambda.0x00000003015dcda8`   |
| 14.3% |       2 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue$$Lambda.0x000000030165b878`                    |
|  7.1% |       1 | `invoke` | `org.jetbrains.kotlin.fir.java.FirLazyJavaDeclarationList$$Lambda.0x0000000301614718`                        |
|  7.1% |       1 | `invoke` | `org.jetbrains.kotlin.fir.java.deserialization.OptionalAnnotationClassesProvider$$Lambda.0x00000003014777e0` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 85.7% |      12 | `G1EvacuateRegionsTask::scan_roots`            | `<unknown>` |
| 14.3% |       2 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Callee   | Location                                                                             |
| ----: | ------: | -------- | ------------------------------------------------------------------------------------ |
| 15.4% |       2 | `invoke` | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$$Lambda.0x0000000301757b38`           |
| 15.4% |       2 | `invoke` | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile$$Lambda.0x0000000301388ad0` |
| 15.4% |       2 | `invoke` | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass$$Lambda.0x0000000301614fc0` |
|  7.7% |       1 | `invoke` | `org.jetbrains.kotlin.backend.jvm.JvmIrCodegenFactory$$Lambda.0x000000030181e3b8`    |
|  7.7% |       1 | `invoke` | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen$$Lambda.0x000000030188fb18`   |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 91.7% |      11 | `G1RemSet::scan_heap_roots`       | `<unknown>` |
|  8.3% |       1 | `G1RootProcessor::evacuate_roots` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

|      % | Samples | Callee                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |      12 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `G1RemSet::scan_heap_roots` (`<unknown>`)

|      % | Samples | Callee                                     | Location    |
| -----: | ------: | ------------------------------------------ | ----------- |
| 100.0% |      11 | `G1ScanHRForRegionClosure::do_heap_region` | `<unknown>` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      11 | `G1ScanHRForRegionClosure::scan_heap_roots` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_heap_roots` (`<unknown>`)

|      % | Samples | Callee                                                                                                                                                          | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      11 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `<unknown>` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` (`<unknown>`)

|     % | Samples | Callee                                     | Location    |
| ----: | ------: | ------------------------------------------ | ----------- |
| 90.9% |      10 | `G1ScanHRForRegionClosure::scan_memregion` | `<unknown>` |

##### `linkCallSite` (`java.lang.invoke.MethodHandleNatives`)

|      % | Samples | Callee             | Location                               |
| -----: | ------: | ------------------ | -------------------------------------- |
| 100.0% |      10 | `linkCallSiteImpl` | `java.lang.invoke.MethodHandleNatives` |

##### `linkCallSiteImpl` (`java.lang.invoke.MethodHandleNatives`)

|     % | Samples | Callee               | Location                    |
| ----: | ------: | -------------------- | --------------------------- |
| 80.0% |       8 | `makeSite`           | `java.lang.invoke.CallSite` |
| 10.0% |       1 | `linkToTargetMethod` | `java.lang.invoke.Invokers` |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

|      % | Samples | Callee                      | Location    |
| -----: | ------: | --------------------------- | ----------- |
| 100.0% |      10 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

|     % | Samples | Callee                        | Location    |
| ----: | ------: | ----------------------------- | ----------- |
| 80.0% |       8 | `G1CMBitMap::iterate`         | `<unknown>` |
| 20.0% |       2 | `G1CMTask::drain_local_queue` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`<unknown>`)

|     % | Samples | Callee                                                                          | Location    |
| ----: | ------: | ------------------------------------------------------------------------------- | ----------- |
| 70.0% |       7 | `G1ParScanThreadState::trim_queue_to_threshold`                                 | `<unknown>` |
| 30.0% |       3 | `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|     % | Samples | Callee                                                                                         | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------- | ----------- |
| 44.4% |       4 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| 22.2% |       2 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |
| 11.1% |       1 | `os::elapsedTime`                                                                              | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 55.6% |       5 | `G1CardSet::add_card`            | `<unknown>` |
| 11.1% |       1 | `G1CardSetHashTable::get_or_add` | `<unknown>` |

##### `G1CMBitMap::iterate` (`<unknown>`)

|     % | Samples | Callee                                         | Location    |
| ----: | ------: | ---------------------------------------------- | ----------- |
| 62.5% |       5 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |
| 25.0% |       2 | `G1CMTask::drain_local_queue`                  | `<unknown>` |
| 12.5% |       1 | `G1CMTask::drain_global_stack`                 | `<unknown>` |

##### `G1CardSet::add_card` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 42.9% |       3 | `G1CardSet::add_to_howl`         | `<unknown>` |
| 14.3% |       1 | `G1CardSetHashTable::get_or_add` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|     % | Samples | Callee                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 57.1% |       4 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |
| 14.3% |       1 | `G1ParScanThreadState::do_partial_array`          | `<unknown>` |
| 14.3% |       1 | `fwd_copy_again`                                  | `<unknown>` |

##### `G1CMTask::drain_local_queue` (`<unknown>`)

|      % | Samples | Callee                                         | Location    |
| -----: | ------: | ---------------------------------------------- | ----------- |
| 100.0% |       4 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 3.5% |      45 | `inflate_fast` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                                        |
| 1.2% |      15 | `PhaseChaitin::Split` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                |
| 1.1% |      14 | `PhaseChaitin::build_ifg_physical` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                   |
| 0.8% |      10 | `PhaseChaitin::gather_lrg_masks` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                     |
| 0.7% |       9 | `LinearScanWalker::free_collect_inactive_fixed` ← `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start` |
| 0.7% |       9 | `PhaseAggressiveCoalesce::insert_copies` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                             |
| 0.7% |       9 | `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                 |
| 0.7% |       9 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                             |
| 0.6% |       8 | `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                           |
| 0.6% |       8 | `inflate_table` ← `inflate` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                           |
| 0.5% |       7 | `Arena::contains` ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                  |
| 0.5% |       7 | `LinearScan::build_intervals` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                              |
| 0.5% |       6 | `IntervalWalker::walk_to` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                   |
| 0.5% |       6 | `PhaseChaitin::elide_copy` ← `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                              |
| 0.5% |       6 | `PhaseIdealLoop::build_loop_early` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                |
| 0.5% |       6 | `PhaseIdealLoop::is_dominator` ← `PhaseIdealLoop::get_late_ctrl_with_anti_dep` ← `PhaseIdealLoop::build_loop_late_post_work` ← `PhaseIdealLoop::build_loop_late` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`      |
| 0.5% |       6 | `PhaseLive::add_liveout` ← `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                      |
| 0.4% |       5 | `Compile::disconnect_useless_nodes` ← `PhaseRemoveUseless::PhaseRemoveUseless` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                 |
| 0.4% |       5 | `LinearScanWalker::free_collect_inactive_any` ← `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`   |
| 0.4% |       5 | `PhaseCFG::partial_latency_of_defs` ← `PhaseCFG::global_code_motion` ← `PhaseCFG::do_global_code_motion` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                 |
