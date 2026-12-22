# Sampling profile diff

Collected 1,283 → 1,319 samples (+36 samples, +2.8%).

| Category          | Change | Delta |             % |   Samples |
| ----------------- | -----: | ----: | ------------: | --------: |
| Compiler          |  +1.6% |   +10 | 48.2% → 47.7% | 619 → 629 |
| Native            |  +4.1% |   +17 | 32.0% → 32.4% | 410 → 427 |
| Ours              |  -4.9% |    -7 | 11.2% → 10.4% | 144 → 137 |
| Garbage collector | +59.5% |   +22 |   2.9% → 4.5% |   37 → 59 |
| Standard library  | -10.5% |    -6 |   4.4% → 3.9% |   57 → 51 |
| JIT               |  -6.3% |    -1 |   1.2% → 1.1% |   16 → 15 |
| Unknown           |    new |    +1 |   0.0% → 0.1% |     0 → 1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── … 854 → 891 samples (66.6% → 67.6%) Thread::call_run
│   ├── 808 → 809 samples (63.0% → 61.3%) JavaThread::thread_main_inner
│   │   └── 808 → 809 samples (63.0% → 61.3%) CompileBroker::compiler_thread_loop
│   │       ├── 793 → 799 samples (61.8% → 60.6%) CompileBroker::invoke_compiler_on_method
│   │       │   ├── 555 → 561 samples (43.3% → 42.5%) C2Compiler::compile_method
│   │       │   │   └── 554 → 561 samples (43.2% → 42.5%) Compile::Compile
│   │       │   │       └── 554 → 561 samples (43.2% → 42.5%) 11 more callees, led by (20.9% → 21.6%) Compile::Code_Gen
│   │       │   ├── … 227 → 232 samples (17.7% → 17.6%) Compilation::compile_method
│   │       │   │   ├── 211 → 214 samples (16.4% → 16.2%) Compilation::compile_java_method
│   │       │   │   │   ├── 73 → 72 samples (5.7% → 5.5%) Compilation::build_hir
│   │       │   │   │   │   ├── … 52 → 46 samples (4.1% → 3.5%) GraphBuilder::iterate_bytecodes_for_block
│   │       │   │   │   │   │   ├── 30 → 29 samples (2.3% → 2.2%) GraphBuilder::invoke
│   │       │   │   │   │   │   │   ├── 2 → 0 samples (0.2% → 0.0%, self 1.9% → 1.1% globally) tlv_get_addr
│   │       │   │   │   │   │   │   └── 28 → 29 samples (2.2%) 7 more callees, led by (1.2% → 1.1%) GraphBuilder::try_inline
│   │       │   │   │   │   │   └── 20 → 16 samples (1.6% → 1.2%) 15 more callees, led by (0.2% → 0.5%) GraphBuilder::access_field
│   │       │   │   │   │   └── 17 → 20 samples (1.3% → 1.5%) 7 more callees, led by (0.2% → 0.5%) GlobalValueNumbering::GlobalValueNumbering
│   │       │   │   │   └── 138 → 142 samples (10.8%) 3 more callees, led by (7.4% → 7.1%) Compilation::emit_lir
│   │       │   │   └── 16 → 18 samples (1.2% → 1.4%) 2 more callees, led by (1.2%) ciEnv::register_method
│   │       │   └── 3 → 4 samples (0.2% → 0.3%) ciEnv::get_method_from_handle
│   │       └── 15 → 10 samples (1.2% → 0.8%) 2 more callees, led by (1.1% → 0.8%) CompileQueue::get
│   ├── 42 → 71 samples (3.3% → 5.4%) WorkerThread::run
│   │   ├── 14 → 39 samples (1.1% → 3.0%) G1EvacuateRegionsBaseTask::work
│   │   │   ├── … 7 → 14 samples (0.5% → 1.1%) G1ParScanThreadState::trim_queue_to_threshold
│   │   │   │   └── 1 → 6 samples (0.1% → 0.5%) fwd_copy_again
│   │   │   └── 2 → 22 samples (0.2% → 1.7%) 2 more callees, led by (0.2% → 1.2%) G1EvacuateRegionsTask::evacuate_live_objects
│   │   └── 28 → 32 samples (2.2% → 2.4%) 3 more callees, led by (1.2% → 1.5%) G1RebuildRSAndScrubTask::work
│   └── … 0 → 3 samples (0.0% → 0.2%, self 0.4% → 0.8% globally) sys_icache_invalidate
├── 422 → 420 samples (32.9% → 31.8%) main at org.jetbrains.kotlin.preloading.Preloader
│   └── 422 → 420 samples (32.9% → 31.8%) run
│       ├── … 346 → 348 samples (27.0% → 26.4%) invokeExact_MT at java.lang.invoke.Invokers$Holder
│       │   ├── … 337 → 339 samples (26.3% → 25.7%) exec at org.jetbrains.kotlin.cli.common.CLICompiler
│       │   │   ├── … 323 → 322 samples (25.2% → 24.4%) invoke at org.jetbrains.kotlin.config.phaser.NamedCompilerPhase
│       │   │   │   ├── … 16 → 17 samples (1.2% → 1.3%) phaseBody at org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase
│       │   │   │   │   ├── … 0 → 1 sample (0.0% → 0.1%, self 1.3% → 1.9% globally) SymbolTable::do_lookup
│       │   │   │   │   └── 15 → 14 samples (1.2% → 1.1%) 16 more callees, led by (0.2% → 0.1%) lower at org.jetbrains.kotlin.backend.common.ClassLoweringPass
│       │   │   │   └── 307 → 305 samples (23.9% → 23.1%) 3 more callees, led by (23.4% → 22.8%) phaseBody at org.jetbrains.kotlin.cli.pipeline.PipelinePhase
│       │   │   └── 11 → 13 samples (0.9% → 1.0%) 4 more callees, led by (0.5% → 0.6%) <clinit> at org.jetbrains.kotlin.cli.common.ArgumentsKt
│       │   └── … 6 → 5 samples (0.5% → 0.4%) invokeStatic at java.lang.invoke.LambdaForm$DMH
│       └── 74 → 72 samples (5.8% → 5.5%) 2 more callees, led by (5.8% → 5.4%) preloadClasses at org.jetbrains.kotlin.preloading.ClassPreloadingUtils
└── 4 → 3 samples (0.3% → 0.2%) [break_stack_range]
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                                                                                 | Location    |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +47.1% |    +8 | 1.3% → 1.9% | 17 → 25 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| +400.0% |    +8 | 0.2% → 0.8% |  2 → 10 | `fwd_copy_again`                                                                                                                                         | `<unknown>` |
|  +87.5% |    +7 | 0.6% → 1.1% |  8 → 15 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| +175.0% |    +7 | 0.3% → 0.8% |  4 → 11 | `LinearScanWalker::alloc_free_reg`                                                                                                                       | `<unknown>` |
| +350.0% |    +7 | 0.2% → 0.7% |   2 → 9 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>`                             | `<unknown>` |
| +600.0% |    +6 | 0.1% → 0.5% |   1 → 7 | `Type::cmp`                                                                                                                                              | `<unknown>` |
| +250.0% |    +5 | 0.2% → 0.5% |   2 → 7 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                                                        | `<unknown>` |
| +500.0% |    +5 | 0.1% → 0.5% |   1 → 6 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                                                          | `<unknown>` |
| +100.0% |    +5 | 0.4% → 0.8% |  5 → 10 | `Node::dominates`                                                                                                                                        | `<unknown>` |
| +100.0% |    +5 | 0.4% → 0.8% |  5 → 10 | `sys_icache_invalidate`                                                                                                                                  | `<unknown>` |
| +100.0% |    +4 | 0.3% → 0.6% |   4 → 8 | `Compile::identify_useful_nodes`                                                                                                                         | `<unknown>` |
|  +44.4% |    +4 | 0.7% → 1.0% |  9 → 13 | `IntervalWalker::walk_to`                                                                                                                                | `<unknown>` |
|  +57.1% |    +4 | 0.5% → 0.8% |  7 → 11 | `PhaseIdealLoop::Dominators`                                                                                                                             | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal`                                                                                                     | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `semaphore_wait_trap`                                                                                                                                    | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.5% |   3 → 7 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                                                   | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `AddPNode::Opcode`                                                                                                                                       | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `ClassFileParser::verify_legal_class_name`                                                                                                               | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `CmpPNode::Opcode`                                                                                                                                       | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `G1CodeRootSet::add`                                                                                                                                     | `<unknown>` |

##### Compiler

|  Change | Delta |           % | Samples | Function                                             | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------- | ----------- |
| +175.0% |    +7 | 0.3% → 0.8% |  4 → 11 | `LinearScanWalker::alloc_free_reg`                   | `<unknown>` |
| +600.0% |    +6 | 0.1% → 0.5% |   1 → 7 | `Type::cmp`                                          | `<unknown>` |
| +100.0% |    +5 | 0.4% → 0.8% |  5 → 10 | `Node::dominates`                                    | `<unknown>` |
| +100.0% |    +4 | 0.3% → 0.6% |   4 → 8 | `Compile::identify_useful_nodes`                     | `<unknown>` |
|  +44.4% |    +4 | 0.7% → 1.0% |  9 → 13 | `IntervalWalker::walk_to`                            | `<unknown>` |
|  +57.1% |    +4 | 0.5% → 0.8% |  7 → 11 | `PhaseIdealLoop::Dominators`                         | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `AddPNode::Opcode`                                   | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `CmpPNode::Opcode`                                   | `<unknown>` |
|  +21.4% |    +3 | 1.1% → 1.3% | 14 → 17 | `IndexSetIterator::advance_and_next`                 | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `LinearScan::compute_debug_info_for_scope`           | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `Matcher::find_shared_visit`                         | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `Node::add_req`                                      | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `NodeHash::hash_delete`                              | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `OopMapValue::write_on`                              | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseCFG::schedule_late`                            | `<unknown>` |
|  +20.0% |    +3 | 1.2% → 1.4% | 15 → 18 | `PhaseChaitin::Split`                                | `<unknown>` |
| +150.0% |    +3 | 0.2% → 0.4% |   2 → 5 | `PhaseIFG::SquareUp`                                 | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseIFG::remove_node`                              | `<unknown>` |
|  +37.5% |    +3 | 0.6% → 0.8% |  8 → 11 | `PhaseIdealLoop::build_loop_late`                    | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                                                                                 | Location    |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +47.1% |    +8 | 1.3% → 1.9% | 17 → 25 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| +400.0% |    +8 | 0.2% → 0.8% |  2 → 10 | `fwd_copy_again`                                                                                                                                         | `<unknown>` |
|  +87.5% |    +7 | 0.6% → 1.1% |  8 → 15 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| +100.0% |    +5 | 0.4% → 0.8% |  5 → 10 | `sys_icache_invalidate`                                                                                                                                  | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `semaphore_wait_trap`                                                                                                                                    | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `ClassFileParser::verify_legal_class_name`                                                                                                               | `<unknown>` |
| +150.0% |    +3 | 0.2% → 0.4% |   2 → 5 | `SymbolTable::lookup_shared`                                                                                                                             | `<unknown>` |
| +150.0% |    +3 | 0.2% → 0.4% |   2 → 5 | `__psynch_cvbroad`                                                                                                                                       | `<unknown>` |
|  +60.0% |    +3 | 0.4% → 0.6% |   5 → 8 | `inflate`                                                                                                                                                | `<unknown>` |
| +100.0% |    +3 | 0.2% → 0.5% |   3 → 6 | `vmSymbols::find_sid`                                                                                                                                    | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `ClassFileParser::copy_localvariable_table`                                                                                                              | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `ClassVerifier::verify_cp_type`                                                                                                                          | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `CodeCache::find_blob`                                                                                                                                   | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `Dict::Insert`                                                                                                                                           | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `Dict::doubhash`                                                                                                                                         | `<unknown>` |
|  +66.7% |    +2 | 0.2% → 0.4% |   3 → 5 | `Dictionary::find`                                                                                                                                       | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2`                                                | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `GrowableArrayWithAllocator<int, GrowableArray<int>>::expand_to`                                                                                         | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `ResourceBitMap::ResourceBitMap`                                                                                                                         | `<unknown>` |
| +100.0% |    +2 | 0.2% → 0.3% |   2 → 4 | `UTF8::is_legal_utf8`                                                                                                                                    | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function                                            | Location                                                                                                                  |
| -----: | ----: | ----------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `isArrayType`                                       | `org.jetbrains.kotlin.fir.types.ConeBuiltinTypeUtilsKt`                                                                   |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                                                        |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `resolvePlainArgumentType`                          | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`                                                 |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.codegen.inline.MethodInliner`                                                                       |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.analysis.checkers.FirModifier$FirLightModifier`                                                 |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.analysis.checkers.FirTypeRefSource`                                                             |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator$applyArgumentsWithReorderingIfNeeded$ArgumentInfo` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`                                                         |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder$$Lambda.0x000000d801551b98`               |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.resolve.dfa.MutableFlow`                                                                        |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer`                                                             |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImpl`                                                                     |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation`                                                                       |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.types.AbstractTypeApproximator$Cache`                                                               |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.utils.SmartSet`                                                                                     |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `accept`                                            | `org.jetbrains.kotlin.ir.expressions.IrGetValue`                                                                          |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `acceptChildren`                                    | `org.jetbrains.kotlin.ir.declarations.IrFunction`                                                                         |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `access$addEqualityConstraintAndIncorporateIt`      | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`                                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `add`                                               | `org.jetbrains.kotlin.utils.SmartList`                                                                                    |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `addConstantUtf8`                                   | `org.jetbrains.org.objectweb.asm.SymbolTable`                                                                             |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                     | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +350.0% |    +7 | 0.2% → 0.7% |   2 → 9 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
| +250.0% |    +5 | 0.2% → 0.5% |   2 → 7 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
| +500.0% |    +5 | 0.1% → 0.5% |   1 → 6 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.5% |   3 → 7 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                       | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `G1CodeRootSet::add`                                                                                                         | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `G1CMBitMap::iterate`                                                                                                        | `<unknown>` |
| +100.0% |    +2 | 0.2% → 0.3% |   2 → 4 | `void G1CMTask::process_grey_task_entry<true>`                                                                               | `<unknown>` |
|  +50.0% |    +2 | 0.3% → 0.5% |   4 → 6 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                               | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1AllocRegion::new_alloc_region_and_allocate`                                                                               | `<unknown>` |
|  +33.3% |    +1 | 0.2% → 0.3% |   3 → 4 | `G1CardSet::add_card`                                                                                                        | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSet::add_to_container`                                                                                                | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                                            | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1SATBMarkQueueSet::filter`                                                                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>`                                                          | `<unknown>` |

##### Standard library

|  Change | Delta |           % | Samples | Function                      | Location                                                                              |
| ------: | ----: | ----------: | ------: | ----------------------------- | ------------------------------------------------------------------------------------- |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `putVal`                      | `java.util.HashMap`                                                                   |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                      | `java.lang.AbstractStringBuilder`                                                     |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                      | `java.lang.Object`                                                                    |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                      | `java.util.Arrays$ArrayList`                                                          |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                      | `java.util.LinkedHashMap$LinkedHashIterator`                                          |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                      | `kotlin.collections.builders.MapBuilder`                                              |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                      | `kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$TypeTable`                        |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                      | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMapBuilder` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `addElementType`              | `java.lang.reflect.Proxy$ProxyBuilder`                                                |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `allocateUninitializedArray0` | `jdk.internal.misc.Unsafe`                                                            |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `appendElement`               | `kotlin.text.StringsKt__AppendableKt`                                                 |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `asReversed`                  | `kotlin.collections.CollectionsKt__ReversedViewsKt`                                   |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `checkAndAddEntry`            | `java.util.zip.ZipFile$Source`                                                        |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `checkIndex`                  | `java.lang.String`                                                                    |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `clinit`                      | `java.lang.invoke.InvokerBytecodeGenerator`                                           |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `contains`                    | `java.util.ArrayList`                                                                 |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `containsKey`                 | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap`        |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `emitReferenceCast`           | `java.lang.invoke.InvokerBytecodeGenerator`                                           |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `equals`                      | `java.util.Objects`                                                                   |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `getKeys`                     | `kotlin.collections.builders.MapBuilder`                                              |

##### JIT

|  Change | Delta |           % | Samples | Function           | Location    |
| ------: | ----: | ----------: | ------: | ------------------ | ----------- |
|  +50.0% |    +1 |        0.2% |   2 → 3 | `I2C/C2I adapters` | `<unknown>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `zero_blocks`      | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                         | Location                         |
| ------: | ----: | ----------: | ------: | ------------------------------------------------ | -------------------------------- |
|  -41.7% |   -10 | 1.9% → 1.1% | 24 → 14 | `tlv_get_addr`                                   | `<unknown>`                      |
|  -77.8% |    -7 | 0.7% → 0.2% |   9 → 2 | `_platform_memmove`                              | `<unknown>`                      |
|  -37.5% |    -6 | 1.2% → 0.8% | 16 → 10 | `_platform_memset`                               | `<unknown>`                      |
|  -83.3% |    -5 | 0.5% → 0.1% |   6 → 1 | `Compile::disconnect_useless_nodes`              | `<unknown>`                      |
|  -71.4% |    -5 | 0.5% → 0.2% |   7 → 2 | `PhaseIdealLoop::is_dominator`                   | `<unknown>`                      |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `ClassVerifier::verify_invoke_instructions`      | `<unknown>`                      |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `LIR_Assembler::record_non_safepoint_debug_info` | `<unknown>`                      |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `LinearScan::build_intervals`                    | `<unknown>`                      |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `TypeInstPtr::hash`                              | `<unknown>`                      |
|  -66.7% |    -4 | 0.5% → 0.2% |   6 → 2 | `sanitizeStackTrace`                             | `kotlin.jvm.internal.Intrinsics` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `Arena::Arealloc`                                | `<unknown>`                      |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `FieldInfoReader::read_field_info`               | `<unknown>`                      |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `I2C/C2I adapters(0xbb)`                         | `<unknown>`                      |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `IndexSet::initialize`                           | `<unknown>`                      |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `LIR_Assembler::process_debug_info`              | `<unknown>`                      |
|  -60.0% |    -3 | 0.4% → 0.2% |   5 → 2 | `LinearScanWalker::free_collect_inactive_any`    | `<unknown>`                      |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `LoadBNode::Opcode`                              | `<unknown>`                      |
|  -60.0% |    -3 | 0.4% → 0.2% |   5 → 2 | `OopMapSort::sort`                               | `<unknown>`                      |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseCCP::push_more_uses`                       | `<unknown>`                      |
|  -21.4% |    -3 | 1.1% → 0.8% | 14 → 11 | `PhaseChaitin::build_ifg_physical`               | `<unknown>`                      |

##### Compiler

|  Change | Delta |           % | Samples | Function                                                           | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------ | ----------- |
|  -83.3% |    -5 | 0.5% → 0.1% |   6 → 1 | `Compile::disconnect_useless_nodes`                                | `<unknown>` |
|  -71.4% |    -5 | 0.5% → 0.2% |   7 → 2 | `PhaseIdealLoop::is_dominator`                                     | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `LIR_Assembler::record_non_safepoint_debug_info`                   | `<unknown>` |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `LinearScan::build_intervals`                                      | `<unknown>` |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `TypeInstPtr::hash`                                                | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `IndexSet::initialize`                                             | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `LIR_Assembler::process_debug_info`                                | `<unknown>` |
|  -60.0% |    -3 | 0.4% → 0.2% |   5 → 2 | `LinearScanWalker::free_collect_inactive_any`                      | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `LoadBNode::Opcode`                                                | `<unknown>` |
|  -60.0% |    -3 | 0.4% → 0.2% |   5 → 2 | `OopMapSort::sort`                                                 | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseCCP::push_more_uses`                                         | `<unknown>` |
|  -21.4% |    -3 | 1.1% → 0.8% | 14 → 11 | `PhaseChaitin::build_ifg_physical`                                 | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseIdealLoop::compute_lca_of_uses`                              | `<unknown>` |
|  -50.0% |    -3 | 0.5% → 0.2% |   6 → 3 | `PhaseLive::add_liveout`                                           | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `RegMask::clear_to_sets`                                           | `<unknown>` |
|  -23.1% |    -3 | 1.0% → 0.8% | 13 → 10 | `ciObjectFactory::get_metadata`                                    | `<unknown>` |
|  -50.0% |    -2 | 0.3% → 0.2% |   4 → 2 | `CProjNode::is_CFG`                                                | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `CmpINode::Opcode`                                                 | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Compile::remove_useless_node`                                     | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                      | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------- | ----------- |
|  -41.7% |   -10 | 1.9% → 1.1% | 24 → 14 | `tlv_get_addr`                                | `<unknown>` |
|  -77.8% |    -7 | 0.7% → 0.2% |   9 → 2 | `_platform_memmove`                           | `<unknown>` |
|  -37.5% |    -6 | 1.2% → 0.8% | 16 → 10 | `_platform_memset`                            | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `ClassVerifier::verify_invoke_instructions`   | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `Arena::Arealloc`                             | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `FieldInfoReader::read_field_info`            | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `Symbol::decrement_refcount`                  | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `__gettimeofday`                              | `<unknown>` |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `compare_immediate_pair`                      | `<unknown>` |
|   -6.0% |    -3 | 3.9% → 3.6% | 50 → 47 | `inflate_fast`                                | `<unknown>` |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `posix_madvise`                               | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `ClassFileParser::parse_method`               | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `CodeHeap::find_blob`                         | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Instruction::as_StateSplit`                  | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `MemAllocator::Allocation::notify_allocation` | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `NullCheckEliminator::iterate_one`            | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Parse::do_one_bytecode`                      | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `SignatureStream::find_symbol`                | `<unknown>` |
|  -50.0% |    -2 | 0.3% → 0.2% |   4 → 2 | `SymbolTable::lookup_only`                    | `<unknown>` |
|  -40.0% |    -2 | 0.4% → 0.2% |   5 → 3 | `_qsort`                                      | `<unknown>` |

##### Ours

|  Change | Delta |           % | Samples | Function                | Location                                                                                  |
| ------: | ----: | ----------: | ------: | ----------------------- | ----------------------------------------------------------------------------------------- |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `advance`               | `org.jetbrains.kotlin.lexer._JetLexer`                                                    |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `com.intellij.lang.impl.PsiBuilderImpl$Token`                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackContext`                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.fir.declarations.FirDeclaration`                                    |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.fir.resolve.TypeResolutionConfiguration`                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor$ArgumentContext` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.fir.resolve.dfa.RealVariable`                                       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`                                 |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.load.kotlin.FileBasedKotlinClass$4`                                 |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.metadata.jvm.JvmModuleProtoBuf$PackageParts`                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.protobuf.ByteString$Output`                                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.util.AttributeArrayOwner`                                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.kotlin.util.OneElementArrayMap`                                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                | `org.jetbrains.org.objectweb.asm.tree.FieldInsnNode`                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `InvokeResolvePriority` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`                                 |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept`                | `org.jetbrains.kotlin.fir.declarations.FirNamedFunction`                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept`                | `org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`                                       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept`                | `org.jetbrains.kotlin.ir.expressions.IrTypeOperatorCall`                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept`                | `org.jetbrains.org.objectweb.asm.tree.LabelNode`                                          |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                                                        | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                                                          | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `void G1ScanCardClosure::do_oop_work<narrowOop>`                                                                                                                | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CMTask::drain_global_stack`                                                                                                                                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CollectedHeap::register_nmethod`                                                                                                                             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1ConcurrentMark::mark_in_bitmap`                                                                                                                              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`                                                                                                        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                                                                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                                                         | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                                                         | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1ScanCardClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                                                               | `<unknown>` |

##### Standard library

|  Change | Delta |           % | Samples | Function                               | Location                                                                       |
| ------: | ----: | ----------: | ------: | -------------------------------------- | ------------------------------------------------------------------------------ |
|  -66.7% |    -4 | 0.5% → 0.2% |   6 → 2 | `sanitizeStackTrace`                   | `kotlin.jvm.internal.Intrinsics`                                               |
|  -37.5% |    -3 | 0.6% → 0.4% |   8 → 5 | `checkNotNullParameter`                | `kotlin.jvm.internal.Intrinsics`                                               |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `hasNext`                              | `kotlin.collections.EmptyIterator`                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                               | `java.lang.invoke.MemberName`                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                               | `java.util.ArrayList`                                                          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                               | `java.util.concurrent.locks.ReentrantLock$Sync`                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                               | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `addUninitializedType`                 | `jdk.internal.org.objectweb.asm.SymbolTable`                                   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `basicType`                            | `java.lang.invoke.LambdaForm$BasicType`                                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `checkForComodification$kotlin_stdlib` | `kotlin.collections.builders.MapBuilder$Itr`                                   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `checkIndex`                           | `java.util.Objects`                                                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `checkNotNull`                         | `kotlin.jvm.internal.Intrinsics`                                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `copyOfRangeByte`                      | `java.util.Arrays`                                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `drop`                                 | `kotlin.collections.CollectionsKt___CollectionsKt`                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `equals`                               | `java.lang.String`                                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `erase`                                | `java.lang.invoke.MethodType`                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `get`                                  | `java.lang.ThreadLocal`                                                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `hasNext`                              | `java.util.LinkedHashMap$LinkedHashIterator`                                   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `hashCode`                             | `kotlin.Pair`                                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `invokeBasic`                          | `java.lang.invoke.MethodHandle`                                                |

##### JIT

| Change | Delta |           % | Samples | Function                 | Location    |
| -----: | ----: | ----------: | ------: | ------------------------ | ----------- |
| -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `I2C/C2I adapters(0xbb)` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `SymbolTable::do_lookup` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                         | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| +36.4% |    +4 | 64.7% → 60.0% | 11 → 15 | `SymbolTable::lookup_only`                     | `<unknown>` |
| +66.7% |    +2 | 17.6% → 20.0% |   3 → 5 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |
| +66.7% |    +2 | 17.6% → 20.0% |   3 → 5 | `SymbolTable::new_symbol`                      | `<unknown>` |

##### `fwd_copy_again` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| +700.0% |    +7 | 50.0% → 80.0% |   1 → 8 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `ciMethod::ensure_method_data`                  | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|  +71.4% |    +5 | 87.5% → 80.0% |  7 → 12 | `DebugInformationRecorder::describe_scope`         | `<unknown>` |
| +200.0% |    +2 | 12.5% → 20.0% |   1 → 3 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |

##### `LinearScanWalker::alloc_free_reg` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +175.0% |    +7 | 100.0% |  4 → 11 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                            | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------- | ----------- |
| +300.0% |    +6 | 100.0% → 88.9% |   2 → 8 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |
|     new |    +1 |   0.0% → 11.1% |   0 → 1 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |

##### `Type::cmp` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller         | Location    |
| ------: | ----: | -----: | ------: | -------------- | ----------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `Dict::Insert` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                          | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                       | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------------- | ----------- |
|     new |    +4 |   0.0% → 66.7% |   0 → 4 | `G1ParScanThreadState::steal_and_trim_queue` | `<unknown>` |
| +100.0% |    +1 | 100.0% → 33.3% |   1 → 2 | `G1ScanHRForRegionClosure::scan_memregion`   | `<unknown>` |

##### `Node::dominates` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +100.0% |    +5 | 100.0% |  5 → 10 | `MemNode::all_controls_dominate` | `<unknown>` |

##### `sys_icache_invalidate` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                      | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
|     new |    +3 | 0.0% → 30.0% |   0 → 3 | `ICStub::finalize`                          | `<unknown>` |
|     new |    +2 | 0.0% → 20.0% |   0 → 2 | `InlineCacheBuffer::create_transition_stub` | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `CodeBuffer::copy_code_to`                  | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `CompiledIC::set_to_clean`                  | `<unknown>` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `CompiledIC::set_to_megamorphic`            | `<unknown>` |

##### `Compile::identify_useful_nodes` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| +400.0% |    +4 | 25.0% → 62.5% |   1 → 5 | `Matcher::specialize_generic_vector_operands` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|  +28.6% |    +2 | 77.8% → 69.2% |   7 → 9 | `IntervalWalker::walk_to`        | `<unknown>` |
| +100.0% |    +1 | 11.1% → 15.4% |   1 → 2 | `LinearScan::allocate_registers` | `<unknown>` |
| +100.0% |    +1 | 11.1% → 15.4% |   1 → 2 | `LinearScan::compute_oop_map`    | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `PhaseIdealLoop::compute_lca_of_uses` | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                           | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------- | ----------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `WorkerThreads::run_task`        | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `AddPNode::Opcode` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                      | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `PhaseIdealLoop::split_if_with_blocks`      | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseIdealLoop::remix_address_expressions` | `<unknown>` |

##### `ClassFileParser::verify_legal_class_name` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                 | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `ClassFileParser::parse_constant_pool` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `ClassFileParser::parse_stream`        | `<unknown>` |

##### `CmpPNode::Opcode` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                           | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `IdealLoopTree::iteration_split` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseIterGVN::subsume_node`     | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseIterGVN::transform_old`    | `<unknown>` |

##### `G1CodeRootSet::add` (`<unknown>`)

| Change | Delta |             % | Samples | Caller             | Location    |
| -----: | ----: | ------------: | ------: | ------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `nmethod::oops_do` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|     new |    +2 |  0.0% → 11.8% |   0 → 2 | `PhaseIFG::SquareUp`              | `<unknown>` |
|  -66.7% |    -2 |  21.4% → 5.9% |   3 → 1 | `PhaseLive::add_liveout`          | `<unknown>` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `PhaseChaitin::Select`            | `<unknown>` |
|  +50.0% |    +1 | 14.3% → 17.6% |   2 → 3 | `PhaseChaitin::Simplify`          | `<unknown>` |

##### `LinearScan::compute_debug_info_for_scope` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                     | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `LinearScan::compute_debug_info_for_scope` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `LinearScan::assign_reg_num`               | `<unknown>` |

##### `Matcher::find_shared_visit` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                 | Location    |
| -----: | ----: | -----------: | ------: | ---------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `Matcher::match`       | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `Matcher::find_shared` | `<unknown>` |

##### `Node::add_req` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `GraphKit::make_slow_call_ex`      | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `Matcher::ReduceInst_Interior`     | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `Matcher::ReduceOper`              | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Matcher::match_tree`              | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `PhaseChaitin::get_spillcopy_wide` | `<unknown>` |

##### `NodeHash::hash_delete` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                              | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `PhaseIterGVN::rehash_node_delayed` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseIdealLoop::do_split_if`       | `<unknown>` |

##### `OopMapValue::write_on` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                            | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `OopMap::OopMap`                  | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `CodeEmitInfo::record_debug_info` | `<unknown>` |

##### `PhaseCFG::schedule_late` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +20.0% |    +3 | 100.0% | 15 → 18 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIFG::SquareUp` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIFG::remove_node` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseChaitin::Simplify` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +37.5% |    +3 | 100.0% |  8 → 11 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `SymbolTable::lookup_shared` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                     | Location    |
| -----: | ----: | -------------: | ------: | -------------------------- | ----------- |
|    new |    +2 |   0.0% → 40.0% |   0 → 2 | `SymbolTable::new_symbol`  | `<unknown>` |
| +50.0% |    +1 | 100.0% → 60.0% |   2 → 3 | `SymbolTable::lookup_only` | `<unknown>` |

##### `__psynch_cvbroad` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `CompileBroker::create_compile_task` | `<unknown>` |

##### `inflate` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `vmSymbols::find_sid` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| +150.0% |    +3 | 66.7% → 83.3% |   2 → 5 | `ciObjectFactory::get_symbol`           | `<unknown>` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `AnnotationCollector::annotation_index` | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `parse_annotations`                     | `<unknown>` |

##### `ClassFileParser::copy_localvariable_table` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassFileParser::parse_method` | `<unknown>` |

##### `ClassVerifier::verify_cp_type` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                      | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ClassVerifier::verify_field_instructions`  | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ClassVerifier::verify_invoke_instructions` | `<unknown>` |

##### `CodeCache::find_blob` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `JavaThread::pd_last_frame`        | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `frame::sender_for_compiled_frame` | `<unknown>` |

##### `Dict::Insert` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Type::hashcons` | `<unknown>` |

##### `Dict::doubhash` (`<unknown>`)

| Change | Delta |             % | Samples | Caller         | Location    |
| -----: | ----: | ------------: | ------: | -------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Dict::Insert` | `<unknown>` |

##### `Dictionary::find` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                       | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `SystemDictionary::find_constrained_instance_or_array_klass` | `<unknown>` |

##### `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1ParScanThreadState::steal_and_trim_queue` | `<unknown>` |

##### `GrowableArrayWithAllocator<int, GrowableArray<int>>::expand_to` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                          | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `Dependencies::assert_common_1` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `Rewriter::init_maps`           | `<unknown>` |

##### `ResourceBitMap::ResourceBitMap` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `BlockListBuilder::make_block_at`  | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `Optimizer::eliminate_null_checks` | `<unknown>` |

##### `UTF8::is_legal_utf8` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                         | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `isArrayType` (`org.jetbrains.kotlin.fir.types.ConeBuiltinTypeUtilsKt`)

| Change | Delta |             % | Samples | Caller                           | Location                                                |
| -----: | ----: | ------------: | ------: | -------------------------------- | ------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `isArrayTypeOrNullableArrayType` | `org.jetbrains.kotlin.fir.types.ConeBuiltinTypeUtilsKt` |

##### `processCandidatesWithGivenImplicitReceiverAsValue` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`)

| Change | Delta |            % | Samples | Caller                                                     | Location                                                           |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `access$processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `runResolverForNoReceiver`                                 | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |

##### `resolvePlainArgumentType` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`)

| Change | Delta |            % | Samples | Caller                             | Location                                                                  |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `resolveExtensionReceiver`         | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckExtensionReceiver`    |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `resolvePlainArgumentType$default` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |

##### `<init>` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`)

| Change | Delta |             % | Samples | Caller       | Location                                                   |
| -----: | ----: | ------------: | ------: | ------------ | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `inlineCall` | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen` |

##### `<init>` (`org.jetbrains.kotlin.fir.analysis.checkers.FirModifier$FirLightModifier`)

| Change | Delta |             % | Samples | Caller         | Location                                                                          |
| -----: | ----: | ------------: | ------: | -------------- | --------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getModifiers` | `org.jetbrains.kotlin.fir.analysis.checkers.FirModifierList$FirLightModifierList` |

##### `<init>` (`org.jetbrains.kotlin.fir.analysis.checkers.FirTypeRefSource`)

| Change | Delta |             % | Samples | Caller                          | Location                                                                    |
| -----: | ----: | ------------: | ------: | ------------------------------- | --------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `toTypeArgumentsWithSourceInfo` | `org.jetbrains.kotlin.fir.analysis.checkers.FirUpperBoundViolatedHelpersKt` |

##### `<init>` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator$applyArgumentsWithReorderingIfNeeded$ArgumentInfo`)

| Change | Delta |             % | Samples | Caller                                 | Location                                                                |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `applyArgumentsWithReorderingIfNeeded` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `<init>` (`org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`)

| Change | Delta |             % | Samples | Caller   | Location                                                          |
| -----: | ----: | ------------: | ------: | -------- | ----------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl` |

##### `<init>` (`org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder$$Lambda.0x000000d801551b98`)

| Change | Delta |             % | Samples | Caller             | Location                                     |
| -----: | ----: | ------------: | ------: | ------------------ | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.dfa.MutableFlow`)

| Change | Delta |             % | Samples | Caller     | Location                                           |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `joinFlow` | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem` |

##### `<init>` (`org.jetbrains.kotlin.fir.serialization.FirElementSerializer`)

| Change | Delta |             % | Samples | Caller                  | Location                                                      |
| -----: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `createChildSerializer` | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer` |

##### `<init>` (`org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImpl`)

| Change | Delta |             % | Samples | Caller             | Location                                                |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `IrSimpleTypeImpl` | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt` |

##### `<init>` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation`)

| Change | Delta |             % | Samples | Caller   | Location                                            |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation` |

##### `<init>` (`org.jetbrains.kotlin.types.AbstractTypeApproximator$Cache`)

| Change | Delta |             % | Samples | Caller                   | Location                                              |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `approximateToSuperType` | `org.jetbrains.kotlin.types.AbstractTypeApproximator` |

##### `<init>` (`org.jetbrains.kotlin.utils.SmartSet`)

| Change | Delta |             % | Samples | Caller   | Location                                        |
| -----: | ----: | ------------: | ------: | -------- | ----------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `create` | `org.jetbrains.kotlin.utils.SmartSet$Companion` |

##### `accept` (`org.jetbrains.kotlin.ir.expressions.IrGetValue`)

| Change | Delta |             % | Samples | Caller      | Location                                           |
| -----: | ----: | ------------: | ------: | ----------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `transform` | `org.jetbrains.kotlin.ir.expressions.IrExpression` |

##### `acceptChildren` (`org.jetbrains.kotlin.ir.declarations.IrFunction`)

| Change | Delta |             % | Samples | Caller               | Location                                        |
| -----: | ----: | ------------: | ------: | -------------------- | ----------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `acceptChildrenVoid` | `org.jetbrains.kotlin.ir.visitors.IrVisitorsKt` |

##### `access$addEqualityConstraintAndIncorporateIt` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |             % | Samples | Caller                         | Location                                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------ | ---------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `addInitialEqualityConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `add` (`org.jetbrains.kotlin.utils.SmartList`)

| Change | Delta |             % | Samples | Caller                 | Location                                                                     |
| -----: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `addInitialConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl` |

##### `addConstantUtf8` (`org.jetbrains.org.objectweb.asm.SymbolTable`)

| Change | Delta |             % | Samples | Caller   | Location                                       |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.org.objectweb.asm.MethodWriter` |

##### `G1CMBitMap::iterate` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                        | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `G1CMTask::do_marking_step`   | `<unknown>` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `G1CMTask::drain_local_queue` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| +50.0% |    +2 | 100.0% |   4 → 6 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `G1AllocRegion::new_alloc_region_and_allocate` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                     | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CollectedHeap::attempt_allocation_slow` | `<unknown>` |

##### `G1CardSet::add_card` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------ | ----------- |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `G1CardSet::transfer_cards_in_howl`                                            | `<unknown>` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`       | `<unknown>` |

##### `G1CardSet::add_to_container` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void InstanceRefKlass::oop_oop_iterate<narrowOop, G1RebuildRemSetClosure>` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1SATBMarkQueueSet::filter` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `SATBMarkQueueSet::enqueue_known_active` | `<unknown>` |

##### `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ClassLoaderData::oops_do` | `<unknown>` |

##### `putVal` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller | Location            |
| -----: | ----: | ------------: | ------: | ------ | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `put`  | `java.util.HashMap` |

##### `<init>` (`java.lang.AbstractStringBuilder`)

| Change | Delta |             % | Samples | Caller   | Location                  |
| -----: | ----: | ------------: | ------: | -------- | ------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `java.lang.StringBuilder` |

##### `<init>` (`java.lang.Object`)

| Change | Delta |             % | Samples | Caller   | Location           |
| -----: | ----: | ------------: | ------: | -------- | ------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `java.util.BitSet` |

##### `<init>` (`java.util.Arrays$ArrayList`)

| Change | Delta |             % | Samples | Caller   | Location           |
| -----: | ----: | ------------: | ------: | -------- | ------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `asList` | `java.util.Arrays` |

##### `<init>` (`java.util.LinkedHashMap$LinkedHashIterator`)

| Change | Delta |             % | Samples | Caller   | Location                                      |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `java.util.LinkedHashMap$LinkedEntryIterator` |

##### `<init>` (`kotlin.collections.builders.MapBuilder`)

| Change | Delta |             % | Samples | Caller   | Location                                 |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `kotlin.collections.builders.MapBuilder` |

##### `<init>` (`kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$TypeTable`)

| Change | Delta |             % | Samples | Caller   | Location                                                       |
| -----: | ----: | ------------: | ------: | -------- | -------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$TypeTable` |

##### `<init>` (`kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMapBuilder`)

| Change | Delta |             % | Samples | Caller    | Location                                                                       |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `builder` | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap` |

##### `addElementType` (`java.lang.reflect.Proxy$ProxyBuilder`)

| Change | Delta |             % | Samples | Caller            | Location                               |
| -----: | ----: | ------------: | ------: | ----------------- | -------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `referencedTypes` | `java.lang.reflect.Proxy$ProxyBuilder` |

##### `allocateUninitializedArray0` (`jdk.internal.misc.Unsafe`)

| Change | Delta |             % | Samples | Caller                       | Location                   |
| -----: | ----: | ------------: | ------: | ---------------------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `allocateUninitializedArray` | `jdk.internal.misc.Unsafe` |

##### `appendElement` (`kotlin.text.StringsKt__AppendableKt`)

| Change | Delta |             % | Samples | Caller   | Location                                           |
| -----: | ----: | ------------: | ------: | -------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `joinTo` | `kotlin.collections.CollectionsKt___CollectionsKt` |

##### `asReversed` (`kotlin.collections.CollectionsKt__ReversedViewsKt`)

| Change | Delta |             % | Samples | Caller                    | Location                                                                         |
| -----: | ----: | ------------: | ------: | ------------------------- | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `isCallTheFirstStatement` | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder` |

##### `checkAndAddEntry` (`java.util.zip.ZipFile$Source`)

| Change | Delta |             % | Samples | Caller    | Location                       |
| -----: | ----: | ------------: | ------: | --------- | ------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `initCEN` | `java.util.zip.ZipFile$Source` |

##### `checkIndex` (`java.lang.String`)

|  Change | Delta |      % | Samples | Caller   | Location                 |
| ------: | ----: | -----: | ------: | -------- | ------------------------ |
| +100.0% |    +1 | 100.0% |   1 → 2 | `charAt` | `java.lang.StringLatin1` |

##### `clinit` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |             % | Samples | Caller                        | Location                                    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `generateCustomizedCodeBytes` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `contains` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller     | Location                                           |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `contains` | `kotlin.collections.CollectionsKt___CollectionsKt` |

##### `containsKey` (`kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap`)

| Change | Delta |             % | Samples | Caller        | Location                                                                                  |
| -----: | ----: | ------------: | ------: | ------------- | ----------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `containsKey` | `kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMap` |

##### `emitReferenceCast` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |             % | Samples | Caller                   | Location                                    |
| -----: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `emitImplicitConversion` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `equals` (`java.util.Objects`)

| Change | Delta |             % | Samples | Caller   | Location                               |
| -----: | ----: | ------------: | ------: | -------- | -------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `equals` | `jdk.internal.util.StrongReferenceKey` |

##### `getKeys` (`kotlin.collections.builders.MapBuilder`)

| Change | Delta |             % | Samples | Caller   | Location                                 |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `keySet` | `kotlin.collections.builders.MapBuilder` |

##### `I2C/C2I adapters` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                             | Location                                                                      |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ----------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `<init>`                           | `java.lang.invoke.InnerClassLambdaMetafactory`                                |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `enqueueResolveTasksForNoReceiver` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `run`                              | `sun.invoke.util.VerifyAccess$1`                                              |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `visitFunctionCall`                | `org.jetbrains.kotlin.fir.visitors.FirVisitorVoid`                            |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                                 |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------------- |
|     new |    +2 | 0.0% → 100.0% |   0 → 2 | `<init>` | `java.io.ByteArrayOutputStream`          |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `kotlin.collections.builders.MapBuilder` |

##### `tlv_get_addr` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                               | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 8.3% → 0.0% |   2 → 0 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |
| removed |    -2 | 8.3% → 0.0% |   2 → 0 | `GraphBuilder::invoke`               | `<unknown>` |
| removed |    -2 | 8.3% → 0.0% |   2 → 0 | `TypeInstPtr::make`                  | `<unknown>` |
|     new |    +1 | 0.0% → 7.1% |   0 → 1 | `AddPNode::Identity`                 | `<unknown>` |
| removed |    -1 | 4.2% → 0.0% |   1 → 0 | `BlockBegin::try_merge`              | `<unknown>` |

##### `_platform_memmove` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                    | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------- | ----------- |
| removed |    -2 | 22.2% → 0.0% |   2 → 0 | `PhaseIdealLoop::set_idom`                | `<unknown>` |
| removed |    -2 | 22.2% → 0.0% |   2 → 0 | `PhaseOutput::Output`                     | `<unknown>` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `Node_Array::grow`                        | `<unknown>` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `Type::Initialize`                        | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                           | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------ | ----------- |
| removed |    -2 | 12.5% → 0.0% |   2 → 0 | `ConNode::make`                                  | `<unknown>` |
| removed |    -2 | 12.5% → 0.0% |   2 → 0 | `GraphBuilder::append_with_bci`                  | `<unknown>` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `BlockListBuilder::make_block_at`                | `<unknown>` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `Compile::Compile`                               | `<unknown>` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `ComputeLinearScanOrder::ComputeLinearScanOrder` | `<unknown>` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                   | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
| removed |    -5 | 83.3% → 0.0% |   5 → 0 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |

##### `PhaseIdealLoop::is_dominator` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                        | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |

##### `ClassVerifier::verify_invoke_instructions` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `ClassVerifier::verify_method` | `<unknown>` |

##### `LIR_Assembler::record_non_safepoint_debug_info` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `LIR_Assembler::add_call_info`      | `<unknown>` |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `LIR_Assembler::process_debug_info` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `TypeInstPtr::hash` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                        | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------- | ----------- |
| removed |    -2 | 40.0% → 0.0% |   2 → 0 | `PhaseIterGVN::transform_old` | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `ConstraintCastNode::hash`    | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `NodeHash::hash_find_insert`  | `<unknown>` |

##### `sanitizeStackTrace` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |      % | Samples | Caller                    | Location                         |
| -----: | ----: | -----: | ------: | ------------------------- | -------------------------------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `Arena::Arealloc` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                 | Location    |
| ------: | ----: | -----------: | ------: | ---------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `Node::add_req`        | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `Parse::throw_to_exit` | `<unknown>` |

##### `FieldInfoReader::read_field_info` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                             | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `JavaFieldStream::JavaFieldStream` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `InstanceKlass::find_local_field`  | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location                                                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `functionProto`          | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer`                                                                    |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `invoke`                 | `org.jetbrains.kotlin.backend.common.linkage.issues.SignatureClashDetector$$Lambda.0x00000003018cb2c0`                           |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `isEnabledByDefault`     | `org.jetbrains.kotlin.config.LanguageVersionSettingsKt`                                                                          |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `revert`                 | `org.jetbrains.kotlin.codegen.optimization.nullCheck.RedundantNullCheckMethodTransformer$TransformerPass$NullabilityAssumptions` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `toDeprecationsProvider` | `org.jetbrains.kotlin.fir.declarations.DeprecationAnnotationInfoPerUseSiteStorage`                                               |

##### `IndexSet::initialize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseLive::compute` | `<unknown>` |

##### `LIR_Assembler::process_debug_info` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `LIR_Assembler::emit_lir_list` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `LIR_Assembler::emit_code`     | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_any` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `LoadBNode::Opcode` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                           | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseCCP::push_more_uses`       | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseCCP::transform`            | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseIdealLoop::split_thru_phi` | `<unknown>` |

##### `OopMapSort::sort` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                             | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
|  -50.0% |    -2 | 80.0% → 100.0% |   4 → 2 | `ImmutableOopMap::ImmutableOopMap` | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `ImmutableOopMapBuilder::build`    | `<unknown>` |

##### `PhaseCCP::push_more_uses` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                   | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `PhaseCCP::push_child_nodes_to_worklist` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseCCP::analyze`                      | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -21.4% |    -3 | 100.0% | 14 → 11 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseChaitin::build_ifg_physical` | `<unknown>` |

##### `PhaseIdealLoop::compute_lca_of_uses` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `PhaseLive::add_liveout` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -50.0% |    -3 | 100.0% |   6 → 3 | `PhaseLive::compute` | `<unknown>` |

##### `RegMask::clear_to_sets` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                           | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `PhaseChaitin::gather_lrg_masks` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseChaitin::Select`           | `<unknown>` |

##### `ciObjectFactory::get_metadata` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|  -75.0% |    -3 | 30.8% → 10.0% |   4 → 1 | `ciEnv::get_klass_by_index_impl` | `<unknown>` |
| +150.0% |    +3 | 15.4% → 50.0% |   2 → 5 | `ciEnv::get_klass_by_name_impl`  | `<unknown>` |
|  -50.0% |    -1 | 15.4% → 10.0% |   2 → 1 | `ciBytecodeStream::get_method`   | `<unknown>` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `ciEnv::get_method_from_handle`  | `<unknown>` |
|  -50.0% |    -1 | 15.4% → 10.0% |   2 → 1 | `ciMethod::ensure_method_data`   | `<unknown>` |

##### `CProjNode::is_CFG` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                               | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseIdealLoop::Dominators`         | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `RegionNode::is_unreachable_region`  | `<unknown>` |

##### `CmpINode::Opcode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `IdealLoopTree::reassociate`      | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `Matcher::pd_clone_node`          | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `Node::has_special_unique_user`   | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |

##### `Compile::remove_useless_node` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `PhaseIterGVN::remove_globally_dead_node` | `<unknown>` |

##### `Symbol::decrement_refcount` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                            | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ciObjectFactory::remove_symbols` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `ciEnv::get_klass_by_name_impl`   | `<unknown>` |

##### `__gettimeofday` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                  | Location    |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PlatformMonitor::wait` | `<unknown>` |

##### `compare_immediate_pair` (`<unknown>`)

| Change | Delta |      % | Samples | Caller    | Location    |
| -----: | ----: | -----: | ------: | --------- | ----------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `bsearch` | `<unknown>` |

##### `inflate_fast` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
|  -6.0% |    -3 | 100.0% | 50 → 47 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `posix_madvise` (`<unknown>`)

| Change | Delta |      % | Samples | Caller        | Location    |
| -----: | ----: | -----: | ------: | ------------- | ----------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `free_medium` | `<unknown>` |

##### `ClassFileParser::parse_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ClassFileParser::parse_methods` | `<unknown>` |

##### `CodeHeap::find_blob` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `JavaThread::pd_last_frame` | `<unknown>` |

##### `Instruction::as_StateSplit` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `LIR_Assembler::emit_lir_list`      | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `LIR_Assembler::process_debug_info` | `<unknown>` |

##### `MemAllocator::Allocation::notify_allocation` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                             | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `CollectedHeap::array_allocate`    | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `InstanceKlass::allocate_instance` | `<unknown>` |

##### `NullCheckEliminator::iterate_one` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Optimizer::eliminate_null_checks` | `<unknown>` |

##### `Parse::do_one_bytecode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Parse::do_one_block` | `<unknown>` |

##### `SignatureStream::find_symbol` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ciSignature::ciSignature` | `<unknown>` |

##### `SymbolTable::lookup_only` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                         | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_constant_pool`         | `<unknown>` |
|  -33.3% |    -1 | 75.0% → 100.0% |   3 → 2 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |

##### `_qsort` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                        | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------- | ----------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `TypeInterfaces::make`                        | `<unknown>` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `Dependencies::sort_all_deps`                 | `<unknown>` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `LinearScan::sort_intervals_after_allocation` | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `_qsort`                                      | `<unknown>` |

##### `advance` (`org.jetbrains.kotlin.lexer._JetLexer`)

|  Change | Delta |             % | Samples | Caller        | Location                         |
| ------: | ----: | ------------: | ------: | ------------- | -------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `locateToken` | `com.intellij.lexer.FlexAdapter` |

##### `<init>` (`com.intellij.lang.impl.PsiBuilderImpl$Token`)

|  Change | Delta |             % | Samples | Caller   | Location                                                 |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `com.intellij.lang.impl.PsiBuilderImpl$SingleLexemeNode` |

##### `<init>` (`org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackContext`)

|  Change | Delta |             % | Samples | Caller      | Location                                                                       |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `transform` | `org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackMethodTransformer` |

##### `<init>` (`org.jetbrains.kotlin.fir.declarations.FirDeclaration`)

|  Change | Delta |             % | Samples | Caller   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.fir.declarations.FirDeclaration` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.TypeResolutionConfiguration`)

|  Change | Delta |             % | Samples | Caller   | Location                                                       |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.fir.resolve.TypeResolutionConfiguration` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor$ArgumentContext`)

|  Change | Delta |             % | Samples | Caller                      | Location                                                                  |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `resolveArgumentExpression` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.dfa.RealVariable`)

|  Change | Delta |             % | Samples | Caller | Location                                               |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get`  | `org.jetbrains.kotlin.fir.resolve.dfa.VariableStorage` |

##### `<init>` (`org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`)

|  Change | Delta |             % | Samples | Caller   | Location                                                  |
| ------: | ----: | ------------: | ------: | -------- | --------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol` |

##### `<init>` (`org.jetbrains.kotlin.load.kotlin.FileBasedKotlinClass$4`)

|  Change | Delta |             % | Samples | Caller         | Location                                                |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `visitMembers` | `org.jetbrains.kotlin.load.kotlin.FileBasedKotlinClass` |

##### `<init>` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`)

|  Change | Delta |             % | Samples | Caller   | Location                                                           |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value` |

##### `<init>` (`org.jetbrains.kotlin.metadata.jvm.JvmModuleProtoBuf$PackageParts`)

|  Change | Delta |             % | Samples | Caller   | Location                                                           |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.metadata.jvm.JvmModuleProtoBuf$PackageParts` |

##### `<init>` (`org.jetbrains.kotlin.protobuf.ByteString$Output`)

|  Change | Delta |             % | Samples | Caller      | Location                                   |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `newOutput` | `org.jetbrains.kotlin.protobuf.ByteString` |

##### `<init>` (`org.jetbrains.kotlin.util.AttributeArrayOwner`)

|  Change | Delta |             % | Samples | Caller   | Location                                        |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.util.AttributeArrayOwner` |

##### `<init>` (`org.jetbrains.kotlin.util.OneElementArrayMap`)

|  Change | Delta |             % | Samples | Caller              | Location                                        |
| ------: | ----: | ------------: | ------: | ------------------- | ----------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `registerComponent` | `org.jetbrains.kotlin.util.AttributeArrayOwner` |

##### `<init>` (`org.jetbrains.org.objectweb.asm.tree.FieldInsnNode`)

|  Change | Delta |             % | Samples | Caller           | Location                                          |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `visitFieldInsn` | `org.jetbrains.org.objectweb.asm.tree.MethodNode` |

##### `InvokeResolvePriority` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`)

|  Change | Delta |             % | Samples | Caller                | Location                                                                 |
| ------: | ----: | ------------: | ------: | --------------------- | ------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `interceptTowerGroup` | `org.jetbrains.kotlin.fir.resolve.calls.tower.InvokeReceiverResolveTask` |

##### `accept` (`org.jetbrains.kotlin.fir.declarations.FirNamedFunction`)

|  Change | Delta |             % | Samples | Caller         | Location                                                                                |
| ------: | ----: | ------------: | ------: | -------------- | --------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `checkElement` | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |

##### `accept` (`org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`)

|  Change | Delta |             % | Samples | Caller         | Location                                                                                |
| ------: | ----: | ------------: | ------: | -------------- | --------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `checkElement` | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |

##### `accept` (`org.jetbrains.kotlin.ir.expressions.IrTypeOperatorCall`)

|  Change | Delta |             % | Samples | Caller           | Location                                                    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `acceptChildren` | `org.jetbrains.kotlin.ir.expressions.IrContainerExpression` |

##### `accept` (`org.jetbrains.org.objectweb.asm.tree.LabelNode`)

|  Change | Delta |             % | Samples | Caller   | Location                                        |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `accept` | `org.jetbrains.org.objectweb.asm.tree.InsnList` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `void G1ScanCardClosure::do_oop_work<narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                           | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `void OopOopIterateBoundedDispatch<G1ScanCardClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1CMTask::drain_global_stack` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CMBitMap::iterate` | `<unknown>` |

##### `G1CollectedHeap::register_nmethod` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `nmethod::new_nmethod` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CMTask::make_reference_grey` | `<unknown>` |

##### `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_partial_array` | `<unknown>` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ScanHRForRegionClosure::scan_heap_roots` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ConcurrentMark::scan_root_region` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ConcurrentMark::scan_root_region` | `<unknown>` |

##### `void OopOopIterateDispatch<G1ScanCardClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |            % | Samples | Caller                                   | Location                                                                         |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | -------------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `<init>`                                 | `org.jetbrains.kotlin.cli.jvm.index.JvmDependenciesIndexImpl$ClassSearchRequest` |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `enqueueResolverTask`                    | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`               |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `getClassId`                             | `org.jetbrains.kotlin.fir.types.ConeTypeUtilsKt`                                 |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `getExtensionFunctionType`               | `org.jetbrains.kotlin.fir.types.CompilerConeAttributesKt`                        |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `getOriginalForSubstitutionOverrideAttr` | `org.jetbrains.kotlin.fir.ClassMembersKt`                                        |

##### `hasNext` (`kotlin.collections.EmptyIterator`)

|  Change | Delta |            % | Samples | Caller                                  | Location                                                                         |
| ------: | ----: | -----------: | ------: | --------------------------------------- | -------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `flattenTo`                             | `org.jetbrains.kotlin.utils.addToStdlib.AddToStdlibKt`                           |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `loadExperimentalitiesFromAnnotationTo` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageBaseChecker` |

##### `<init>` (`java.lang.invoke.MemberName`)

|  Change | Delta |             % | Samples | Caller                           | Location                               |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `varHandleOperationLinkerMethod` | `java.lang.invoke.MethodHandleNatives` |

##### `<init>` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller     | Location                                               |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `toIrType` | `org.jetbrains.kotlin.fir.backend.Fir2IrTypeConverter` |

##### `<init>` (`java.util.concurrent.locks.ReentrantLock$Sync`)

|  Change | Delta |             % | Samples | Caller   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `java.util.concurrent.locks.ReentrantLock$NonfairSync` |

##### `<init>` (`kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap`)

|  Change | Delta |             % | Samples | Caller | Location                                                                       |
| ------: | ----: | ------------: | ------: | ------ | ------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `put`  | `kotlinx.collections.immutable.implementations.immutableMap.PersistentHashMap` |

##### `addUninitializedType` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|  Change | Delta |             % | Samples | Caller    | Location                               |
| ------: | ----: | ------------: | ------: | --------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `execute` | `jdk.internal.org.objectweb.asm.Frame` |

##### `basicType` (`java.lang.invoke.LambdaForm$BasicType`)

|  Change | Delta |             % | Samples | Caller       | Location                                    |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `returnType` | `java.lang.invoke.LambdaForm$NamedFunction` |

##### `checkForComodification$kotlin_stdlib` (`kotlin.collections.builders.MapBuilder$Itr`)

|  Change | Delta |             % | Samples | Caller | Location                                            |
| ------: | ----: | ------------: | ------: | ------ | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `next` | `kotlin.collections.builders.MapBuilder$EntriesItr` |

##### `checkIndex` (`java.util.Objects`)

|  Change | Delta |             % | Samples | Caller | Location              |
| ------: | ----: | ------------: | ------: | ------ | --------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get`  | `java.util.ArrayList` |

##### `checkNotNull` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |             % | Samples | Caller      | Location                                                                                           |
| ------: | ----: | ------------: | ------: | ----------- | -------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `transform` | `org.jetbrains.kotlin.codegen.optimization.temporaryVals.TemporaryVariablesEliminationTransformer` |

##### `copyOfRangeByte` (`java.util.Arrays`)

|  Change | Delta |             % | Samples | Caller        | Location           |
| ------: | ----: | ------------: | ------: | ------------- | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `copyOfRange` | `java.util.Arrays` |

##### `drop` (`kotlin.collections.CollectionsKt___CollectionsKt`)

|  Change | Delta |             % | Samples | Caller                | Location                                                                    |
| ------: | ----: | ------------: | ------: | --------------------- | --------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `capitalizeFirstWord` | `org.jetbrains.kotlin.util.capitalizeDecapitalize.CapitalizeDecapitalizeKt` |

##### `equals` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller    | Location            |
| ------: | ----: | ------------: | ------: | --------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getNode` | `java.util.HashMap` |

##### `erase` (`java.lang.invoke.MethodType`)

|  Change | Delta |             % | Samples | Caller              | Location                      |
| ------: | ----: | ------------: | ------: | ------------------- | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `checkForTypeAlias` | `java.lang.invoke.MemberName` |

##### `get` (`java.lang.ThreadLocal`)

|  Change | Delta |             % | Samples | Caller | Location                |
| ------: | ----: | ------------: | ------: | ------ | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get`  | `java.lang.ThreadLocal` |

##### `hasNext` (`java.util.LinkedHashMap$LinkedHashIterator`)

|  Change | Delta |             % | Samples | Caller                  | Location                                                                                                |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getAssignedProperties` | `org.jetbrains.kotlin.fir.resolve.dfa.FirLocalVariableAssignmentAnalyzer$Companion$VariableAssignments` |

##### `hashCode` (`kotlin.Pair`)

|  Change | Delta |             % | Samples | Caller | Location            |
| ------: | ----: | ------------: | ------: | ------ | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `hash` | `java.util.HashMap` |

##### `invokeBasic` (`java.lang.invoke.MethodHandle`)

|  Change | Delta |             % | Samples | Caller             | Location                                     |
| ------: | ----: | ------------: | ------: | ------------------ | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                          | Location                                                           |
| ------: | ----: | ------------: | --------: | ------------------------------------------------- | ------------------------------------------------------------------ |
|   +4.3% |   +37 | 66.6% → 67.6% | 854 → 891 | `Thread::call_run`                                | `<unknown>`                                                        |
|   +4.3% |   +37 | 66.6% → 67.6% | 855 → 892 | `_pthread_start`                                  | `<unknown>`                                                        |
|   +4.3% |   +37 | 66.6% → 67.6% | 854 → 891 | `thread_native_entry`                             | `<unknown>`                                                        |
|   +4.3% |   +37 | 66.6% → 67.6% | 855 → 892 | `thread_start`                                    | `<unknown>`                                                        |
|  +69.0% |   +29 |   3.3% → 5.4% |   42 → 71 | `WorkerThread::run`                               | `<unknown>`                                                        |
| +178.6% |   +25 |   1.1% → 3.0% |   14 → 39 | `G1EvacuateRegionsBaseTask::work`                 | `<unknown>`                                                        |
| +328.6% |   +23 |   0.5% → 2.3% |    7 → 30 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>`                                                        |
|   +6.3% |   +17 | 20.9% → 21.6% | 268 → 285 | `Compile::Code_Gen`                               | `<unknown>`                                                        |
|     new |   +15 |   0.0% → 1.1% |    0 → 15 | `G1ParScanThreadState::steal_and_trim_queue`      | `<unknown>`                                                        |
| +700.0% |   +14 |   0.2% → 1.2% |    2 → 16 | `G1EvacuateRegionsTask::evacuate_live_objects`    | `<unknown>`                                                        |
| +700.0% |   +14 |   0.2% → 1.2% |    2 → 16 | `G1ParEvacuateFollowersClosure::do_void`          | `<unknown>`                                                        |
|  +28.9% |   +13 |   3.5% → 4.4% |   45 → 58 | `KlassFactory::create_from_stream`                | `<unknown>`                                                        |
|  +12.3% |   +13 |   8.3% → 9.0% | 106 → 119 | `PhaseIdealLoop::PhaseIdealLoop`                  | `<unknown>`                                                        |
|  +12.3% |   +13 |   8.3% → 9.0% | 106 → 119 | `PhaseIdealLoop::build_and_optimize`              | `<unknown>`                                                        |
| +275.0% |   +11 |   0.3% → 1.1% |    4 → 15 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>`                                                        |
|   +9.1% |   +11 |  9.4% → 10.0% | 121 → 132 | `PhaseIdealLoop::optimize`                        | `<unknown>`                                                        |
|  +24.4% |   +11 |   3.5% → 4.2% |   45 → 56 | `collectCandidates`                               | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`           |
|  +24.4% |   +11 |   3.5% → 4.2% |   45 → 56 | `collectCandidates$default`                       | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`           |
|  +55.0% |   +11 |   1.6% → 2.4% |   20 → 31 | `consumeCandidate`                                | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor` |
|  +55.0% |   +11 |   1.6% → 2.4% |   20 → 31 | `consumeCandidate$default`                        | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor` |

##### Compiler

|  Change | Delta |             % |   Samples | Function                                           | Location    |
| ------: | ----: | ------------: | --------: | -------------------------------------------------- | ----------- |
|   +6.3% |   +17 | 20.9% → 21.6% | 268 → 285 | `Compile::Code_Gen`                                | `<unknown>` |
|  +12.3% |   +13 |   8.3% → 9.0% | 106 → 119 | `PhaseIdealLoop::PhaseIdealLoop`                   | `<unknown>` |
|  +12.3% |   +13 |   8.3% → 9.0% | 106 → 119 | `PhaseIdealLoop::build_and_optimize`               | `<unknown>` |
|   +9.1% |   +11 |  9.4% → 10.0% | 121 → 132 | `PhaseIdealLoop::optimize`                         | `<unknown>` |
|   +4.9% |   +10 | 16.0% → 16.3% | 205 → 215 | `Compile::Optimize`                                | `<unknown>` |
| +333.3% |   +10 |   0.2% → 1.0% |    3 → 13 | `StoreNode::Ideal`                                 | `<unknown>` |
| +900.0% |    +9 |   0.1% → 0.8% |    1 → 10 | `GraphKit::access_store_at`                        | `<unknown>` |
| +450.0% |    +9 |   0.2% → 0.8% |    2 → 11 | `InitializeNode::can_capture_store`                | `<unknown>` |
| +450.0% |    +9 |   0.2% → 0.8% |    2 → 11 | `InitializeNode::detect_init_independence`         | `<unknown>` |
| +400.0% |    +8 |   0.2% → 0.8% |    2 → 10 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |
|  +80.0% |    +8 |   0.8% → 1.4% |   10 → 18 | `Type::hashcons`                                   | `<unknown>` |
| +116.7% |    +7 |   0.5% → 1.0% |    6 → 13 | `Compilation::emit_code_epilog`                    | `<unknown>` |
|   +1.3% |    +7 | 43.2% → 42.5% | 554 → 561 | `Compile::Compile`                                 | `<unknown>` |
| +350.0% |    +7 |   0.2% → 0.7% |     2 → 9 | `DebugInformationRecorder::create_scope_values`    | `<unknown>` |
| +140.0% |    +7 |   0.4% → 0.9% |    5 → 12 | `LIR_Assembler::emit_slow_case_stubs`              | `<unknown>` |
|  +31.8% |    +7 |   1.7% → 2.2% |   22 → 29 | `PhaseChaitin::Split`                              | `<unknown>` |
|  +77.8% |    +7 |   0.7% → 1.2% |    9 → 16 | `PhaseIdealLoop::Dominators`                       | `<unknown>` |
|   +1.1% |    +6 | 43.3% → 42.5% | 555 → 561 | `C2Compiler::compile_method`                       | `<unknown>` |
|  +14.3% |    +6 |   3.3% → 3.6% |   42 → 48 | `Compilation::emit_code_body`                      | `<unknown>` |
|   +0.8% |    +6 | 61.8% → 60.6% | 793 → 799 | `CompileBroker::invoke_compiler_on_method`         | `<unknown>` |

##### Native

|   Change | Delta |             % |   Samples | Function                                                                                                                                                 | Location    |
| -------: | ----: | ------------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    +4.3% |   +37 | 66.6% → 67.6% | 854 → 891 | `Thread::call_run`                                                                                                                                       | `<unknown>` |
|    +4.3% |   +37 | 66.6% → 67.6% | 855 → 892 | `_pthread_start`                                                                                                                                         | `<unknown>` |
|    +4.3% |   +37 | 66.6% → 67.6% | 854 → 891 | `thread_native_entry`                                                                                                                                    | `<unknown>` |
|    +4.3% |   +37 | 66.6% → 67.6% | 855 → 892 | `thread_start`                                                                                                                                           | `<unknown>` |
|   +69.0% |   +29 |   3.3% → 5.4% |   42 → 71 | `WorkerThread::run`                                                                                                                                      | `<unknown>` |
|   +28.9% |   +13 |   3.5% → 4.4% |   45 → 58 | `KlassFactory::create_from_stream`                                                                                                                       | `<unknown>` |
|   +41.7% |   +10 |   1.9% → 2.6% |   24 → 34 | `ClassFileParser::parse_constant_pool`                                                                                                                   | `<unknown>` |
|   +47.6% |   +10 |   1.6% → 2.4% |   21 → 31 | `ClassFileParser::parse_constant_pool_entries`                                                                                                           | `<unknown>` |
| +1000.0% |   +10 |   0.1% → 0.8% |    1 → 11 | `Parse::do_put_xxx`                                                                                                                                      | `<unknown>` |
|  +900.0% |    +9 |   0.1% → 0.8% |    1 → 10 | `BarrierSetC2::store_at`                                                                                                                                 | `<unknown>` |
|   +23.1% |    +9 |   3.0% → 3.6% |   39 → 48 | `ClassFileParser::parse_stream`                                                                                                                          | `<unknown>` |
|   +18.8% |    +9 |   3.7% → 4.3% |   48 → 57 | `SystemDictionary::resolve_class_from_stream`                                                                                                            | `<unknown>` |
|  +100.0% |    +8 |   0.6% → 1.2% |    8 → 16 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
|   +16.3% |    +8 |   3.8% → 4.3% |   49 → 57 | `JVM_DefineClassWithSource`                                                                                                                              | `<unknown>` |
|   +16.0% |    +8 |   3.9% → 4.4% |   50 → 58 | `Java_java_lang_ClassLoader_defineClass1`                                                                                                                | `<unknown>` |
|  +800.0% |    +8 |   0.1% → 0.7% |     1 → 9 | `ModRefBarrierSetC2::store_at_resolved`                                                                                                                  | `<unknown>` |
|  +400.0% |    +8 |   0.2% → 0.8% |    2 → 10 | `fwd_copy_again`                                                                                                                                         | `<unknown>` |
|   +16.3% |    +8 |   3.8% → 4.3% |   49 → 57 | `jvm_define_class_common`                                                                                                                                | `<unknown>` |
|   +16.7% |    +7 |   3.3% → 3.7% |   42 → 49 | `ClassFileParser::ClassFileParser`                                                                                                                       | `<unknown>` |
|   +77.8% |    +7 |   0.7% → 1.2% |    9 → 16 | `Dict::Insert`                                                                                                                                           | `<unknown>` |

##### Ours

|  Change | Delta |           % | Samples | Function                                | Location                                                                    |
| ------: | ----: | ----------: | ------: | --------------------------------------- | --------------------------------------------------------------------------- |
|  +24.4% |   +11 | 3.5% → 4.2% | 45 → 56 | `collectCandidates`                     | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                    |
|  +24.4% |   +11 | 3.5% → 4.2% | 45 → 56 | `collectCandidates$default`             | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                    |
|  +55.0% |   +11 | 1.6% → 2.4% | 20 → 31 | `consumeCandidate`                      | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`          |
|  +55.0% |   +11 | 1.6% → 2.4% | 20 → 31 | `consumeCandidate$default`              | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`          |
|  +26.8% |   +11 | 3.2% → 3.9% | 41 → 52 | `resumeTask`                            | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`          |
|  +25.6% |   +11 | 3.4% → 4.1% | 43 → 54 | `runResolver`                           | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`             |
|  +25.0% |   +11 | 3.4% → 4.2% | 44 → 55 | `runResolver$default`                   | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`             |
|  +26.8% |   +11 | 3.2% → 3.9% | 41 → 52 | `runTasks`                              | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`          |
|  +18.2% |   +10 | 4.3% → 4.9% | 55 → 65 | `loadClass`                             | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                    |
|  +37.0% |   +10 | 2.1% → 2.8% | 27 → 37 | `processFunctionsAndConstructorsByName` | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`            |
|  +64.3% |    +9 | 1.1% → 1.7% | 14 → 23 | `consumeCallableCandidate`              | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`         |
|  +23.7% |    +9 | 3.0% → 3.6% | 38 → 47 | `handleLevel`                           | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelHandler`            |
|  +40.0% |    +8 | 1.6% → 2.1% | 20 → 28 | `consumeCandidate`                      | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector`       |
|  +53.3% |    +8 | 1.2% → 1.7% | 15 → 23 | `invoke`                                | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel$$Lambda` |
| +160.0% |    +8 | 0.4% → 1.0% |  5 → 13 | `invoke`                                | `org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope$$Lambda`    |
| +266.7% |    +8 | 0.2% → 0.8% |  3 → 11 | `mapSignature`                          | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`            |
| +266.7% |    +8 | 0.2% → 0.8% |  3 → 11 | `mapSignature$default`                  | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`            |
|  +40.0% |    +8 | 1.6% → 2.1% | 20 → 28 | `processFunctionsByName`                | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`         |
|  +61.5% |    +8 | 1.0% → 1.6% | 13 → 21 | `processFunctionsByName$lambda$0`       | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`         |
|  +20.5% |    +8 | 3.0% → 3.6% | 39 → 47 | `resolveCallAndSelectCandidate$default` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                    |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                     | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +178.6% |   +25 | 1.1% → 3.0% | 14 → 39 | `G1EvacuateRegionsBaseTask::work`                                                                                            | `<unknown>` |
| +328.6% |   +23 | 0.5% → 2.3% |  7 → 30 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `<unknown>` |
|     new |   +15 | 0.0% → 1.1% |  0 → 15 | `G1ParScanThreadState::steal_and_trim_queue`                                                                                 | `<unknown>` |
| +700.0% |   +14 | 0.2% → 1.2% |  2 → 16 | `G1EvacuateRegionsTask::evacuate_live_objects`                                                                               | `<unknown>` |
| +700.0% |   +14 | 0.2% → 1.2% |  2 → 16 | `G1ParEvacuateFollowersClosure::do_void`                                                                                     | `<unknown>` |
| +275.0% |   +11 | 0.3% → 1.1% |  4 → 15 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
| +350.0% |    +7 | 0.2% → 0.7% |   2 → 9 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
|     new |    +6 | 0.0% → 0.5% |   0 → 6 | `G1CodeBlobClosure::do_code_blob`                                                                                            | `<unknown>` |
|     new |    +6 | 0.0% → 0.5% |   0 → 6 | `G1CodeRootSet::nmethods_do`                                                                                                 | `<unknown>` |
|     new |    +6 | 0.0% → 0.5% |   0 → 6 | `G1CollectedHeap::par_iterate_regions_array`                                                                                 | `<unknown>` |
|     new |    +6 | 0.0% → 0.5% |   0 → 6 | `G1RemSet::scan_collection_set_code_roots`                                                                                   | `<unknown>` |
|     new |    +6 | 0.0% → 0.5% |   0 → 6 | `G1ScanAndCountCodeBlobClosure::do_code_blob`                                                                                | `<unknown>` |
|     new |    +6 | 0.0% → 0.5% |   0 → 6 | `G1ScanCodeRootsClosure::do_heap_region`                                                                                     | `<unknown>` |
|  +66.7% |    +6 | 0.7% → 1.1% |  9 → 15 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                       | `<unknown>` |
|  +41.7% |    +5 | 0.9% → 1.3% | 12 → 17 | `G1EvacuateRegionsTask::scan_roots`                                                                                          | `<unknown>` |
|  +25.0% |    +4 | 1.2% → 1.5% | 16 → 20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region`                                           | `<unknown>` |
|  +25.0% |    +4 | 1.2% → 1.5% | 16 → 20 | `G1RebuildRSAndScrubTask::work`                                                                                              | `<unknown>` |
|  +40.0% |    +4 | 0.8% → 1.1% | 10 → 14 | `G1ScanHRForRegionClosure::scan_memregion`                                                                                   | `<unknown>` |
|  +25.0% |    +4 | 1.2% → 1.5% | 16 → 20 | `HeapRegionManager::par_iterate`                                                                                             | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `G1CardSet::transfer_cards_in_howl`                                                                                          | `<unknown>` |

##### Standard library

|  Change | Delta |           % | Samples | Function                      | Location                                                |
| ------: | ----: | ----------: | ------: | ----------------------------- | ------------------------------------------------------- |
|  +20.0% |   +10 | 3.9% → 4.5% | 50 → 60 | `defineClass1`                | `java.lang.ClassLoader`                                 |
|  +17.5% |   +10 | 4.4% → 5.1% | 57 → 67 | `loadClass`                   | `java.lang.ClassLoader`                                 |
|  +21.7% |   +10 | 3.6% → 4.2% | 46 → 56 | `resumeWith`                  | `kotlin.coroutines.jvm.internal.BaseContinuationImpl`   |
|  +15.1% |    +8 | 4.1% → 4.6% | 53 → 61 | `defineClass`                 | `java.lang.ClassLoader`                                 |
|  +66.7% |    +6 | 0.7% → 1.1% |  9 → 15 | `getValue`                    | `kotlin.UnsafeLazyImpl`                                 |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `compileToBytecode`           | `java.lang.invoke.LambdaForm`                           |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `generateCustomizedCode`      | `java.lang.invoke.InvokerBytecodeGenerator`             |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `putVal`                      | `java.util.HashMap`                                     |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `<init>`                      | `java.io.ByteArrayOutputStream`                         |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `apply`                       | `java.lang.reflect.Proxy$$Lambda.0x000000d801051c10`    |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `computeIfAbsent`             | `jdk.internal.loader.AbstractClassLoaderValue`          |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `concat`                      | `java.lang.String`                                      |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `findBootstrapClass`          | `java.lang.ClassLoader`                                 |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `findBootstrapClassOrNull`    | `java.lang.ClassLoader`                                 |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `generateCustomizedCodeBytes` | `java.lang.invoke.InvokerBytecodeGenerator`             |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `get`                         | `jdk.internal.loader.AbstractClassLoaderValue$Memoizer` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `getProxyConstructor`         | `java.lang.reflect.Proxy`                               |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `implRead`                    | `java.io.BufferedInputStream`                           |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `intern`                      | `jdk.internal.util.ReferencedKeyMap`                    |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `intern`                      | `jdk.internal.util.ReferencedKeySet`                    |

##### JIT

|  Change | Delta |           % | Samples | Function           | Location    |
| ------: | ----: | ----------: | ------: | ------------------ | ----------- |
|  +50.0% |    +1 |        0.2% |   2 → 3 | `I2C/C2I adapters` | `<unknown>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `zero_blocks`      | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |           % | Samples | Function                                      | Location                                                               |
| -----: | ----: | ----------: | ------: | --------------------------------------------- | ---------------------------------------------------------------------- |
| -31.6% |   -12 | 3.0% → 2.0% | 38 → 26 | `acceptChildren`                              | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`      |
| -41.7% |   -10 | 1.9% → 1.1% | 24 → 14 | `tlv_get_addr`                                | `<unknown>`                                                            |
| -42.9% |    -9 | 1.6% → 0.9% | 21 → 12 | `PhaseLive::compute`                          | `<unknown>`                                                            |
| -20.5% |    -8 | 3.0% → 2.4% | 39 → 31 | `GraphBuilder::try_inline_full`               | `<unknown>`                                                            |
| -40.0% |    -8 | 1.6% → 0.9% | 20 → 12 | `InterpreterRuntime::resolve_invoke`          | `<unknown>`                                                            |
| -42.1% |    -8 | 1.5% → 0.8% | 19 → 11 | `LinkResolver::resolve_invoke`                | `<unknown>`                                                            |
| -12.3% |    -8 | 5.1% → 4.3% | 65 → 57 | `Parse::Parse`                                | `<unknown>`                                                            |
| -12.3% |    -8 | 5.1% → 4.3% | 65 → 57 | `Parse::do_all_blocks`                        | `<unknown>`                                                            |
| -12.3% |    -8 | 5.1% → 4.3% | 65 → 57 | `Parse::do_one_block`                         | `<unknown>`                                                            |
| -12.3% |    -8 | 5.1% → 4.3% | 65 → 57 | `ParseGenerator::generate`                    | `<unknown>`                                                            |
| -25.8% |    -8 | 2.4% → 1.7% | 31 → 23 | `complete`                                    | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |
| -25.8% |    -8 | 2.4% → 1.7% | 31 → 23 | `runCompletion`                               | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |
| -25.8% |    -8 | 2.4% → 1.7% | 31 → 23 | `runCompletionForCall`                        | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`          |
| -47.1% |    -8 | 1.3% → 0.7% |  17 → 9 | `visitJump`                                   | `org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor`                  |
| -47.1% |    -8 | 1.3% → 0.7% |  17 → 9 | `visitReturnExpression`                       | `org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor`                  |
| -87.5% |    -7 | 0.6% → 0.1% |   8 → 1 | `Compile::disconnect_useless_nodes`           | `<unknown>`                                                            |
| -14.9% |    -7 | 3.7% → 3.0% | 47 → 40 | `GraphBuilder::invoke`                        | `<unknown>`                                                            |
| -17.9% |    -7 | 3.0% → 2.4% | 39 → 32 | `GraphBuilder::try_inline`                    | `<unknown>`                                                            |
| -46.7% |    -7 | 1.2% → 0.6% |  15 → 8 | `LinearScan::build_intervals`                 | `<unknown>`                                                            |
| -50.0% |    -7 | 1.1% → 0.5% |  14 → 7 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>`                                                            |

##### Compiler

|  Change | Delta |           % | Samples | Function                                      | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------- | ----------- |
|  -42.9% |    -9 | 1.6% → 0.9% | 21 → 12 | `PhaseLive::compute`                          | `<unknown>` |
|  -20.5% |    -8 | 3.0% → 2.4% | 39 → 31 | `GraphBuilder::try_inline_full`               | `<unknown>` |
|  -87.5% |    -7 | 0.6% → 0.1% |   8 → 1 | `Compile::disconnect_useless_nodes`           | `<unknown>` |
|  -14.9% |    -7 | 3.7% → 3.0% | 47 → 40 | `GraphBuilder::invoke`                        | `<unknown>` |
|  -17.9% |    -7 | 3.0% → 2.4% | 39 → 32 | `GraphBuilder::try_inline`                    | `<unknown>` |
|  -46.7% |    -7 | 1.2% → 0.6% |  15 → 8 | `LinearScan::build_intervals`                 | `<unknown>` |
|  -50.0% |    -7 | 1.1% → 0.5% |  14 → 7 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |
|  -11.7% |    -7 | 4.7% → 4.0% | 60 → 53 | `PhaseIterGVN::optimize`                      | `<unknown>` |
|  -11.5% |    -6 | 4.1% → 3.5% | 52 → 46 | `GraphBuilder::iterate_all_blocks`            | `<unknown>` |
|  -11.5% |    -6 | 4.1% → 3.5% | 52 → 46 | `GraphBuilder::iterate_bytecodes_for_block`   | `<unknown>` |
|  -60.0% |    -6 | 0.8% → 0.3% |  10 → 4 | `Matcher::Label_Root`                         | `<unknown>` |
|  -20.0% |    -6 | 2.3% → 1.8% | 30 → 24 | `PhaseChaitin::build_ifg_physical`            | `<unknown>` |
|  -10.7% |    -6 | 4.4% → 3.8% | 56 → 50 | `PhaseIterGVN::transform_old`                 | `<unknown>` |
|  -54.5% |    -6 | 0.9% → 0.4% |  11 → 5 | `PhaseRemoveUseless::PhaseRemoveUseless`      | `<unknown>` |
| removed |    -6 | 0.5% → 0.0% |   6 → 0 | `TypeInterfaces::make`                        | `<unknown>` |
|  -66.7% |    -6 | 0.7% → 0.2% |   9 → 3 | `ciTypeFlow::StateVector::apply_one_bytecode` | `<unknown>` |
|  -66.7% |    -6 | 0.7% → 0.2% |   9 → 3 | `ciTypeFlow::flow_block`                      | `<unknown>` |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `GraphBuilder::method_return`                 | `<unknown>` |
|  -45.5% |    -5 | 0.9% → 0.5% |  11 → 6 | `LIR_Assembler::process_debug_info`           | `<unknown>` |
|  -27.8% |    -5 | 1.4% → 1.0% | 18 → 13 | `Matcher::match_tree`                         | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                    | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------- | ----------- |
|  -41.7% |   -10 | 1.9% → 1.1% | 24 → 14 | `tlv_get_addr`                              | `<unknown>` |
|  -40.0% |    -8 | 1.6% → 0.9% | 20 → 12 | `InterpreterRuntime::resolve_invoke`        | `<unknown>` |
|  -42.1% |    -8 | 1.5% → 0.8% | 19 → 11 | `LinkResolver::resolve_invoke`              | `<unknown>` |
|  -12.3% |    -8 | 5.1% → 4.3% | 65 → 57 | `Parse::Parse`                              | `<unknown>` |
|  -12.3% |    -8 | 5.1% → 4.3% | 65 → 57 | `Parse::do_all_blocks`                      | `<unknown>` |
|  -12.3% |    -8 | 5.1% → 4.3% | 65 → 57 | `Parse::do_one_block`                       | `<unknown>` |
|  -12.3% |    -8 | 5.1% → 4.3% | 65 → 57 | `ParseGenerator::generate`                  | `<unknown>` |
|  -77.8% |    -7 | 0.7% → 0.2% |   9 → 2 | `_platform_memmove`                         | `<unknown>` |
|  -75.0% |    -6 | 0.6% → 0.2% |   8 → 2 | `ClassVerifier::verify_invoke_instructions` | `<unknown>` |
|  -23.1% |    -6 | 2.0% → 1.5% | 26 → 20 | `InterpreterRuntime::resolve_from_cache`    | `<unknown>` |
|  -37.5% |    -6 | 1.2% → 0.8% | 16 → 10 | `_platform_memset`                          | `<unknown>` |
|  -71.4% |    -5 | 0.5% → 0.2% |   7 → 2 | `ImmutableOopMapBuilder::build`             | `<unknown>` |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `CodeBlob::CodeBlob`                        | `<unknown>` |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `CompiledMethod::CompiledMethod`            | `<unknown>` |
|   -7.1% |    -4 | 4.4% → 3.9% | 56 → 52 | `IR::IR`                                    | `<unknown>` |
|   -7.1% |    -4 | 4.4% → 3.9% | 56 → 52 | `IRScope::IRScope`                          | `<unknown>` |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `ImmutableOopMapSet::build_from`            | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `JVM_Clone`                                 | `<unknown>` |
|  -30.8% |    -4 | 1.0% → 0.7% |  13 → 9 | `Monitor::wait`                             | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `Arena::Arealloc`                           | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function                                 | Location                                                                                |
| -----: | ----: | ----------: | ------: | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| -31.6% |   -12 | 3.0% → 2.0% | 38 → 26 | `acceptChildren`                         | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`                       |
| -25.8% |    -8 | 2.4% → 1.7% | 31 → 23 | `complete`                               | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                  |
| -25.8% |    -8 | 2.4% → 1.7% | 31 → 23 | `runCompletion`                          | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                  |
| -25.8% |    -8 | 2.4% → 1.7% | 31 → 23 | `runCompletionForCall`                   | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`                           |
| -47.1% |    -8 | 1.3% → 0.7% |  17 → 9 | `visitJump`                              | `org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor`                                   |
| -47.1% |    -8 | 1.3% → 0.7% |  17 → 9 | `visitReturnExpression`                  | `org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor`                                   |
| -10.3% |    -6 | 4.5% → 3.9% | 58 → 52 | `accept`                                 | `org.jetbrains.kotlin.fir.declarations.FirFile`                                         |
| -20.7% |    -6 | 2.3% → 1.7% | 29 → 23 | `accept`                                 | `org.jetbrains.kotlin.fir.expressions.FirBlock`                                         |
| -40.0% |    -6 | 1.2% → 0.7% |  15 → 9 | `acceptChildren`                         | `org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl`                     |
| -60.0% |    -6 | 0.8% → 0.3% |  10 → 4 | `check`                                  | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArguments`                          |
| -13.0% |    -6 | 3.6% → 3.0% | 46 → 40 | `checkElement`                           | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
| -75.0% |    -6 | 0.6% → 0.2% |   8 → 2 | `incorporate`                            | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintIncorporator`        |
| -46.2% |    -6 | 1.0% → 0.5% |  13 → 7 | `performTransformations`                 | `org.jetbrains.kotlin.codegen.optimization.OptimizationMethodVisitor`                   |
| -75.0% |    -6 | 0.6% → 0.2% |   8 → 2 | `processConstraints`                     | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`            |
| -75.0% |    -6 | 0.6% → 0.2% |   8 → 2 | `processConstraintsIgnoringForksData`    | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`            |
| -75.0% |    -6 | 0.6% → 0.2% |   8 → 2 | `processGivenConstraints`                | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`            |
| -60.0% |    -6 | 0.8% → 0.3% |  10 → 4 | `resolveArgument`                        | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArguments`                          |
| -60.0% |    -6 | 0.8% → 0.3% |  10 → 4 | `resolveArgumentExpression`              | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`               |
| -66.7% |    -6 | 0.7% → 0.2% |   9 → 3 | `resolvePlainExpressionArgument`         | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`               |
| -66.7% |    -6 | 0.7% → 0.2% |   9 → 3 | `resolvePlainExpressionArgument$default` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`               |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                         | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`           | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>`                                  | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `G1CMRootRegionScanTask::work`                                                                                   | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `G1ConcurrentMark::scan_root_region`                                                                             | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `G1ParEvacuateFollowersClosure::offer_termination`                                                               | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `void G1ScanCardClosure::do_oop_work<narrowOop>`                                                                 | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `void OopOopIterateBoundedDispatch<G1ScanCardClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1BarrierSet::write_ref_array_pre`                                                                              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CMTask::drain_global_stack`                                                                                   | `<unknown>` |
|  -25.0% |    -1 | 0.3% → 0.2% |   4 → 3 | `G1CMTask::drain_local_queue`                                                                                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CMTask::make_reference_grey`                                                                                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CollectionCandidateList::remove`                                                                              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CollectionSet::finalize_old_part`                                                                             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CollectionSetCandidates::remove`                                                                              | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1ConcurrentMark::mark_in_bitmap`                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_partial_array`                                                                         | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1YoungCollector::pre_evacuate_collection_set`                                                                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`                                                         | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`          | `<unknown>` |

##### Standard library

|  Change | Delta |           % | Samples | Function                  | Location                                             |
| ------: | ----: | ----------: | ------: | ------------------------- | ---------------------------------------------------- |
|  -42.9% |    -6 | 1.1% → 0.6% |  14 → 8 | `checkNotNullParameter`   | `kotlin.jvm.internal.Intrinsics`                     |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `hash`                    | `java.util.HashMap`                                  |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `clone`                   | `java.lang.Object`                                   |
|  -66.7% |    -4 | 0.5% → 0.2% |   6 → 2 | `sanitizeStackTrace`      | `kotlin.jvm.internal.Intrinsics`                     |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `defineClass`             | `java.lang.System$2`                                 |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `defineClass`             | `java.lang.invoke.MethodHandles$Lookup$ClassDefiner` |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `defineClass0`            | `java.lang.ClassLoader`                              |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `getNode`                 | `java.util.HashMap`                                  |
|  -23.1% |    -3 | 1.0% → 0.8% | 13 → 10 | `getValue`                | `kotlin.SynchronizedLazyImpl`                        |
|  -50.0% |    -3 | 0.5% → 0.2% |   6 → 3 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics`                     |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `toByteArray`             | `java.io.ByteArrayOutputStream`                      |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `acquireMethodAccessor`   | `java.lang.reflect.Method`                           |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `add`                     | `java.util.HashSet`                                  |
|  -28.6% |    -2 | 0.5% → 0.4% |   7 → 5 | `buildCallSite`           | `java.lang.invoke.InnerClassLambdaMetafactory`       |
|  -40.0% |    -2 | 0.4% → 0.2% |   5 → 3 | `calcNext`                | `kotlin.sequences.FilteringSequence$iterator$1`      |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `containsKey`             | `java.util.HashMap`                                  |
|  -50.0% |    -2 | 0.3% → 0.2% |   4 → 2 | `copyOf`                  | `java.util.Arrays`                                   |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `copyOfRange`             | `java.util.Arrays`                                   |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `drop`                    | `kotlin.collections.CollectionsKt___CollectionsKt`   |
|  -50.0% |    -2 | 0.3% → 0.2% |   4 → 2 | `findConstructor`         | `java.lang.invoke.MethodHandles$Lookup`              |

##### JIT

| Change | Delta |           % | Samples | Function                 | Location    |
| -----: | ----: | ----------: | ------: | ------------------------ | ----------- |
| -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `I2C/C2I adapters(0xbb)` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                | Location    |
| -----: | ----: | -----: | --------: | --------------------- | ----------- |
|  +4.3% |   +37 | 100.0% | 854 → 891 | `thread_native_entry` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller         | Location    |
| -----: | ----: | -----: | --------: | -------------- | ----------- |
|  +4.3% |   +37 | 100.0% | 855 → 892 | `thread_start` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
|  +4.3% |   +37 | 100.0% | 854 → 891 | `_pthread_start` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +69.0% |   +29 | 100.0% | 42 → 71 | `Thread::call_run` | `<unknown>` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller              | Location    |
| ------: | ----: | -----: | ------: | ------------------- | ----------- |
| +178.6% |   +25 | 100.0% | 14 → 39 | `WorkerThread::run` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                              | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------- | ----------- |
|     new |   +13 |   0.0% → 43.3% |  0 → 13 | `G1ParScanThreadState::steal_and_trim_queue`                        | `<unknown>` |
| +100.0% |    +7 | 100.0% → 46.7% |  7 → 14 | `G1ScanHRForRegionClosure::scan_memregion`                          | `<unknown>` |
|     new |    +2 |    0.0% → 6.7% |   0 → 2 | `void G1ParCopyClosure<(G1Barrier)0, false>::do_oop_work<oopDesc*>` | `<unknown>` |
|     new |    +1 |    0.0% → 3.3% |   0 → 1 | `G1ParEvacuateFollowersClosure::do_void`                            | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
|  +6.3% |   +17 | 100.0% | 268 → 285 | `Compile::Compile` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |   +15 | 0.0% → 100.0% |  0 → 15 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +700.0% |   +14 | 100.0% |  2 → 16 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                         | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| +700.0% |   +14 | 100.0% |  2 → 16 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                               | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
| +27.9% |   +12 | 95.6% → 94.8% | 43 → 55 | `SystemDictionary::resolve_class_from_stream`        | `<unknown>` |
|    new |    +2 |   0.0% → 3.4% |   0 → 2 | `ClassLoader::load_class`                            | `<unknown>` |
| -50.0% |    -1 |   4.4% → 1.7% |   2 → 1 | `SystemDictionary::resolve_hidden_class_from_stream` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                     | Location    |
| -----: | ----: | -----: | --------: | -------------------------- | ----------- |
| +12.3% |   +13 | 100.0% | 106 → 119 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                           | Location    |
| -----: | ----: | -----: | --------: | -------------------------------- | ----------- |
| +12.3% |   +13 | 100.0% | 106 → 119 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                          | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| +275.0% |   +11 | 100.0% |  4 → 15 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
| +22.0% |   +13 | 48.8% → 54.5% | 59 → 72 | `Compile::Optimize`       | `<unknown>` |
|  -3.2% |    -2 | 51.2% → 45.5% | 62 → 60 | `Compile::optimize_loops` | `<unknown>` |

##### `collectCandidates` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Caller                      | Location                                                 |
| -----: | ----: | -----: | ------: | --------------------------- | -------------------------------------------------------- |
| +24.4% |   +11 | 100.0% | 45 → 56 | `collectCandidates$default` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `collectCandidates$default` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |             % | Samples | Caller                                                 | Location                                                 |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ | -------------------------------------------------------- |
| +17.9% |    +7 | 86.7% → 82.1% | 39 → 46 | `resolveCallAndSelectCandidate`                        | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |
| +66.7% |    +4 | 13.3% → 17.9% |  6 → 10 | `resolveVariableAccessAndSelectCandidateImpl$lambda$0` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `consumeCandidate` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`)

| Change | Delta |      % | Samples | Caller                     | Location                                                           |
| -----: | ----: | -----: | ------: | -------------------------- | ------------------------------------------------------------------ |
| +55.0% |   +11 | 100.0% | 20 → 31 | `consumeCandidate$default` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor` |

##### `consumeCandidate$default` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`)

|  Change | Delta |             % | Samples | Caller                          | Location                                                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
|  +64.3% |    +9 | 70.0% → 74.2% | 14 → 23 | `consumeCallableCandidate`      | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`                                                              |
|  +50.0% |    +3 | 30.0% → 29.0% |   6 → 9 | `invoke`                        | `org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel$processMembers$$inlined$processCandidates$1` |
| removed |    -1 |   5.0% → 0.0% |   1 → 0 | `processObjectsByName$lambda$0` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`                                                              |

##### `Compile::Optimize` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
|  +4.9% |   +10 | 100.0% | 205 → 215 | `Compile::Compile` | `<unknown>` |

##### `StoreNode::Ideal` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| +500.0% |    +5 | 33.3% → 46.2% |   1 → 6 | `PhaseGVN::transform_no_reclaim` | `<unknown>` |
| +250.0% |    +5 | 66.7% → 53.8% |   2 → 7 | `PhaseIterGVN::transform_old`    | `<unknown>` |

##### `GraphKit::access_store_at` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                | Location    |
| ------: | ----: | -------------: | ------: | --------------------- | ----------- |
| +800.0% |    +8 | 100.0% → 90.0% |   1 → 9 | `Parse::do_put_xxx`   | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `Parse::do_one_block` | `<unknown>` |

##### `InitializeNode::can_capture_store` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +450.0% |    +9 | 100.0% |  2 → 11 | `StoreNode::Ideal` | `<unknown>` |

##### `InitializeNode::detect_init_independence` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                              | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +450.0% |    +9 | 100.0% |  2 → 11 | `InitializeNode::can_capture_store` | `<unknown>` |

##### `DebugInformationRecorder::serialize_scope_values` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                          | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
| +350.0% |    +7 | 100.0% → 90.0% |   2 → 9 | `DebugInformationRecorder::create_scope_values` | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `DebugInformationRecorder::dump_object_pool`    | `<unknown>` |

##### `Type::hashcons` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------- |
|     new |    +4 | 0.0% → 22.2% |   0 → 4 | `TypeInstPtr::add_offset`      | `<unknown>` |
|     new |    +2 | 0.0% → 11.1% |   0 → 2 | `AddPNode::Identity`           | `<unknown>` |
| removed |    -2 | 20.0% → 0.0% |   2 → 0 | `TypeAryPtr::cast_to_ptr_type` | `<unknown>` |
|     new |    +2 | 0.0% → 11.1% |   0 → 2 | `TypeAryPtr::xmeet_helper`     | `<unknown>` |
|     new |    +2 | 0.0% → 11.1% |   0 → 2 | `TypeFunc::make`               | `<unknown>` |

##### `Compilation::emit_code_epilog` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------- | ----------- |
| +116.7% |    +7 | 100.0% |  6 → 13 | `Compilation::emit_code_body` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                       | Location    |
| -----: | ----: | -----: | --------: | ---------------------------- | ----------- |
|  +1.3% |    +7 | 100.0% | 554 → 561 | `C2Compiler::compile_method` | `<unknown>` |

##### `DebugInformationRecorder::create_scope_values` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------- | ----------- |
| +250.0% |    +5 | 100.0% → 77.8% |   2 → 7 | `IRScopeDebugInfo::record_debug_info` | `<unknown>` |
|     new |    +2 |   0.0% → 22.2% |   0 → 2 | `PhaseOutput::Process_OopMap_Node`    | `<unknown>` |

##### `LIR_Assembler::emit_slow_case_stubs` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                          | Location    |
| ------: | ----: | -----: | ------: | ------------------------------- | ----------- |
| +140.0% |    +7 | 100.0% |  5 → 12 | `Compilation::emit_code_epilog` | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +31.8% |    +7 | 100.0% | 22 → 29 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +77.8% |    +7 | 100.0% |  9 → 16 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                     | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------------ | ----------- |
|  +1.1% |    +6 | 100.0% | 555 → 561 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compilation::emit_code_body` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +14.3% |    +6 | 100.0% | 42 → 48 | `Compilation::compile_java_method` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------- | ----------- |
|  +0.8% |    +6 | 100.0% | 793 → 799 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `ClassFileParser::parse_constant_pool` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| +41.7% |   +10 | 100.0% | 24 → 34 | `ClassFileParser::parse_stream` | `<unknown>` |

##### `ClassFileParser::parse_constant_pool_entries` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                 | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| +47.6% |   +10 | 100.0% | 21 → 31 | `ClassFileParser::parse_constant_pool` | `<unknown>` |

##### `Parse::do_put_xxx` (`<unknown>`)

|   Change | Delta |      % | Samples | Caller                   | Location    |
| -------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +1000.0% |   +10 | 100.0% |  1 → 11 | `Parse::do_field_access` | `<unknown>` |

##### `BarrierSetC2::store_at` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                      | Location    |
| ------: | ----: | -----: | ------: | --------------------------- | ----------- |
| +900.0% |    +9 | 100.0% |  1 → 10 | `GraphKit::access_store_at` | `<unknown>` |

##### `ClassFileParser::parse_stream` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +23.1% |    +9 | 100.0% | 39 → 48 | `ClassFileParser::ClassFileParser` | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
| +18.8% |    +9 | 100.0% | 48 → 57 | `jvm_define_class_common` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|  +71.4% |    +5 | 87.5% → 75.0% |  7 → 12 | `DebugInformationRecorder::describe_scope`         | `<unknown>` |
| +300.0% |    +3 | 12.5% → 25.0% |   1 → 4 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                    | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------- | ----------- |
| +16.3% |    +8 | 100.0% | 49 → 57 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

| Change | Delta |      % | Samples | Caller         | Location                |
| -----: | ----: | -----: | ------: | -------------- | ----------------------- |
| +16.0% |    +8 | 100.0% | 50 → 58 | `defineClass1` | `java.lang.ClassLoader` |

##### `ModRefBarrierSetC2::store_at_resolved` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +800.0% |    +8 | 100.0% |   1 → 9 | `BarrierSetC2::store_at` | `<unknown>` |

##### `fwd_copy_again` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| +700.0% |    +7 | 50.0% → 80.0% |   1 → 8 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `ciMethod::ensure_method_data`                  | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                      | Location    |
| -----: | ----: | -----: | ------: | --------------------------- | ----------- |
| +16.3% |    +8 | 100.0% | 49 → 57 | `JVM_DefineClassWithSource` | `<unknown>` |

##### `ClassFileParser::ClassFileParser` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +16.7% |    +7 | 100.0% | 42 → 49 | `KlassFactory::create_from_stream` | `<unknown>` |

##### `Dict::Insert` (`<unknown>`)

| Change | Delta |      % | Samples | Caller           | Location    |
| -----: | ----: | -----: | ------: | ---------------- | ----------- |
| +77.8% |    +7 | 100.0% |  9 → 16 | `Type::hashcons` | `<unknown>` |

##### `resumeTask` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`)

| Change | Delta |      % | Samples | Caller     | Location                                                           |
| -----: | ----: | -----: | ------: | ---------- | ------------------------------------------------------------------ |
| +26.8% |   +11 | 100.0% | 41 → 52 | `runTasks` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |

##### `runResolver` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

| Change | Delta |      % | Samples | Caller                | Location                                                        |
| -----: | ----: | -----: | ------: | --------------------- | --------------------------------------------------------------- |
| +25.6% |   +11 | 100.0% | 43 → 54 | `runResolver`         | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |
| +25.6% |   +11 | 100.0% | 43 → 54 | `runResolver$default` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |

##### `runResolver$default` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

| Change | Delta |      % | Samples | Caller              | Location                                                 |
| -----: | ----: | -----: | ------: | ------------------- | -------------------------------------------------------- |
| +25.0% |   +11 | 100.0% | 44 → 55 | `collectCandidates` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `runTasks` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`)

| Change | Delta |      % | Samples | Caller        | Location                                                        |
| -----: | ----: | -----: | ------: | ------------- | --------------------------------------------------------------- |
| +26.8% |   +11 | 100.0% | 41 → 52 | `runResolver` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |

##### `loadClass` (`org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`)

| Change | Delta |             % | Samples | Caller                                  | Location                                                                      |
| -----: | ----: | ------------: | ------: | --------------------------------------- | ----------------------------------------------------------------------------- |
| +18.2% |   +10 |        100.0% | 55 → 65 | `loadClass`                             | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                      |
| +66.7% |    +4 | 10.9% → 15.4% |  6 → 10 | `defineClass1`                          | `java.lang.ClassLoader`                                                       |
|    new |    +2 |   0.0% → 3.1% |   0 → 2 | `<clinit>`                              | `org.jetbrains.kotlin.fir.analysis.checkers.CommonDeclarationCheckers`        |
|    new |    +2 |   0.0% → 3.1% |   0 → 2 | `convertToIrAndActualizeForJvm-_I1IR-w` | `org.jetbrains.kotlin.cli.jvm.compiler.legacy.pipeline.JvmCompilerPipelineKt` |
|    new |    +1 |   0.0% → 1.5% |   0 → 1 | `<clinit>`                              | `com.intellij.openapi.diagnostic.Logger`                                      |

##### `processFunctionsAndConstructorsByName` (`org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`)

| Change | Delta |             % | Samples | Caller                            | Location                                                                             |
| -----: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------------------------------------ |
| +40.0% |    +8 | 74.1% → 75.7% | 20 → 28 | `processFunctionsByName`          | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`                  |
| +28.6% |    +2 | 25.9% → 24.3% |   7 → 9 | `processFunctionsByName$lambda$0` | `org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel` |

##### `consumeCallableCandidate` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

|  Change | Delta |             % | Samples | Caller                             | Location                                                            |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ------------------------------------------------------------------- |
|  +61.5% |    +8 | 92.9% → 91.3% | 13 → 21 | `processFunctionsByName$lambda$0`  | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |
| +100.0% |    +1 |   7.1% → 8.7% |   1 → 2 | `processPropertiesByName$lambda$0` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |

##### `handleLevel` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelHandler`)

| Change | Delta |      % | Samples | Caller         | Location                                                               |
| -----: | ----: | -----: | ------: | -------------- | ---------------------------------------------------------------------- |
| +23.7% |    +9 | 100.0% | 38 → 47 | `processLevel` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |

##### `consumeCandidate` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector`)

| Change | Delta |      % | Samples | Caller             | Location                                                           |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------------------ |
| +40.0% |    +8 | 100.0% | 20 → 28 | `consumeCandidate` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor` |

##### `invoke` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel$$Lambda`)

|  Change | Delta |             % | Samples | Caller                           | Location                                                                                                                     |
| ------: | ----: | ------------: | ------: | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
|     new |    +3 |  0.0% → 13.0% |   0 → 3 | `processFunctionsByName`         | `org.jetbrains.kotlin.fir.scopes.impl.FirAbstractImportingScope`                                                             |
| +100.0% |    +2 | 13.3% → 17.4% |   2 → 4 | `processConstructors$lambda$0$0` | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`                                                             |
|  +40.0% |    +2 | 33.3% → 30.4% |   5 → 7 | `processSymbolsByName$lambda$0`  | `org.jetbrains.kotlin.fir.scopes.impl.FirDefaultStarImportingScope`                                                          |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `invoke`                         | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel$processObjectsByName$$inlined$processClassifiersByName$1` |
|  +16.7% |    +1 | 40.0% → 30.4% |   6 → 7 | `processFunctionsByName`         | `org.jetbrains.kotlin.fir.scopes.impl.FirPackageMemberScope`                                                                 |

##### `invoke` (`org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope$$Lambda`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                                                |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------------------------------------------------------------------- |
| +100.0% |    +3 | 60.0% → 46.2% |   3 → 6 | `processPropertiesByName`              | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope`    |
| +200.0% |    +2 | 20.0% → 23.1% |   1 → 3 | `processFunctionsByName`               | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope`    |
|     new |    +2 |  0.0% → 15.4% |   0 → 2 | `processFunctionsByName$lambda$0`      | `org.jetbrains.kotlin.fir.java.scopes.JavaClassMembersEnhancementScope` |
| +100.0% |    +1 | 20.0% → 15.4% |   1 → 2 | `processDeclaredConstructors$lambda$0` | `org.jetbrains.kotlin.fir.java.scopes.JavaClassMembersEnhancementScope` |

##### `mapSignature` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

|  Change | Delta |      % | Samples | Caller                 | Location                                                         |
| ------: | ----: | -----: | ------: | ---------------------- | ---------------------------------------------------------------- |
| +266.7% |    +8 | 100.0% |  3 → 11 | `mapSignature$default` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `mapSignature$default` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

|  Change | Delta |              % | Samples | Caller                    | Location                                                         |
| ------: | ----: | -------------: | ------: | ------------------------- | ---------------------------------------------------------------- |
| +166.7% |    +5 | 100.0% → 72.7% |   3 → 8 | `mapSignatureWithGeneric` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |
|     new |    +3 |   0.0% → 27.3% |   0 → 3 | `mapSignatureSkipGeneric` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `processFunctionsByName` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

| Change | Delta |      % | Samples | Caller        | Location                                                         |
| -----: | ----: | -----: | ------: | ------------- | ---------------------------------------------------------------- |
| +40.0% |    +8 | 100.0% | 20 → 28 | `handleLevel` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelHandler` |

##### `processFunctionsByName$lambda$0` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

| Change | Delta |      % | Samples | Caller   | Location                                                                    |
| -----: | ----: | -----: | ------: | -------- | --------------------------------------------------------------------------- |
| +61.5% |    +8 | 100.0% | 13 → 21 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel$$Lambda` |

##### `resolveCallAndSelectCandidate$default` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Caller                                                       | Location                                                                                      |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| +20.5% |    +8 | 100.0% | 39 → 47 | `transformFunctionCallInternal$org_jetbrains_kotlin_resolve` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                            | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------- | ----------- |
| +300.0% |    +6 | 100.0% → 88.9% |   2 → 8 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |
|     new |    +1 |   0.0% → 11.1% |   0 → 1 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |

##### `G1CodeBlobClosure::do_code_blob` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                        | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1ScanAndCountCodeBlobClosure::do_code_blob` | `<unknown>` |

##### `G1CodeRootSet::nmethods_do` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1ScanCodeRootsClosure::do_heap_region` | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                     | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1RemSet::scan_collection_set_code_roots` | `<unknown>` |

##### `G1RemSet::scan_collection_set_code_roots` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1ScanAndCountCodeBlobClosure::do_code_blob` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                                                                                                  | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>` | `<unknown>` |

##### `G1ScanCodeRootsClosure::do_heap_region` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1CollectedHeap::par_iterate_regions_array` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| +66.7% |    +6 | 100.0% |  9 → 15 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +41.7% |    +5 | 100.0% | 12 → 17 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `WorkerThread::run` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                                                                          | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +40.0% |    +4 | 100.0% | 10 → 14 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `G1RebuildRSAndScrubTask::work` | `<unknown>` |

##### `G1CardSet::transfer_cards_in_howl` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `G1CardSet::add_to_howl` | `<unknown>` |

##### `defineClass1` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Caller        | Location                |
| -----: | ----: | -----: | ------: | ------------- | ----------------------- |
| +20.0% |   +10 | 100.0% | 50 → 60 | `defineClass` | `java.lang.ClassLoader` |

##### `loadClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Caller                       | Location                                                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------- | ------------------------------------------------------------------------------------------ |
|  +18.2% |   +10 | 96.5% → 97.0% | 55 → 65 | `loadClass`                  | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                                   |
|     new |    +2 |   0.0% → 3.0% |   0 → 2 | `defineClass1`               | `java.lang.ClassLoader`                                                                    |
| removed |    -1 |   1.8% → 0.0% |   1 → 0 | `configureScriptDefinitions` | `org.jetbrains.kotlin.scripting.compiler.plugin.ScriptingCompilerConfigurationExtensionKt` |
| removed |    -1 |   1.8% → 0.0% |   1 → 0 | `getDeclaredConstructors0`   | `java.lang.Class`                                                                          |
|     new |    +1 |   0.0% → 1.5% |   0 → 1 | `getDefault`                 | `org.jetbrains.kotlin.scripting.definitions.ScriptDefinition$Companion`                    |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|  Change | Delta |             % | Samples | Caller                  | Location                                                              |
| ------: | ----: | ------------: | ------: | ----------------------- | --------------------------------------------------------------------- |
|  +30.0% |   +12 | 87.0% → 92.9% | 40 → 52 | `resumeTask`            | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`    |
|  +26.1% |    +6 | 50.0% → 51.8% | 23 → 29 | `processCandidate`      | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `hasNext`               | `kotlin.sequences.SequenceBuilderIterator`                            |
| removed |    -1 |   2.2% → 0.0% |   1 → 0 | `resumeCancellableWith` | `kotlinx.coroutines.internal.DispatchedContinuationKt`                |
| +100.0% |    +1 |   2.2% → 3.6% |   1 → 2 | `run`                   | `kotlinx.coroutines.DispatchedTask`                                   |

##### `defineClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Caller        | Location                                                 |
| ------: | ----: | ------------: | ------: | ------------- | -------------------------------------------------------- |
|  +13.5% |    +7 | 98.1% → 96.7% | 52 → 59 | `defineClass` | `java.lang.ClassLoader`                                  |
|  +13.5% |    +7 | 98.1% → 96.7% | 52 → 59 | `findClass`   | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
| +100.0% |    +1 |   1.9% → 3.3% |   1 → 2 | `defineClass` | `java.security.SecureClassLoader`                        |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|  Change | Delta |            % | Samples | Caller                                                 | Location                                                                           |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------ | ---------------------------------------------------------------------------------- |
|  +66.7% |    +4 |        66.7% |  6 → 10 | `resolveVariableAccessAndSelectCandidateImpl$lambda$1` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                           |
|     new |    +2 | 0.0% → 13.3% |   0 → 2 | `getSystem`                                            | `org.jetbrains.kotlin.fir.resolve.calls.candidate.Candidate`                       |
|     new |    +1 |  0.0% → 6.7% |   0 → 1 | `approximateParametrizedType$lambda$1`                 | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                              |
|  -50.0% |    -1 | 22.2% → 6.7% |   2 → 1 | `getClassifierResolverResult`                          | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.PlainJavaClassifierType` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `getFirValueParameter`                                 | `org.jetbrains.kotlin.fir.lightTree.fir.ValueParameter`                            |

##### `compileToBytecode` (`java.lang.invoke.LambdaForm`)

|  Change | Delta |      % | Samples | Caller                   | Location                              |
| ------: | ----: | -----: | ------: | ------------------------ | ------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `makePreparedLambdaForm` | `java.lang.invoke.DirectMethodHandle` |

##### `generateCustomizedCode` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |      % | Samples | Caller              | Location                      |
| ------: | ----: | -----: | ------: | ------------------- | ----------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `compileToBytecode` | `java.lang.invoke.LambdaForm` |

##### `putVal` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller | Location            |
| -----: | ----: | ------------: | ------: | ------ | ------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `put`  | `java.util.HashMap` |

##### `<init>` (`java.io.ByteArrayOutputStream`)

| Change | Delta |             % | Samples | Caller                   | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `apply` (`java.lang.reflect.Proxy$$Lambda.0x000000d801051c10`)

|  Change | Delta |      % | Samples | Caller | Location                                                |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `get`  | `jdk.internal.loader.AbstractClassLoaderValue$Memoizer` |

##### `computeIfAbsent` (`jdk.internal.loader.AbstractClassLoaderValue`)

|  Change | Delta |      % | Samples | Caller                | Location                  |
| ------: | ----: | -----: | ------: | --------------------- | ------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `getProxyConstructor` | `java.lang.reflect.Proxy` |

##### `concat` (`java.lang.String`)

| Change | Delta |             % | Samples | Caller      | Location                                                 |
| -----: | ----: | ------------: | ------: | ----------- | -------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `findClass` | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `findBootstrapClass` (`java.lang.ClassLoader`)

|  Change | Delta |      % | Samples | Caller                     | Location                |
| ------: | ----: | -----: | ------: | -------------------------- | ----------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `findBootstrapClassOrNull` | `java.lang.ClassLoader` |

##### `findBootstrapClassOrNull` (`java.lang.ClassLoader`)

|  Change | Delta |      % | Samples | Caller      | Location                |
| ------: | ----: | -----: | ------: | ----------- | ----------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `loadClass` | `java.lang.ClassLoader` |

##### `generateCustomizedCodeBytes` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |             % | Samples | Caller                   | Location                                    |
| -----: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `generateCustomizedCode` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `get` (`jdk.internal.loader.AbstractClassLoaderValue$Memoizer`)

|  Change | Delta |      % | Samples | Caller            | Location                                       |
| ------: | ----: | -----: | ------: | ----------------- | ---------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `computeIfAbsent` | `jdk.internal.loader.AbstractClassLoaderValue` |

##### `getProxyConstructor` (`java.lang.reflect.Proxy`)

|  Change | Delta |      % | Samples | Caller             | Location                  |
| ------: | ----: | -----: | ------: | ------------------ | ------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `newProxyInstance` | `java.lang.reflect.Proxy` |

##### `implRead` (`java.io.BufferedInputStream`)

| Change | Delta |             % | Samples | Caller | Location                      |
| -----: | ----: | ------------: | ------: | ------ | ----------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `read` | `java.io.BufferedInputStream` |

##### `intern` (`jdk.internal.util.ReferencedKeyMap`)

| Change | Delta |             % | Samples | Caller   | Location                             |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `intern` | `jdk.internal.util.ReferencedKeySet` |

##### `intern` (`jdk.internal.util.ReferencedKeySet`)

| Change | Delta |             % | Samples | Caller     | Location                      |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `makeImpl` | `java.lang.invoke.MethodType` |

##### `I2C/C2I adapters` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                             | Location                                                                      |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ----------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `<init>`                           | `java.lang.invoke.InnerClassLambdaMetafactory`                                |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `enqueueResolveTasksForNoReceiver` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `run`                              | `sun.invoke.util.VerifyAccess$1`                                              |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `visitFunctionCall`                | `org.jetbrains.kotlin.fir.visitors.FirVisitorVoid`                            |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                                 |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------------- |
|     new |    +2 | 0.0% → 100.0% |   0 → 2 | `<init>` | `java.io.ByteArrayOutputStream`          |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `kotlin.collections.builders.MapBuilder` |

##### `acceptChildren` (`org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`)

|  Change | Delta |              % | Samples | Caller                | Location                                                                                           |
| ------: | ----: | -------------: | ------: | --------------------- | -------------------------------------------------------------------------------------------------- |
|  -27.8% |   -10 | 94.7% → 100.0% | 36 → 26 | `visitNestedElements` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`                  |
| removed |    -2 |    5.3% → 0.0% |   2 → 0 | `visitElement`        | `org.jetbrains.kotlin.fir.resolve.dfa.FirLocalVariableAssignmentAnalyzer$Companion$MiniCfgBuilder` |

##### `tlv_get_addr` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                               | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 8.3% → 0.0% |   2 → 0 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |
| removed |    -2 | 8.3% → 0.0% |   2 → 0 | `GraphBuilder::invoke`               | `<unknown>` |
| removed |    -2 | 8.3% → 0.0% |   2 → 0 | `TypeInstPtr::make`                  | `<unknown>` |
|     new |    +1 | 0.0% → 7.1% |   0 → 1 | `AddPNode::Identity`                 | `<unknown>` |
| removed |    -1 | 4.2% → 0.0% |   1 → 0 | `BlockBegin::try_merge`              | `<unknown>` |

##### `PhaseLive::compute` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -42.9% |    -9 | 100.0% | 21 → 12 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `GraphBuilder::try_inline_full` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -20.5% |    -8 | 100.0% | 39 → 31 | `GraphBuilder::try_inline` | `<unknown>` |

##### `InterpreterRuntime::resolve_invoke` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| -40.0% |    -8 | 100.0% | 20 → 12 | `InterpreterRuntime::resolve_from_cache` | `<unknown>` |

##### `LinkResolver::resolve_invoke` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                   | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------- | ----------- |
|  -38.9% |    -7 | 94.7% → 100.0% | 18 → 11 | `InterpreterRuntime::resolve_invoke`     | `<unknown>` |
| removed |    -1 |    5.3% → 0.0% |   1 → 0 | `SharedRuntime::find_callee_info_helper` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -12.3% |    -8 | 100.0% | 65 → 57 | `ParseGenerator::generate` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

| Change | Delta |      % | Samples | Caller         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| -12.3% |    -8 | 100.0% | 65 → 57 | `Parse::Parse` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location    |
| -----: | ----: | -----: | ------: | ---------------------- | ----------- |
| -12.3% |    -8 | 100.0% | 65 → 57 | `Parse::do_all_blocks` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|  -11.3% |    -7 | 95.4% → 96.5% | 62 → 55 | `Compile::Compile`                     | `<unknown>` |
|  +14.7% |    +5 | 52.3% → 68.4% | 34 → 39 | `PredictedCallGenerator::generate`     | `<unknown>` |
|   +6.5% |    +2 | 47.7% → 57.9% | 31 → 33 | `Parse::do_call`                       | `<unknown>` |
| removed |    -1 |   1.5% → 0.0% |   1 → 0 | `CallGenerator::do_late_inline_helper` | `<unknown>` |

##### `complete` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |      % | Samples | Caller                 | Location                                                      |
| -----: | ----: | -----: | ------: | ---------------------- | ------------------------------------------------------------- |
| -25.8% |    -8 | 100.0% | 31 → 23 | `runCompletionForCall` | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter` |

##### `runCompletion` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |      % | Samples | Caller     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| -25.8% |    -8 | 100.0% | 31 → 23 | `complete` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `runCompletionForCall` (`org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`)

| Change | Delta |      % | Samples | Caller         | Location                                                      |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------------- |
| -25.8% |    -8 | 100.0% | 31 → 23 | `completeCall` | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter` |

##### `visitJump` (`org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor`)

| Change | Delta |      % | Samples | Caller                  | Location                                              |
| -----: | ----: | -----: | ------: | ----------------------- | ----------------------------------------------------- |
| -47.1% |    -8 | 100.0% |  17 → 9 | `visitReturnExpression` | `org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor` |

##### `visitReturnExpression` (`org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor`)

| Change | Delta |      % | Samples | Caller   | Location                                                   |
| -----: | ----: | -----: | ------: | -------- | ---------------------------------------------------------- |
| -47.1% |    -8 | 100.0% |  17 → 9 | `accept` | `org.jetbrains.kotlin.fir.expressions.FirReturnExpression` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                   | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -5 |   62.5% → 0.0% |   5 → 0 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
|  -66.7% |    -2 | 37.5% → 100.0% |   3 → 1 | `PhaseCCP::transform`                    | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| -14.9% |    -7 | 100.0% | 47 → 40 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `GraphBuilder::try_inline` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                   | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------- | ----------- |
|  -17.9% |    -7 |      100.0% | 39 → 32 | `GraphBuilder::invoke`                   | `<unknown>` |
| removed |    -1 | 2.6% → 0.0% |   1 → 0 | `GraphBuilder::try_method_handle_inline` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| -46.7% |    -7 | 100.0% |  15 → 8 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `PhaseIdealLoop::get_late_ctrl_with_anti_dep` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                      | Location    |
| -----: | ----: | -------------: | ------: | ------------------------------------------- | ----------- |
| -57.1% |    -8 | 100.0% → 85.7% |  14 → 6 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |
|    new |    +1 |   0.0% → 14.3% |   0 → 1 | `PhaseIdealLoop::ctrl_of_use_out_of_loop`   | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|  -14.7% |    -5 | 56.7% → 54.7% | 34 → 29 | `Compile::Optimize`                        | `<unknown>` |
| removed |    -4 |   6.7% → 0.0% |   4 → 0 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |
| +100.0% |    +4 |  6.7% → 15.1% |   4 → 8 | `PhaseMacroExpand::expand_macro_nodes`     | `<unknown>` |
| removed |    -2 |   3.3% → 0.0% |   2 → 0 | `Compile::inline_incrementally_cleanup`    | `<unknown>` |
| +200.0% |    +2 |   1.7% → 5.7% |   1 → 3 | `Compile::remove_speculative_types`        | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| -34.3% |   -12 | 67.3% → 50.0% | 35 → 23 | `GraphBuilder::try_inline_full` | `<unknown>` |
| -11.5% |    -6 |        100.0% | 52 → 46 | `GraphBuilder::GraphBuilder`    | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -11.5% |    -6 | 100.0% | 52 → 46 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -60.0% |    -6 | 100.0% |  10 → 4 | `Matcher::match_tree` | `<unknown>` |
| -60.0% |    -3 |  50.0% |   5 → 2 | `Matcher::Label_Root` | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -20.0% |    -6 | 100.0% | 30 → 24 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

| Change | Delta |           % | Samples | Caller                   | Location    |
| -----: | ----: | ----------: | ------: | ------------------------ | ----------- |
| -10.7% |    -6 |      100.0% | 56 → 50 | `PhaseIterGVN::optimize` | `<unknown>` |
|    new |    +1 | 0.0% → 2.0% |   0 → 1 | `IfNode::Ideal_common`   | `<unknown>` |

##### `PhaseRemoveUseless::PhaseRemoveUseless` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
|  -77.8% |    -7 | 81.8% → 40.0% |   9 → 2 | `Compile::Compile`                      | `<unknown>` |
| +200.0% |    +2 |  9.1% → 60.0% |   1 → 3 | `PhaseRenumberLive::PhaseRenumberLive`  | `<unknown>` |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `Compile::inline_incrementally_cleanup` | `<unknown>` |

##### `TypeInterfaces::make` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
| removed |    -4 | 66.7% → 0.0% |   4 → 0 | `TypePtr::interfaces`               | `<unknown>` |
| removed |    -2 | 33.3% → 0.0% |   2 → 0 | `TypeInterfaces::intersection_with` | `<unknown>` |

##### `ciTypeFlow::StateVector::apply_one_bytecode` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| -66.7% |    -6 | 100.0% |   9 → 3 | `ciTypeFlow::flow_block` | `<unknown>` |

##### `ciTypeFlow::flow_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                      | Location    |
| -----: | ----: | -----: | ------: | --------------------------- | ----------- |
| -66.7% |    -6 | 100.0% |   9 → 3 | `ciTypeFlow::df_flow_types` | `<unknown>` |

##### `GraphBuilder::method_return` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `LIR_Assembler::process_debug_info` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                         | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------ | ----------- |
|  -40.0% |    -4 | 90.9% → 100.0% |  10 → 6 | `LIR_Assembler::emit_lir_list` | `<unknown>` |
| removed |    -1 |    9.1% → 0.0% |   1 → 0 | `LIR_Assembler::emit_code`     | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                | Location    |
| ------: | ----: | -------------: | ------: | --------------------- | ----------- |
|  -23.5% |    -4 | 94.4% → 100.0% | 17 → 13 | `Matcher::xform`      | `<unknown>` |
| removed |    -1 |    5.6% → 0.0% |   1 → 0 | `Matcher::match_sfpt` | `<unknown>` |

##### `_platform_memmove` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                    | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------- | ----------- |
| removed |    -2 | 22.2% → 0.0% |   2 → 0 | `PhaseIdealLoop::set_idom`                | `<unknown>` |
| removed |    -2 | 22.2% → 0.0% |   2 → 0 | `PhaseOutput::Output`                     | `<unknown>` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `Node_Array::grow`                        | `<unknown>` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `Type::Initialize`                        | `<unknown>` |

##### `ClassVerifier::verify_invoke_instructions` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                         | Location    |
| -----: | ----: | -----: | ------: | ------------------------------ | ----------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `ClassVerifier::verify_method` | `<unknown>` |

##### `InterpreterRuntime::resolve_from_cache` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller     | Location                                                                                             |
| ------: | ----: | ----------: | ------: | ---------- | ---------------------------------------------------------------------------------------------------- |
| removed |    -2 | 7.7% → 0.0% |   2 → 0 | `<clinit>` | `org.jetbrains.kotlin.fir.analysis.checkers.CommonDeclarationCheckers`                               |
| removed |    -1 | 3.8% → 0.0% |   1 → 0 | `$values`  | `org.jetbrains.kotlin.config.LanguageFeature`                                                        |
|     new |    +1 | 0.0% → 5.0% |   0 → 1 | `<clinit>` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirEqualityCompatibilityChecker$WhenMappings` |
|     new |    +1 | 0.0% → 5.0% |   0 → 1 | `<clinit>` | `org.jetbrains.kotlin.fir.analysis.diagnostics.FirErrors`                                            |
|     new |    +1 | 0.0% → 5.0% |   0 → 1 | `<clinit>` | `org.jetbrains.kotlin.types.expressions.OperatorConventions`                                         |

##### `_platform_memset` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                           | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------ | ----------- |
| removed |    -2 | 12.5% → 0.0% |   2 → 0 | `ConNode::make`                                  | `<unknown>` |
| removed |    -2 | 12.5% → 0.0% |   2 → 0 | `GraphBuilder::append_with_bci`                  | `<unknown>` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `BlockListBuilder::make_block_at`                | `<unknown>` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `Compile::Compile`                               | `<unknown>` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `ComputeLinearScanOrder::ComputeLinearScanOrder` | `<unknown>` |

##### `ImmutableOopMapBuilder::build` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `ImmutableOopMapSet::build_from` | `<unknown>` |

##### `CodeBlob::CodeBlob` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `CompiledMethod::CompiledMethod` | `<unknown>` |

##### `CompiledMethod::CompiledMethod` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `nmethod::nmethod` | `<unknown>` |

##### `IR::IR` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
|  -7.1% |    -4 | 100.0% | 56 → 52 | `Compilation::build_hir` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

| Change | Delta |      % | Samples | Caller   | Location    |
| -----: | ----: | -----: | ------: | -------- | ----------- |
|  -7.1% |    -4 | 100.0% | 56 → 52 | `IR::IR` | `<unknown>` |

##### `ImmutableOopMapSet::build_from` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `CodeBlob::CodeBlob` | `<unknown>` |

##### `JVM_Clone` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller  | Location           |
| ------: | ----: | ------------: | ------: | ------- | ------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `clone` | `java.lang.Object` |

##### `Monitor::wait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -30.8% |    -4 | 100.0% |  13 → 9 | `CompileQueue::get` | `<unknown>` |

##### `Arena::Arealloc` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                 | Location    |
| ------: | ----: | -----------: | ------: | ---------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `Node::add_req`        | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `Parse::throw_to_exit` | `<unknown>` |

##### `accept` (`org.jetbrains.kotlin.fir.declarations.FirFile`)

|  Change | Delta |             % | Samples | Caller               | Location                                                                                |
| ------: | ----: | ------------: | ------: | -------------------- | --------------------------------------------------------------------------------------- |
|  -10.9% |    -5 | 79.3% → 78.8% | 46 → 41 | `collectDiagnostics` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollector`              |
| removed |    -2 |   3.4% → 0.0% |   2 → 0 | `checkElement`       | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
|  -50.0% |    -1 |   3.4% → 1.9% |   2 → 1 | `transformFile`      | `org.jetbrains.kotlin.fir.resolve.transformers.FirSupertypeResolverTransformer`         |

##### `accept` (`org.jetbrains.kotlin.fir.expressions.FirBlock`)

|  Change | Delta |              % | Samples | Caller           | Location                                                                      |
| ------: | ----: | -------------: | ------: | ---------------- | ----------------------------------------------------------------------------- |
|  -17.9% |    -5 | 96.6% → 100.0% | 28 → 23 | `acceptChildren` | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`             |
|  -37.5% |    -3 |  27.6% → 21.7% |   8 → 5 | `acceptChildren` | `org.jetbrains.kotlin.fir.expressions.impl.FirRegularWhenBranch`              |
|  -40.0% |    -2 |  17.2% → 13.0% |   5 → 3 | `acceptChildren` | `org.jetbrains.kotlin.fir.expressions.impl.FirWhileLoopImpl`                  |
|  +11.1% |    +1 |  31.0% → 43.5% |  9 → 10 | `acceptChildren` | `org.jetbrains.kotlin.fir.expressions.impl.FirBlockImpl`                      |
| removed |    -1 |    3.4% → 0.0% |   1 → 0 | `check`          | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirUnusedCheckerBase` |

##### `acceptChildren` (`org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl`)

|  Change | Delta |              % | Samples | Caller                | Location                                                                                       |
| ------: | ----: | -------------: | ------: | --------------------- | ---------------------------------------------------------------------------------------------- |
|  -35.7% |    -5 | 93.3% → 100.0% |  14 → 9 | `visitNestedElements` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`              |
| removed |    -1 |    6.7% → 0.0% |   1 → 0 | `visitElement`        | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirUnusedCheckerBase$UsageVisitorBase` |

##### `check` (`org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArguments`)

| Change | Delta |      % | Samples | Caller          | Location                                                                                 |
| -----: | ----: | -----: | ------: | --------------- | ---------------------------------------------------------------------------------------- |
| -60.0% |    -6 | 100.0% |  10 → 4 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1` |

##### `checkElement` (`org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor`)

|  Change | Delta |             % | Samples | Caller                     | Location                                                                          |
| ------: | ----: | ------------: | ------: | -------------------------- | --------------------------------------------------------------------------------- |
|  +38.5% |    +5 | 28.3% → 45.0% | 13 → 18 | `access$checkElement`      | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
|  -17.4% |    -4 | 50.0% → 47.5% | 23 → 19 | `visitElement`             | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
|  -66.7% |    -4 |  13.0% → 5.0% |   6 → 2 | `visitResolvedTypeRef`     | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
|  -66.7% |    -2 |   6.5% → 2.5% |   3 → 1 | `visitAnnotationContainer` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
| removed |    -1 |   2.2% → 0.0% |   1 → 0 | `visitTypeRef`             | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `incorporate` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintIncorporator`)

| Change | Delta |      % | Samples | Caller                    | Location                                                                     |
| -----: | ----: | -----: | ------: | ------------------------- | ---------------------------------------------------------------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `processGivenConstraints` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `performTransformations` (`org.jetbrains.kotlin.codegen.optimization.OptimizationMethodVisitor`)

| Change | Delta |      % | Samples | Caller     | Location                                                   |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------- |
| -46.2% |    -6 | 100.0% |  13 → 7 | `visitEnd` | `org.jetbrains.kotlin.codegen.TransformationMethodVisitor` |

##### `processConstraints` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

|  Change | Delta |              % | Samples | Caller                                  | Location                                                                     |
| ------: | ----: | -------------: | ------: | --------------------------------------- | ---------------------------------------------------------------------------- |
| removed |    -4 |   50.0% → 0.0% |   4 → 0 | `addEqualityConstraintAndIncorporateIt` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |
|  -50.0% |    -2 | 50.0% → 100.0% |   4 → 2 | `addSubTypeConstraintAndIncorporateIt`  | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `processConstraintsIgnoringForksData` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |      % | Samples | Caller               | Location                                                                     |
| -----: | ----: | -----: | ------: | -------------------- | ---------------------------------------------------------------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `processConstraints` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `processGivenConstraints` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |      % | Samples | Caller                                | Location                                                                     |
| -----: | ----: | -----: | ------: | ------------------------------------- | ---------------------------------------------------------------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `processConstraintsIgnoringForksData` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `resolveArgument` (`org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArguments`)

| Change | Delta |      % | Samples | Caller  | Location                                                       |
| -----: | ----: | -----: | ------: | ------- | -------------------------------------------------------------- |
| -60.0% |    -6 | 100.0% |  10 → 4 | `check` | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArguments` |

##### `resolveArgumentExpression` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`)

|  Change | Delta |              % | Samples | Caller                                          | Location                                                                  |
| ------: | ----: | -------------: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------- |
|  -66.7% |    -6 |  90.0% → 75.0% |   9 → 3 | `resolveArgumentExpression`                     | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |
|  -55.6% |    -5 | 90.0% → 100.0% |   9 → 4 | `resolveArgumentExpression$default`             | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |
| removed |    -1 |   10.0% → 0.0% |   1 → 0 | `applyResultsOfAnalyzedLambdaToCandidateSystem` | `org.jetbrains.kotlin.fir.resolve.inference.PostponedArgumentsAnalyzer`   |

##### `resolvePlainExpressionArgument` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`)

| Change | Delta |      % | Samples | Caller                                   | Location                                                                  |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ------------------------------------------------------------------------- |
| -66.7% |    -6 | 100.0% |   9 → 3 | `resolvePlainExpressionArgument$default` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |

##### `resolvePlainExpressionArgument$default` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`)

| Change | Delta |      % | Samples | Caller                      | Location                                                                  |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------------------------------------------------------- |
| -66.7% |    -6 | 100.0% |   9 → 3 | `resolveArgumentExpression` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `G1ScanHRForRegionClosure::scan_memregion` | `<unknown>` |

##### `G1CMRootRegionScanTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `WorkerThread::run` | `<unknown>` |

##### `G1ConcurrentMark::scan_root_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `G1CMRootRegionScanTask::work` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `void G1ScanCardClosure::do_oop_work<narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                           | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `void OopOopIterateBoundedDispatch<G1ScanCardClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1ScanCardClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `G1BarrierSet::write_ref_array_pre` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `arrayof_oop_disjoint_arraycopy` | `<unknown>` |

##### `G1CMTask::drain_global_stack` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CMBitMap::iterate` | `<unknown>` |

##### `G1CMTask::drain_local_queue` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                      | Location    |
| -----: | ----: | ------------: | ------: | --------------------------- | ----------- |
| -50.0% |    -1 | 50.0% → 33.3% |   2 → 1 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CMTask::make_reference_grey` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1CollectionCandidateList::remove` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CollectionSetCandidates::remove` | `<unknown>` |

##### `G1CollectionSet::finalize_old_part` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1YoungCollector::pre_evacuate_collection_set` | `<unknown>` |

##### `G1CollectionSetCandidates::remove` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CollectionSet::finalize_old_part` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CMTask::make_reference_grey` | `<unknown>` |

##### `G1ParScanThreadState::do_partial_array` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |

##### `G1YoungCollector::pre_evacuate_collection_set` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1YoungCollector::collect` | `<unknown>` |

##### `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_partial_array` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ConcurrentMark::scan_root_region` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |            % | Samples | Caller                              | Location                                                                         |
| ------: | ----: | -----------: | ------: | ----------------------------------- | -------------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `<init>`                            | `org.jetbrains.kotlin.cli.jvm.index.JvmDependenciesIndexImpl$ClassSearchRequest` |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `<init>`                            | `org.jetbrains.kotlin.fir.declarations.impl.FirDeclarationStatusImpl`            |
| removed |    -1 |  7.1% → 0.0% |   1 → 0 | `computeExpandedTypeForInlineClass` | `org.jetbrains.kotlin.types.ExpandedTypeUtilsKt`                                 |
| removed |    -1 |  7.1% → 0.0% |   1 → 0 | `enqueueResolverTask`               | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`               |
| removed |    -1 |  7.1% → 0.0% |   1 → 0 | `filter`                            | `kotlin.sequences.SequencesKt___SequencesKt`                                     |

##### `hash` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Caller    | Location            |
| ------: | ----: | -----------: | ------: | --------- | ------------------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `put`     | `java.util.HashMap` |
| removed |    -2 | 40.0% → 0.0% |   2 → 0 | `getNode` | `java.util.HashMap` |

##### `clone` (`java.lang.Object`)

|  Change | Delta |            % | Samples | Caller        | Location                      |
| ------: | ----: | -----------: | ------: | ------------- | ----------------------------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `copyOf`      | `java.util.Arrays`            |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `clone`       | `java.lang.invoke.MemberName` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `copyOfRange` | `java.util.Arrays`            |

##### `sanitizeStackTrace` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |      % | Samples | Caller                    | Location                         |
| -----: | ----: | -----: | ------: | ------------------------- | -------------------------------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `defineClass` (`java.lang.System$2`)

| Change | Delta |      % | Samples | Caller        | Location                                             |
| -----: | ----: | -----: | ------: | ------------- | ---------------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `defineClass` | `java.lang.invoke.MethodHandles$Lookup$ClassDefiner` |

##### `defineClass` (`java.lang.invoke.MethodHandles$Lookup$ClassDefiner`)

|  Change | Delta |            % | Samples | Caller               | Location                                       |
| ------: | ----: | -----------: | ------: | -------------------- | ---------------------------------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `generateInnerClass` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `defineClass0` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Caller        | Location             |
| -----: | ----: | -----: | ------: | ------------- | -------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `defineClass` | `java.lang.System$2` |

##### `getNode` (`java.util.HashMap`)

|  Change | Delta |              % | Samples | Caller        | Location            |
| ------: | ----: | -------------: | ------: | ------------- | ------------------- |
| removed |    -2 |   50.0% → 0.0% |   2 → 0 | `containsKey` | `java.util.HashMap` |
|  -50.0% |    -1 | 50.0% → 100.0% |   2 → 1 | `get`         | `java.util.HashMap` |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|  Change | Delta |             % | Samples | Caller                               | Location                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ---------------------------------------------------------------- |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `getErrorTypeForCapturedTypeStub`    | `org.jetbrains.kotlin.fir.backend.Fir2IrTypeConverter`           |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `getExtensionFunctionTypeAnnotation` | `org.jetbrains.kotlin.fir.backend.Fir2IrBuiltinSymbolsContainer` |
|  -50.0% |    -1 | 15.4% → 10.0% |   2 → 1 | `getMyChildren`                      | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile`        |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `getPathUtilJar`                     | `org.jetbrains.kotlin.utils.PathUtil`                            |
|  -50.0% |    -1 | 15.4% → 10.0% |   2 → 1 | `getSuperTypeRefs`                   | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass`        |

##### `throwParameterIsNullNPE` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |      % | Samples | Caller                  | Location                         |
| -----: | ----: | -----: | ------: | ----------------------- | -------------------------------- |
| -50.0% |    -3 | 100.0% |   6 → 3 | `checkNotNullParameter` | `kotlin.jvm.internal.Intrinsics` |

##### `toByteArray` (`java.io.ByteArrayOutputStream`)

| Change | Delta |      % | Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | ------: | ------------------------ | ------------------------------------------------------ |
| -75.0% |    -3 | 100.0% |   4 → 1 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `acquireMethodAccessor` (`java.lang.reflect.Method`)

|  Change | Delta |             % | Samples | Caller   | Location                   |
| ------: | ----: | ------------: | ------: | -------- | -------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `invoke` | `java.lang.reflect.Method` |

##### `add` (`java.util.HashSet`)

|  Change | Delta |            % | Samples | Caller                            | Location                                                                  |
| ------: | ----: | -----------: | ------: | --------------------------------- | ------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `checkDuplicateNode`              | `org.jetbrains.kotlin.ir.validation.checkers.CheckTreeConsistencyVisitor` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `doProcessAllOverriddenCallables` | `org.jetbrains.kotlin.fir.scopes.FirTypeScopeKt`                          |

##### `buildCallSite` (`java.lang.invoke.InnerClassLambdaMetafactory`)

| Change | Delta |      % | Samples | Caller        | Location                             |
| -----: | ----: | -----: | ------: | ------------- | ------------------------------------ |
| -28.6% |    -2 | 100.0% |   7 → 5 | `metafactory` | `java.lang.invoke.LambdaMetafactory` |

##### `calcNext` (`kotlin.sequences.FilteringSequence$iterator$1`)

| Change | Delta |      % | Samples | Caller    | Location                                        |
| -----: | ----: | -----: | ------: | --------- | ----------------------------------------------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `hasNext` | `kotlin.sequences.FilteringSequence$iterator$1` |

##### `containsKey` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Caller             | Location                                                                                            |
| ------: | ----: | -----------: | ------: | ------------------ | --------------------------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `contains`         | `java.util.LinkedHashMap$LinkedKeySet`                                                              |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `isMyTypeVariable` | `org.jetbrains.kotlin.resolve.calls.inference.components.TypeVariableDependencyInformationProvider` |

##### `copyOf` (`java.util.Arrays`)

| Change | Delta |             % | Samples | Caller        | Location                        |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------- |
| -66.7% |    -2 | 75.0% → 50.0% |   3 → 1 | `toByteArray` | `java.io.ByteArrayOutputStream` |

##### `copyOfRange` (`java.util.Arrays`)

|  Change | Delta |            % | Samples | Caller        | Location                                    |
| ------: | ----: | -----------: | ------: | ------------- | ------------------------------------------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `copyOfRange` | `java.util.Arrays`                          |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `copyOfRange` | `kotlin.collections.ArraysKt___ArraysJvmKt` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `newString`   | `java.lang.StringLatin1`                    |

##### `drop` (`kotlin.collections.CollectionsKt___CollectionsKt`)

|  Change | Delta |             % | Samples | Caller                | Location                                                                    |
| ------: | ----: | ------------: | ------: | --------------------- | --------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `capitalizeFirstWord` | `org.jetbrains.kotlin.util.capitalizeDecapitalize.CapitalizeDecapitalizeKt` |

##### `findConstructor` (`java.lang.invoke.MethodHandles$Lookup`)

| Change | Delta |      % | Samples | Caller          | Location                                       |
| -----: | ----: | -----: | ------: | --------------- | ---------------------------------------------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `buildCallSite` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                   | Location                                                                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `functionProto`          | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer`                                                                    |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `invoke`                 | `org.jetbrains.kotlin.backend.common.linkage.issues.SignatureClashDetector$$Lambda.0x00000003018cb2c0`                           |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `isEnabledByDefault`     | `org.jetbrains.kotlin.config.LanguageVersionSettingsKt`                                                                          |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `revert`                 | `org.jetbrains.kotlin.codegen.optimization.nullCheck.RedundantNullCheckMethodTransformer$TransformerPass$NullabilityAssumptions` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `toDeprecationsProvider` | `org.jetbrains.kotlin.fir.declarations.DeprecationAnnotationInfoPerUseSiteStorage`                                               |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Thread::call_run` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                          | Location    |
| ------: | ----: | ------------: | --------: | ------------------------------- | ----------- |
|  +69.0% |   +29 |   4.9% → 8.0% |   42 → 71 | `WorkerThread::run`             | `<unknown>` |
| +200.0% |    +4 |   0.2% → 0.7% |     2 → 6 | `VMThread::run`                 | `<unknown>` |
|     new |    +2 |   0.0% → 0.2% |     0 → 2 | `ConcurrentGCThread::run`       | `<unknown>` |
|   +0.1% |    +1 | 94.6% → 90.8% | 808 → 809 | `JavaThread::thread_main_inner` | `<unknown>` |
|  +50.0% |    +1 |   0.2% → 0.3% |     2 → 3 | `WatcherThread::run`            | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |     % |   Samples | Callee                | Location    |
| -----: | ----: | ----: | --------: | --------------------- | ----------- |
|  +4.3% |   +37 | 99.9% | 854 → 891 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
|  +4.3% |   +37 | 100.0% | 854 → 891 | `Thread::call_run` | `<unknown>` |

##### `thread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
|  +4.3% |   +37 | 100.0% | 855 → 892 | `_pthread_start` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| +178.6% |   +25 | 33.3% → 54.9% | 14 → 39 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |
|  +25.0% |    +4 | 38.1% → 28.2% | 16 → 20 | `G1RebuildRSAndScrubTask::work`   | `<unknown>` |
|  +20.0% |    +2 | 23.8% → 16.9% | 10 → 12 | `G1CMConcurrentMarkingTask::work` | `<unknown>` |
| removed |    -2 |   4.8% → 0.0% |   2 → 0 | `G1CMRootRegionScanTask::work`    | `<unknown>` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| +700.0% |   +14 | 14.3% → 41.0% |  2 → 16 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |
|     new |    +6 |  0.0% → 15.4% |   0 → 6 | `G1RemSet::scan_collection_set_code_roots`     | `<unknown>` |
|  +41.7% |    +5 | 85.7% → 43.6% | 12 → 17 | `G1EvacuateRegionsTask::scan_roots`            | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +275.0% |   +11 | 57.1% → 50.0% |  4 → 15 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
| +700.0% |    +7 | 14.3% → 26.7% |   1 → 8 | `fwd_copy_again`                                                                                                             | `<unknown>` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_partial_array`                                                                                     | `<unknown>` |
|     new |    +1 |   0.0% → 3.3% |   0 → 1 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| +14.7% |    +5 | 12.7% → 13.7% | 34 → 39 | `PhaseCFG::do_global_code_motion`    | `<unknown>` |
| +14.3% |    +5 | 13.1% → 14.0% | 35 → 40 | `PhaseOutput::Output`                | `<unknown>` |
| +10.5% |    +4 | 14.2% → 14.7% | 38 → 42 | `Matcher::match`                     | `<unknown>` |
| -66.7% |    -2 |   1.1% → 0.4% |   3 → 1 | `PhaseBlockLayout::PhaseBlockLayout` | `<unknown>` |
|    new |    +1 |   0.0% → 0.4% |   0 → 1 | `Matcher::init_spill_mask`           | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                                                                                    | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------- | ----------- |
|    new |   +13 | 0.0% → 86.7% |  0 → 13 | `G1ParScanThreadState::trim_queue_to_threshold`                                                           | `<unknown>` |
|    new |    +2 | 0.0% → 13.3% |   0 → 2 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                   | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| +700.0% |   +14 | 100.0% |  2 → 16 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|     new |   +15 |  0.0% → 93.8% |  0 → 15 | `G1ParScanThreadState::steal_and_trim_queue`       | `<unknown>` |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `G1ParEvacuateFollowersClosure::offer_termination` | `<unknown>` |
|     new |    +1 |   0.0% → 6.3% |   0 → 1 | `G1ParScanThreadState::trim_queue_to_threshold`    | `<unknown>` |

##### `KlassFactory::create_from_stream` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|  +16.7% |    +7 | 93.3% → 84.5% | 42 → 49 | `ClassFileParser::ClassFileParser`       | `<unknown>` |
| +200.0% |    +6 |  6.7% → 15.5% |   3 → 9 | `ClassFileParser::create_instance_klass` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee                               | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------ | ----------- |
| +12.3% |   +13 | 100.0% | 106 → 119 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                            | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------- | ----------- |
|  +77.8% |    +7 | 8.5% → 13.4% |  9 → 16 | `PhaseIdealLoop::Dominators`      | `<unknown>` |
|     new |    +3 |  0.0% → 2.5% |   0 → 3 | `IdealLoopTree::iteration_split`  | `<unknown>` |
| removed |    -3 |  2.8% → 0.0% |   3 → 0 | `IdealLoopTree::loop_predication` | `<unknown>` |
|  +60.0% |    +3 |  4.7% → 6.7% |   5 → 8 | `PhaseIdealLoop::build_loop_tree` | `<unknown>` |
| removed |    -2 |  1.9% → 0.0% |   2 → 0 | `CProjNode::is_CFG`               | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +300.0% |    +6 | 50.0% → 53.3% |   2 → 8 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                           | Location    |
| -----: | ----: | ------------: | --------: | -------------------------------- | ----------- |
| +12.3% |   +13 | 87.6% → 90.2% | 106 → 119 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
| -13.3% |    -2 |  12.4% → 9.8% |   15 → 13 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `collectCandidates` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

|  Change | Delta |             % | Samples | Callee                | Location                                                        |
| ------: | ----: | ------------: | ------: | --------------------- | --------------------------------------------------------------- |
|  +25.0% |   +11 | 97.8% → 98.2% | 44 → 55 | `runResolver$default` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |
| removed |    -1 |   2.2% → 0.0% |   1 → 0 | `loadClass`           | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`        |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `reduceCandidates`    | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`        |

##### `collectCandidates$default` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Callee              | Location                                                 |
| -----: | ----: | -----: | ------: | ------------------- | -------------------------------------------------------- |
| +24.4% |   +11 | 100.0% | 45 → 56 | `collectCandidates` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `consumeCandidate` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`)

| Change | Delta |              % | Samples | Callee             | Location                                                              |
| -----: | ----: | -------------: | ------: | ------------------ | --------------------------------------------------------------------- |
| +40.0% |    +8 | 100.0% → 90.3% | 20 → 28 | `consumeCandidate` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector` |
|    new |    +3 |    0.0% → 9.7% |   0 → 3 | `createCandidate`  | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateFactory`   |

##### `consumeCandidate$default` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`)

| Change | Delta |      % | Samples | Callee             | Location                                                           |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------------------ |
| +55.0% |   +11 | 100.0% | 20 → 31 | `consumeCandidate` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor` |

##### `Compile::Optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
|  +22.0% |   +13 | 28.8% → 33.5% | 59 → 72 | `PhaseIdealLoop::optimize`              | `<unknown>` |
| +140.0% |    +7 |   2.4% → 5.6% |  5 → 12 | `PhaseMacroExpand::expand_macro_nodes`  | `<unknown>` |
| +166.7% |    +5 |   1.5% → 3.7% |   3 → 8 | `ConnectionGraph::do_analysis`          | `<unknown>` |
|  -14.7% |    -5 | 16.6% → 13.5% | 34 → 29 | `PhaseIterGVN::optimize`                | `<unknown>` |
| removed |    -4 |   2.0% → 0.0% |   4 → 0 | `Compile::inline_incrementally_cleanup` | `<unknown>` |

##### `StoreNode::Ideal` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| +450.0% |    +9 | 66.7% → 84.6% |  2 → 11 | `InitializeNode::can_capture_store` | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `StorePNode::Opcode`                | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `Type::meet_helper`                 | `<unknown>` |

##### `GraphKit::access_store_at` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------ | ----------- |
| +900.0% |    +9 | 100.0% |  1 → 10 | `BarrierSetC2::store_at` | `<unknown>` |

##### `InitializeNode::can_capture_store` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                     | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| +450.0% |    +9 | 100.0% |  2 → 11 | `InitializeNode::detect_init_independence` | `<unknown>` |

##### `InitializeNode::detect_init_independence` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +450.0% |    +9 | 100.0% |  2 → 11 | `MemNode::all_controls_dominate` | `<unknown>` |

##### `DebugInformationRecorder::serialize_scope_values` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                                   | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +300.0% |    +3 | 50.0% → 40.0% |   1 → 4 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `Location::write_on`                                                                                                                                     | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `ObjectValue::write_on`                                                                                                                                  | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `_platform_memcmp`                                                                                                                                       | `<unknown>` |

##### `Type::hashcons` (`<unknown>`)

| Change | Delta |             % | Samples | Callee         | Location    |
| -----: | ----: | ------------: | ------: | -------------- | ----------- |
| +77.8% |    +7 | 90.0% → 88.9% |  9 → 16 | `Dict::Insert` | `<unknown>` |

##### `Compilation::emit_code_epilog` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| +140.0% |    +7 | 83.3% → 92.3% |  5 → 12 | `LIR_Assembler::emit_slow_case_stubs` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                                   | Location    |
| -----: | ----: | ------------: | --------: | ---------------------------------------- | ----------- |
|  +6.3% |   +17 | 48.4% → 50.8% | 268 → 285 | `Compile::Code_Gen`                      | `<unknown>` |
|  +4.9% |   +10 | 37.0% → 38.3% | 205 → 215 | `Compile::Optimize`                      | `<unknown>` |
| -11.3% |    -7 |  11.2% → 9.8% |   62 → 55 | `ParseGenerator::generate`               | `<unknown>` |
| -77.8% |    -7 |   1.6% → 0.4% |     9 → 2 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
| -75.0% |    -3 |   0.7% → 0.2% |     4 → 1 | `CallGenerator::for_inline`              | `<unknown>` |

##### `DebugInformationRecorder::create_scope_values` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                             | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------- | ----------- |
| +350.0% |    +7 | 100.0% |   2 → 9 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |

##### `LIR_Assembler::emit_slow_case_stubs` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|     new |    +5 |  0.0% → 41.7% |   0 → 5 | `ImplicitNullCheckStub::emit_code` | `<unknown>` |
|  +50.0% |    +2 | 80.0% → 50.0% |   4 → 6 | `CounterOverflowStub::emit_code`   | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `NewInstanceStub::emit_code`       | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `SimpleExceptionStub::emit_code`   | `<unknown>` |

##### `PhaseChaitin::Split` (`<unknown>`)

|  Change | Delta |           % | Samples | Callee                              | Location    |
| ------: | ----: | ----------: | ------: | ----------------------------------- | ----------- |
| removed |    -2 | 9.1% → 0.0% |   2 → 0 | `PhaseChaitin::split_DEF`           | `<unknown>` |
|     new |    +1 | 0.0% → 3.4% |   0 → 1 | `Matcher::int_pressure_limit`       | `<unknown>` |
|     new |    +1 | 0.0% → 3.4% |   0 → 1 | `Node::rematerialize`               | `<unknown>` |
|     new |    +1 | 0.0% → 3.4% |   0 → 1 | `PhaseChaitin::insert_proj`         | `<unknown>` |
|     new |    +1 | 0.0% → 3.4% |   0 → 1 | `PhaseChaitin::split_Rematerialize` | `<unknown>` |

##### `PhaseIdealLoop::Dominators` (`<unknown>`)

| Change | Delta |           % | Samples | Callee              | Location    |
| -----: | ----: | ----------: | ------: | ------------------- | ----------- |
|    new |    +1 | 0.0% → 6.3% |   0 → 1 | `Arena::grow`       | `<unknown>` |
|    new |    +1 | 0.0% → 6.3% |   0 → 1 | `CProjNode::is_CFG` | `<unknown>` |
|    new |    +1 | 0.0% → 6.3% |   0 → 1 | `Node::is_CFG`      | `<unknown>` |

##### `C2Compiler::compile_method` (`<unknown>`)

|  Change | Delta |              % |   Samples | Callee             | Location    |
| ------: | ----: | -------------: | --------: | ------------------ | ----------- |
|   +1.3% |    +7 | 99.8% → 100.0% | 554 → 561 | `Compile::Compile` | `<unknown>` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `Chunk::next_chop` | `<unknown>` |

##### `Compilation::emit_code_body` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| +116.7% |    +7 | 14.3% → 27.1% |  6 → 13 | `Compilation::emit_code_epilog` | `<unknown>` |
|   -2.8% |    -1 | 85.7% → 72.9% | 36 → 35 | `LIR_Assembler::emit_code`      | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                    | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------------------- | ----------- |
|   +1.1% |    +6 | 70.0% → 70.2% | 555 → 561 | `C2Compiler::compile_method`              | `<unknown>` |
|   +1.8% |    +4 | 28.8% → 29.0% | 228 → 232 | `Compiler::compile_method`                | `<unknown>` |
| removed |    -2 |   0.3% → 0.0% |     2 → 0 | `ciEnv::~ciEnv`                           | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `CompilationLog::log_compile`             | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `CompileBroker::update_compile_perf_data` | `<unknown>` |

##### `ClassFileParser::parse_constant_pool` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
|  +47.6% |   +10 | 87.5% → 91.2% | 21 → 31 | `ClassFileParser::parse_constant_pool_entries`  | `<unknown>` |
|     new |    +2 |   0.0% → 5.9% |   0 → 2 | `ClassFileParser::verify_legal_class_name`      | `<unknown>` |
| removed |    -1 |   4.2% → 0.0% |   1 → 0 | `ClassFileParser::verify_legal_field_signature` | `<unknown>` |
| removed |    -1 |   4.2% → 0.0% |   1 → 0 | `SymbolTable::lookup_only`                      | `<unknown>` |

##### `ClassFileParser::parse_constant_pool_entries` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
|  +25.0% |    +4 | 76.2% → 64.5% | 16 → 20 | `SymbolTable::lookup_only` | `<unknown>` |
|  +66.7% |    +2 | 14.3% → 16.1% |   3 → 5 | `SymbolTable::do_lookup`   | `<unknown>` |
|     new |    +2 |   0.0% → 6.5% |   0 → 2 | `SymbolTable::new_symbols` | `<unknown>` |
| +100.0% |    +2 |  9.5% → 12.9% |   2 → 4 | `UTF8::is_legal_utf8`      | `<unknown>` |

##### `Parse::do_put_xxx` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                           | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------- | ----------- |
| +800.0% |    +8 | 100.0% → 81.8% |   1 → 9 | `GraphKit::access_store_at`      | `<unknown>` |
|     new |    +2 |   0.0% → 18.2% |   0 → 2 | `PhaseGVN::transform_no_reclaim` | `<unknown>` |

##### `BarrierSetC2::store_at` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                  | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------- | ----------- |
| +800.0% |    +8 | 100.0% → 90.0% |   1 → 9 | `ModRefBarrierSetC2::store_at_resolved` | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `BarrierSetC2::store_at_resolved`       | `<unknown>` |

##### `ClassFileParser::parse_stream` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
|  +41.7% |   +10 | 61.5% → 70.8% | 24 → 34 | `ClassFileParser::parse_constant_pool`        | `<unknown>` |
|  +50.0% |    +4 | 20.5% → 25.0% |  8 → 12 | `ClassFileParser::parse_methods`              | `<unknown>` |
| removed |    -2 |   5.1% → 0.0% |   2 → 0 | `ClassFileParser::parse_fields`               | `<unknown>` |
|  -50.0% |    -1 |   5.1% → 2.1% |   2 → 1 | `ClassFileParser::parse_classfile_attributes` | `<unknown>` |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `ClassFileParser::parse_interfaces`           | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|  +27.9% |   +12 | 89.6% → 96.5% | 43 → 55 | `KlassFactory::create_from_stream`         | `<unknown>` |
|  -50.0% |    -2 |   8.3% → 3.5% |   4 → 2 | `SystemDictionary::define_instance_class`  | `<unknown>` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `SystemDictionary::is_system_class_loader` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

| Change | Delta |           % | Samples | Callee                                                                         | Location    |
| -----: | ----: | ----------: | ------: | ------------------------------------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 6.3% |   0 → 1 | `GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::expand_to` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
| +16.3% |    +8 | 100.0% | 49 → 57 | `jvm_define_class_common` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
|  +16.3% |    +8 | 98.0% → 98.3% | 49 → 57 | `JVM_DefineClassWithSource` | `<unknown>` |
|     new |    +1 |   0.0% → 1.7% |   0 → 1 | `_platform_memmove`         | `<unknown>` |
| removed |    -1 |   2.0% → 0.0% |   1 → 0 | `jni_GetByteArrayRegion`    | `<unknown>` |

##### `ModRefBarrierSetC2::store_at_resolved` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                            | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------- | ----------- |
| +400.0% |    +4 | 100.0% → 55.6% |   1 → 5 | `BarrierSetC2::store_at_resolved` | `<unknown>` |
|     new |    +3 |   0.0% → 33.3% |   0 → 3 | `G1BarrierSetC2::pre_barrier`     | `<unknown>` |
|     new |    +1 |   0.0% → 11.1% |   0 → 1 | `G1BarrierSetC2::post_barrier`    | `<unknown>` |

##### `jvm_define_class_common` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                        | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------------- | ----------- |
|  +18.8% |    +9 | 98.0% → 100.0% | 48 → 57 | `SystemDictionary::resolve_class_from_stream` | `<unknown>` |
| removed |    -1 |    2.0% → 0.0% |   1 → 0 | `SymbolTable::new_symbol`                     | `<unknown>` |

##### `ClassFileParser::ClassFileParser` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                        | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| +23.1% |    +9 | 92.9% → 98.0% | 39 → 48 | `ClassFileParser::parse_stream`               | `<unknown>` |
| -66.7% |    -2 |   7.1% → 2.0% |   3 → 1 | `ClassFileParser::post_process_parsed_stream` | `<unknown>` |

##### `Dict::Insert` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee           | Location    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------- |
| +200.0% |    +2 | 11.1% → 18.8% |   1 → 3 | `Dict::doubhash` | `<unknown>` |
|  +33.3% |    +2 | 66.7% → 50.0% |   6 → 8 | `Type::cmp`      | `<unknown>` |
|     new |    +1 |   0.0% → 6.3% |   0 → 1 | `Type::hash`     | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `Type::uhash`    | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `TypeAry::hash`  | `<unknown>` |

##### `resumeTask` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`)

|  Change | Delta |              % | Samples | Callee       | Location                                                             |
| ------: | ----: | -------------: | ------: | ------------ | -------------------------------------------------------------------- |
|  +30.0% |   +12 | 97.6% → 100.0% | 40 → 52 | `resumeWith` | `kotlin.coroutines.jvm.internal.BaseContinuationImpl`                |
| removed |    -1 |    2.4% → 0.0% |   1 → 0 | `invoke`     | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager$1` |

##### `runResolver` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

|  Change | Delta |             % | Samples | Callee                   | Location                                                           |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------------------------------ |
|  +25.6% |   +11 |        100.0% | 43 → 54 | `runResolver`            | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`    |
|  +26.8% |   +11 | 95.3% → 96.3% | 41 → 52 | `runTasks`               | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |
| +100.0% |    +1 |   2.3% → 3.7% |   1 → 2 | `enqueueResolutionTasks` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`    |

##### `runResolver$default` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

| Change | Delta |             % | Samples | Callee        | Location                                                        |
| -----: | ----: | ------------: | ------: | ------------- | --------------------------------------------------------------- |
| +25.6% |   +11 | 97.7% → 98.2% | 43 → 54 | `runResolver` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |

##### `runTasks` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`)

| Change | Delta |      % | Samples | Callee       | Location                                                           |
| -----: | ----: | -----: | ------: | ------------ | ------------------------------------------------------------------ |
| +26.8% |   +11 | 100.0% | 41 → 52 | `resumeTask` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |

##### `loadClass` (`org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`)

| Change | Delta |      % | Samples | Callee      | Location                                                 |
| -----: | ----: | -----: | ------: | ----------- | -------------------------------------------------------- |
| +18.2% |   +10 | 100.0% | 55 → 65 | `loadClass` | `java.lang.ClassLoader`                                  |
| +18.2% |   +10 | 100.0% | 55 → 65 | `loadClass` | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `processFunctionsAndConstructorsByName` (`org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`)

|  Change | Delta |             % | Samples | Callee                      | Location                                                               |
| ------: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------------------------------------- |
| +200.0% |    +4 |  7.4% → 16.2% |   2 → 6 | `processFunctionsByName`    | `org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope`       |
|  +75.0% |    +3 | 14.8% → 18.9% |   4 → 7 | `processConstructorsByName` | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`       |
|     new |    +3 |   0.0% → 8.1% |   0 → 3 | `processFunctionsByName`    | `org.jetbrains.kotlin.fir.scopes.impl.FirAbstractSimpleImportingScope` |
|  -40.0% |    -2 |  18.5% → 8.1% |   5 → 3 | `processFunctionsByName`    | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope`   |
|  +10.0% |    +1 | 37.0% → 29.7% | 10 → 11 | `processFunctionsByName`    | `org.jetbrains.kotlin.fir.scopes.impl.FirDefaultStarImportingScope`    |

##### `consumeCallableCandidate` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

| Change | Delta |      % | Samples | Callee                     | Location                                                           |
| -----: | ----: | -----: | ------: | -------------------------- | ------------------------------------------------------------------ |
| +64.3% |    +9 | 100.0% | 14 → 23 | `consumeCandidate$default` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor` |

##### `handleLevel` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelHandler`)

| Change | Delta |             % | Samples | Callee                    | Location                                                                             |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------------------------------------------------------------------ |
| +40.0% |    +8 | 52.6% → 59.6% | 20 → 28 | `processFunctionsByName`  | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`                  |
| +16.7% |    +1 | 15.8% → 14.9% |   6 → 7 | `processPropertiesByName` | `org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel` |

##### `consumeCandidate` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector`)

| Change | Delta |      % | Samples | Callee                     | Location                                                              |
| -----: | ----: | -----: | ------: | -------------------------- | --------------------------------------------------------------------- |
| +40.0% |    +8 | 100.0% | 20 → 28 | `processCandidate$default` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |

##### `invoke` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel$$Lambda`)

|  Change | Delta |             % | Samples | Callee                             | Location                                                            |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ------------------------------------------------------------------- |
|  +61.5% |    +8 | 86.7% → 91.3% | 13 → 21 | `processFunctionsByName$lambda$0`  | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `processObjectsByName$lambda$0`    | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |
| +100.0% |    +1 |   6.7% → 8.7% |   1 → 2 | `processPropertiesByName$lambda$0` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |

##### `invoke` (`org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope$$Lambda`)

|  Change | Delta |             % | Samples | Callee                                 | Location                                                         |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ---------------------------------------------------------------- |
| +400.0% |    +4 | 20.0% → 38.5% |   1 → 5 | `processFunctionsByName$lambda$0`      | `org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope` |
| +100.0% |    +3 | 60.0% → 46.2% |   3 → 6 | `processPropertiesByName$lambda$0`     | `org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope` |
| +100.0% |    +1 | 20.0% → 15.4% |   1 → 2 | `processDeclaredConstructors$lambda$0` | `org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope` |

##### `mapSignature` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

|  Change | Delta |             % | Samples | Callee                      | Location                                                         |
| ------: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------------------------------- |
|     new |    +4 |  0.0% → 36.4% |   0 → 4 | `writeFormalTypeParameters` | `org.jetbrains.kotlin.backend.jvm.mapping.IrTypeMapper`          |
| +150.0% |    +3 | 66.7% → 45.5% |   2 → 5 | `writeParameter`            | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |
|     new |    +1 |   0.0% → 9.1% |   0 → 1 | `getNonDispatchParameters`  | `org.jetbrains.kotlin.ir.util.IrUtilsKt`                         |
|     new |    +1 |   0.0% → 9.1% |   0 → 1 | `makeJvmMethodSignature`    | `org.jetbrains.kotlin.codegen.signature.JvmSignatureWriter`      |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `mapReturnType`             | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `mapSignature$default` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

|  Change | Delta |      % | Samples | Callee         | Location                                                         |
| ------: | ----: | -----: | ------: | -------------- | ---------------------------------------------------------------- |
| +266.7% |    +8 | 100.0% |  3 → 11 | `mapSignature` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `processFunctionsByName` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

| Change | Delta |      % | Samples | Callee                                  | Location                                                         |
| -----: | ----: | -----: | ------: | --------------------------------------- | ---------------------------------------------------------------- |
| +40.0% |    +8 | 100.0% | 20 → 28 | `processFunctionsAndConstructorsByName` | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt` |

##### `processFunctionsByName$lambda$0` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

| Change | Delta |      % | Samples | Callee                     | Location                                                            |
| -----: | ----: | -----: | ------: | -------------------------- | ------------------------------------------------------------------- |
| +61.5% |    +8 | 100.0% | 13 → 21 | `consumeCallableCandidate` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |

##### `resolveCallAndSelectCandidate$default` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |              % | Samples | Callee                          | Location                                                 |
| -----: | ----: | -------------: | ------: | ------------------------------- | -------------------------------------------------------- |
| +17.9% |    +7 | 100.0% → 97.9% | 39 → 46 | `resolveCallAndSelectCandidate` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `G1CodeBlobClosure::do_code_blob` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `nmethod::oops_do_process_weak` | `<unknown>` |

##### `G1CodeRootSet::nmethods_do` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                                                                                                  | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>` | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1ScanCodeRootsClosure::do_heap_region` | `<unknown>` |

##### `G1RemSet::scan_collection_set_code_roots` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1CollectedHeap::par_iterate_regions_array` | `<unknown>` |

##### `G1ScanAndCountCodeBlobClosure::do_code_blob` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1CodeBlobClosure::do_code_blob` | `<unknown>` |

##### `G1ScanCodeRootsClosure::do_heap_region` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `G1CodeRootSet::nmethods_do` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|  +60.0% |    +3 | 55.6% → 53.3% |   5 → 8 | `G1CardSet::add_card`            | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `G1CardSetHashTable::get_or_add` | `<unknown>` |

##### `G1EvacuateRegionsTask::scan_roots` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|  +27.3% |    +3 | 91.7% → 82.4% | 11 → 14 | `G1RemSet::scan_heap_roots`       | `<unknown>` |
| +200.0% |    +2 |  8.3% → 17.6% |   1 → 3 | `G1RootProcessor::evacuate_roots` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------- | ----------- |
| +75.0% |    +3 | 25.0% → 35.0% |   4 → 7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `<unknown>` |
|  +8.3% |    +1 | 75.0% → 65.0% | 12 → 13 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                          | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------- | ----------- |
| +100.0% |    +7 | 70.0% → 100.0% |  7 → 14 | `G1ParScanThreadState::trim_queue_to_threshold`                                 | `<unknown>` |
| removed |    -3 |   30.0% → 0.0% |   3 → 0 | `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| +25.0% |    +4 | 100.0% | 16 → 20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1CardSet::transfer_cards_in_howl` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `G1CardSet::add_card` | `<unknown>` |

##### `defineClass1` (`java.lang.ClassLoader`)

| Change | Delta |              % | Samples | Callee                                    | Location                                                 |
| -----: | ----: | -------------: | ------: | ----------------------------------------- | -------------------------------------------------------- |
| +16.0% |    +8 | 100.0% → 96.7% | 50 → 58 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>`                                              |
| +66.7% |    +4 |  12.0% → 16.7% |  6 → 10 | `loadClass`                               | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|    new |    +2 |    0.0% → 3.3% |   0 → 2 | `loadClass`                               | `java.lang.ClassLoader`                                  |

##### `loadClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Callee                     | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------- | -------------------------------------------------------- |
|  +13.0% |    +7 | 94.7% → 91.0% | 54 → 61 | `findClass`                | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
| +200.0% |    +2 |   1.8% → 4.5% |   1 → 3 | `findBootstrapClassOrNull` | `java.lang.ClassLoader`                                  |
| +100.0% |    +1 |   1.8% → 3.0% |   1 → 2 | `findClass`                | `java.net.URLClassLoader`                                |
|     new |    +1 |   0.0% → 1.5% |   0 → 1 | `findLoadedClass`          | `java.lang.ClassLoader`                                  |
| +100.0% |    +1 |   1.8% → 3.0% |   1 → 2 | `loadClass`                | `java.lang.ClassLoader`                                  |

##### `resumeWith` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|  Change | Delta |             % | Samples | Callee          | Location                                                                                 |
| ------: | ----: | ------------: | ------: | --------------- | ---------------------------------------------------------------------------------------- |
|  +26.1% |    +6 | 50.0% → 51.8% | 23 → 29 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1` |
| +300.0% |    +6 |  4.3% → 14.3% |   2 → 8 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$2` |
|  +12.5% |    +4 | 69.6% → 64.3% | 32 → 36 | `invokeSuspend` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6`    |
| removed |    -1 |   2.2% → 0.0% |   1 → 0 | `invokeSuspend` | `com.intellij.codeInsight.multiverse.CodeInsightContextManagerImpl$subscribeToChanges$1` |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `invokeSuspend` | `org.jetbrains.kotlin.cli.jvm.compiler.CoreEnvironmentUtilsKt$allSourceFilesSequence$1`  |

##### `defineClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Callee            | Location                |
| ------: | ----: | ------------: | ------: | ----------------- | ----------------------- |
|  +20.0% |   +10 | 94.3% → 98.4% | 50 → 60 | `defineClass1`    | `java.lang.ClassLoader` |
|  +13.5% |    +7 | 98.1% → 96.7% | 52 → 59 | `defineClass`     | `java.lang.ClassLoader` |
|  -50.0% |    -1 |   3.8% → 1.6% |   2 → 1 | `postDefineClass` | `java.lang.ClassLoader` |
| removed |    -1 |   1.9% → 0.0% |   1 → 0 | `preDefineClass`  | `java.lang.ClassLoader` |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|  Change | Delta |            % | Samples | Callee   | Location                                                                                                         |
| ------: | ----: | -----------: | ------: | -------- | ---------------------------------------------------------------------------------------------------------------- |
|  +66.7% |    +4 |        66.7% |  6 → 10 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x000000d8016828a0`                              |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `invoke` | `org.jetbrains.kotlin.fir.lightTree.fir.ValueParameter$$Lambda.0x000000030152cf10`                               |
|     new |    +1 |  0.0% → 6.7% |   0 → 1 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.Candidate$$Lambda.0x000000d801670000`                          |
|     new |    +1 |  0.0% → 6.7% |   0 → 1 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName$$Lambda.0x000000d80165fce0`               |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `invoke` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryClassSignatureParser$$Lambda.0x0000000301610b38` |

##### `compileToBytecode` (`java.lang.invoke.LambdaForm`)

|  Change | Delta |      % | Samples | Callee                   | Location                                    |
| ------: | ----: | -----: | ------: | ------------------------ | ------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `generateCustomizedCode` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `generateCustomizedCode` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |            % | Samples | Callee                        | Location                                    |
| -----: | ----: | -----------: | ------: | ----------------------------- | ------------------------------------------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `generateCustomizedCodeBytes` | `java.lang.invoke.InvokerBytecodeGenerator` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `lookupPregenerated`          | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `putVal` (`java.util.HashMap`)

| Change | Delta |            % | Samples | Callee   | Location            |
| -----: | ----: | -----------: | ------: | -------- | ------------------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `resize` | `java.util.HashMap` |

##### `<init>` (`java.io.ByteArrayOutputStream`)

| Change | Delta |             % | Samples | Callee        | Location    |
| -----: | ----: | ------------: | ------: | ------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `zero_blocks` | `<unknown>` |

##### `apply` (`java.lang.reflect.Proxy$$Lambda.0x000000d801051c10`)

|  Change | Delta |      % | Samples | Callee                         | Location                  |
| ------: | ----: | -----: | ------: | ------------------------------ | ------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `lambda$getProxyConstructor$0` | `java.lang.reflect.Proxy` |

##### `computeIfAbsent` (`jdk.internal.loader.AbstractClassLoaderValue`)

|  Change | Delta |      % | Samples | Callee | Location                                                |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `get`  | `jdk.internal.loader.AbstractClassLoaderValue$Memoizer` |

##### `concat` (`java.lang.String`)

| Change | Delta |             % | Samples | Callee         | Location                       |
| -----: | ----: | ------------: | ------: | -------------- | ------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `simpleConcat` | `java.lang.StringConcatHelper` |

##### `findBootstrapClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Callee                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
|     new |    +3 | 0.0% → 100.0% |   0 → 3 | `Java_java_lang_ClassLoader_findBootstrapClass` | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `fixClassname`                                  | `<unknown>` |

##### `findBootstrapClassOrNull` (`java.lang.ClassLoader`)

|  Change | Delta |      % | Samples | Callee               | Location                |
| ------: | ----: | -----: | ------: | -------------------- | ----------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `findBootstrapClass` | `java.lang.ClassLoader` |

##### `generateCustomizedCodeBytes` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |            % | Samples | Callee      | Location                                    |
| -----: | ----: | -----------: | ------: | ----------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `addMethod` | `java.lang.invoke.InvokerBytecodeGenerator` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `clinit`    | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `get` (`jdk.internal.loader.AbstractClassLoaderValue$Memoizer`)

|  Change | Delta |      % | Samples | Callee  | Location                                             |
| ------: | ----: | -----: | ------: | ------- | ---------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `apply` | `java.lang.reflect.Proxy$$Lambda.0x000000d801051c10` |

##### `getProxyConstructor` (`java.lang.reflect.Proxy`)

|  Change | Delta |      % | Samples | Callee            | Location                                       |
| ------: | ----: | -----: | ------: | ----------------- | ---------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `computeIfAbsent` | `jdk.internal.loader.AbstractClassLoaderValue` |

##### `implRead` (`java.io.BufferedInputStream`)

| Change | Delta |            % | Samples | Callee      | Location                      |
| -----: | ----: | -----------: | ------: | ----------- | ----------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `available` | `java.io.FileInputStream`     |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `read1`     | `java.io.BufferedInputStream` |

##### `intern` (`jdk.internal.util.ReferencedKeyMap`)

| Change | Delta |            % | Samples | Callee        | Location                             |
| -----: | ----: | -----------: | ------: | ------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `existingKey` | `jdk.internal.util.ReferencedKeyMap` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `internKey`   | `jdk.internal.util.ReferencedKeyMap` |

##### `intern` (`jdk.internal.util.ReferencedKeySet`)

| Change | Delta |             % | Samples | Callee   | Location                             |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `intern` | `jdk.internal.util.ReferencedKeyMap` |

##### `acceptChildren` (`org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`)

|  Change | Delta |             % | Samples | Callee   | Location                                                  |
| ------: | ----: | ------------: | ------: | -------- | --------------------------------------------------------- |
|  -17.9% |    -5 | 73.7% → 88.5% | 28 → 23 | `accept` | `org.jetbrains.kotlin.fir.expressions.FirBlock`           |
|  -80.0% |    -4 |  13.2% → 3.8% |   5 → 1 | `accept` | `org.jetbrains.kotlin.fir.declarations.FirValueParameter` |
| removed |    -2 |   5.3% → 0.0% |   2 → 0 | `accept` | `org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`       |
|  -50.0% |    -1 |   5.3% → 3.8% |   2 → 1 | `accept` | `org.jetbrains.kotlin.fir.declarations.FirTypeParameter`  |

##### `PhaseLive::compute` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
|  -55.6% |    -5 | 42.9% → 33.3% |   9 → 4 | `PhaseLive::add_liveout`           | `<unknown>` |
| removed |    -3 |  14.3% → 0.0% |   3 → 0 | `IndexSet::initialize`             | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `IndexSet::alloc_block_containing` | `<unknown>` |

##### `GraphBuilder::try_inline_full` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|  -34.3% |   -12 | 89.7% → 74.2% | 35 → 23 | `GraphBuilder::iterate_all_blocks`         | `<unknown>` |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `GraphBuilder::append_with_bci`            | `<unknown>` |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `GraphBuilder::args_list_for_profiling`    | `<unknown>` |
|     new |    +1 |   0.0% → 3.2% |   0 → 1 | `GraphBuilder::copy_state_before_with_bci` | `<unknown>` |
|  +25.0% |    +1 | 10.3% → 16.1% |   4 → 5 | `GraphBuilder::push_scope`                 | `<unknown>` |

##### `InterpreterRuntime::resolve_invoke` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| -38.9% |    -7 | 90.0% → 91.7% | 18 → 11 | `LinkResolver::resolve_invoke`       | `<unknown>` |
| -50.0% |    -1 |  10.0% → 8.3% |   2 → 1 | `frame::interpreter_callee_receiver` | `<unknown>` |

##### `LinkResolver::resolve_invoke` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|  -27.3% |    -3 | 57.9% → 72.7% |  11 → 8 | `LinkResolver::resolve_static_call`    | `<unknown>` |
| removed |    -2 |  10.5% → 0.0% |   2 → 0 | `LinkResolver::resolve_interface_call` | `<unknown>` |
| removed |    -2 |  10.5% → 0.0% |   2 → 0 | `LinkResolver::resolve_special_call`   | `<unknown>` |
| removed |    -1 |   5.3% → 0.0% |   1 → 0 | `LinkResolver::resolve_virtual_call`   | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

|  Change | Delta |           % | Samples | Callee                    | Location    |
| ------: | ----: | ----------: | ------: | ------------------------- | ----------- |
|  -12.3% |    -8 |      100.0% | 65 → 57 | `Parse::do_all_blocks`    | `<unknown>` |
| +300.0% |    +3 | 1.5% → 7.0% |   1 → 4 | `Parse::do_exits`         | `<unknown>` |
| removed |    -1 | 1.5% → 0.0% |   1 → 0 | `GraphKit::set_map_clone` | `<unknown>` |
| +100.0% |    +1 | 1.5% → 3.5% |   1 → 2 | `Parse::build_exits`      | `<unknown>` |
|     new |    +1 | 0.0% → 1.8% |   0 → 1 | `Parse::create_entry_map` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|  Change | Delta |           % | Samples | Callee                | Location    |
| ------: | ----: | ----------: | ------: | --------------------- | ----------- |
|  -12.3% |    -8 |      100.0% | 65 → 57 | `Parse::do_one_block` | `<unknown>` |
| removed |    -1 | 1.5% → 0.0% |   1 → 0 | `Parse::merge_common` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------- |
|  +60.0% |    +6 | 15.4% → 28.1% | 10 → 16 | `Parse::do_field_access` | `<unknown>` |
| removed |    -2 |   3.1% → 0.0% |   2 → 0 | `Parse::array_load`      | `<unknown>` |
| removed |    -2 |   3.1% → 0.0% |   2 → 0 | `Parse::array_store`     | `<unknown>` |
| removed |    -2 |   3.1% → 0.0% |   2 → 0 | `Parse::do_exceptions`   | `<unknown>` |
|  -66.7% |    -2 |   4.6% → 1.8% |   3 → 1 | `Parse::do_if`           | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

| Change | Delta |      % | Samples | Callee         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| -12.3% |    -8 | 100.0% | 65 → 57 | `Parse::Parse` | `<unknown>` |

##### `complete` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |      % | Samples | Callee          | Location                                                               |
| -----: | ----: | -----: | ------: | --------------- | ---------------------------------------------------------------------- |
| -25.8% |    -8 | 100.0% | 31 → 23 | `runCompletion` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `runCompletion` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |             % | Samples | Callee                                  | Location                                                                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------- | --------------------------------------------------------------------------------------------- |
|  -37.5% |    -3 | 25.8% → 21.7% |   8 → 5 | `fixVariableIfReady`                    | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                        |
|  -66.7% |    -2 |   9.7% → 4.3% |   3 → 1 | `findFirstVariableForFixation`          | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                        |
| removed |    -1 |   3.2% → 0.0% |   1 → 0 | `findFirstCollectionLiteralForFixation` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                        |
| removed |    -1 |   3.2% → 0.0% |   1 → 0 | `findNextReadyVariableForParameterType` | `org.jetbrains.kotlin.resolve.calls.inference.components.PostponedArgumentInputTypesResolver` |

##### `runCompletionForCall` (`org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`)

| Change | Delta |      % | Samples | Callee     | Location                                                               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------------------------------------------------------- |
| -25.8% |    -8 | 100.0% | 31 → 23 | `complete` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `visitJump` (`org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor`)

| Change | Delta |      % | Samples | Callee            | Location                                              |
| -----: | ----: | -----: | ------: | ----------------- | ----------------------------------------------------- |
| -47.1% |    -8 | 100.0% |  17 → 9 | `visitExpression` | `org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor` |

##### `visitReturnExpression` (`org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor`)

| Change | Delta |      % | Samples | Callee      | Location                                              |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------------------------- |
| -47.1% |    -8 | 100.0% |  17 → 9 | `visitJump` | `org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor` |

##### `Compile::disconnect_useless_nodes` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                          | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `BoolNode::Opcode`              | `<unknown>` |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `Node::has_special_unique_user` | `<unknown>` |

##### `GraphBuilder::invoke` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
|  -17.9% |    -7 | 83.0% → 80.0% | 39 → 32 | `GraphBuilder::try_inline`              | `<unknown>` |
|  +62.5% |    +5 | 17.0% → 32.5% |  8 → 13 | `ciBytecodeStream::get_method`          | `<unknown>` |
| removed |    -2 |   4.3% → 0.0% |   2 → 0 | `tlv_get_addr`                          | `<unknown>` |
|  -50.0% |    -1 |   4.3% → 2.5% |   2 → 1 | `GraphBuilder::append_with_bci`         | `<unknown>` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `GraphBuilder::args_list_for_profiling` | `<unknown>` |

##### `GraphBuilder::try_inline` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                   | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------- | ----------- |
|  -20.5% |    -8 | 100.0% → 96.9% | 39 → 31 | `GraphBuilder::try_inline_full`          | `<unknown>` |
|     new |    +1 |    0.0% → 3.1% |   0 → 1 | `DirectiveSet::should_not_inline`        | `<unknown>` |
|     new |    +1 |    0.0% → 3.1% |   0 → 1 | `GraphBuilder::profile_invocation`       | `<unknown>` |
| removed |    -1 |    2.6% → 0.0% |   1 → 0 | `GraphBuilder::try_method_handle_inline` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|  -66.7% |    -2 | 20.0% → 12.5% |   3 → 1 | `LinearScan::add_register_hints` | `<unknown>` |
| removed |    -2 |  13.3% → 0.0% |   2 → 0 | `LinearScan::add_use`            | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `Instruction::as_Constant`       | `<unknown>` |
|  -50.0% |    -1 | 13.3% → 12.5% |   2 → 1 | `LIR_OpVisitState::visit`        | `<unknown>` |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `LinearScan::add_def`            | `<unknown>` |

##### `PhaseIdealLoop::get_late_ctrl_with_anti_dep` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|  -71.4% |    -5 | 50.0% → 28.6% |   7 → 2 | `PhaseIdealLoop::is_dominator` | `<unknown>` |
| removed |    -2 |  14.3% → 0.0% |   2 → 0 | `MemNode::adr_type`            | `<unknown>` |
| +100.0% |    +1 |  7.1% → 28.6% |   1 → 2 | `Compile::find_alias_type`     | `<unknown>` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `VectorSet::grow`              | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `_platform_strcmp`             | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|  -10.7% |    -6 | 93.3% → 94.3% | 56 → 50 | `PhaseIterGVN::transform_old` | `<unknown>` |
| removed |    -1 |   1.7% → 0.0% |   1 → 0 | `LoadNode::Value`             | `<unknown>` |
|     new |    +1 |   0.0% → 1.9% |   0 → 1 | `PhiNode::Value`              | `<unknown>` |
|     new |    +1 |   0.0% → 1.9% |   0 → 1 | `PhiNode::hash`               | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| -11.5% |    -6 | 100.0% | 52 → 46 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|  -14.9% |    -7 | 90.4% → 87.0% | 47 → 40 | `GraphBuilder::invoke`        | `<unknown>` |
| removed |    -5 |   9.6% → 0.0% |   5 → 0 | `GraphBuilder::method_return` | `<unknown>` |
| +133.3% |    +4 |  5.8% → 15.2% |   3 → 7 | `GraphBuilder::access_field`  | `<unknown>` |
| removed |    -2 |   3.8% → 0.0% |   2 → 0 | `GraphBuilder::new_instance`  | `<unknown>` |
|  +50.0% |    +1 |   3.8% → 6.5% |   2 → 3 | `BlockBegin::try_merge`       | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                  | Location    |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------- |
|  -60.0% |    -3 |         50.0% |   5 → 2 | `Matcher::Label_Root`   | `<unknown>` |
|  -40.0% |    -2 | 50.0% → 75.0% |   5 → 3 | `State::DFA`            | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `BoolNode::Opcode`      | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `TypeOopPtr::singleton` | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `_platform_memset`      | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                             | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------ | ----------- |
|  -83.3% |    -5 | 20.0% → 4.2% |   6 → 1 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` | `<unknown>` |
| removed |    -1 |  3.3% → 0.0% |   1 → 0 | `IndexSet::alloc_block_containing`                                 | `<unknown>` |
|     new |    +1 |  0.0% → 4.2% |   0 → 1 | `JVMState::debug_start`                                            | `<unknown>` |
|     new |    +1 |  0.0% → 4.2% |   0 → 1 | `MachNode::rematerialize`                                          | `<unknown>` |
|     new |    +1 |  0.0% → 4.2% |   0 → 1 | `Node::rematerialize`                                              | `<unknown>` |

##### `PhaseIterGVN::transform_old` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                | Location    |
| ------: | ----: | -----------: | ------: | --------------------- | ----------- |
| +250.0% |    +5 | 3.6% → 14.0% |   2 → 7 | `StoreNode::Ideal`    | `<unknown>` |
|  -75.0% |    -3 |  7.1% → 2.0% |   4 → 1 | `MergeMemNode::Ideal` | `<unknown>` |
|  -50.0% |    -3 | 10.7% → 6.0% |   6 → 3 | `RegionNode::Ideal`   | `<unknown>` |
|  -66.7% |    -2 |  5.4% → 2.0% |   3 → 1 | `LoadNode::Ideal`     | `<unknown>` |
| +200.0% |    +2 |  1.8% → 6.0% |   1 → 3 | `PhiNode::Ideal`      | `<unknown>` |

##### `PhaseRemoveUseless::PhaseRemoveUseless` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
| removed |    -5 | 45.5% → 0.0% |   5 → 0 | `Compile::disconnect_useless_nodes` | `<unknown>` |
| removed |    -1 |  9.1% → 0.0% |   1 → 0 | `Compile::update_dead_node_list`    | `<unknown>` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `Node::has_special_unique_user`     | `<unknown>` |

##### `TypeInterfaces::make` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------- | ----------- |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `_qsort`                     | `<unknown>` |
| removed |    -2 | 33.3% → 0.0% |   2 → 0 | `TypeInterfaces::initialize` | `<unknown>` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `stub:qsort`                 | `<unknown>` |

##### `ciTypeFlow::StateVector::apply_one_bytecode` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                  | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------- | ----------- |
| removed |    -2 |   22.2% → 0.0% |   2 → 0 | `ciTypeFlow::StateVector::do_getstatic` | `<unknown>` |
|  -40.0% |    -2 | 55.6% → 100.0% |   5 → 3 | `ciTypeFlow::StateVector::do_invoke`    | `<unknown>` |
| removed |    -1 |   11.1% → 0.0% |   1 → 0 | `ciTypeFlow::StateVector::do_ldc`       | `<unknown>` |
| removed |    -1 |   11.1% → 0.0% |   1 → 0 | `ciTypeFlow::StateVector::do_putfield`  | `<unknown>` |

##### `ciTypeFlow::flow_block` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                        | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| -66.7% |    -6 | 100.0% |   9 → 3 | `ciTypeFlow::StateVector::apply_one_bytecode` | `<unknown>` |

##### `GraphBuilder::method_return` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                          | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `GraphBuilder::append_with_bci` | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `Instruction::can_trap`         | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `tlv_get_addr`                  | `<unknown>` |

##### `LIR_Assembler::process_debug_info` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                           | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------ | ----------- |
| removed |    -1 |    9.1% → 0.0% |   1 → 0 | `Instruction::as_StateSplit`                     | `<unknown>` |
|  -14.3% |    -1 | 63.6% → 100.0% |   7 → 6 | `LIR_Assembler::record_non_safepoint_debug_info` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|  -60.0% |    -6 | 55.6% → 30.8% |  10 → 4 | `Matcher::Label_Root`          | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `Arena::set_size_in_bytes`     | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `Matcher::ReduceInst_Interior` | `<unknown>` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `Node::add_req`                | `<unknown>` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `_platform_memset`             | `<unknown>` |

##### `ClassVerifier::verify_invoke_instructions` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                               | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
| -75.0% |    -3 |        50.0% |   4 → 1 | `ClassVerifier::translate_signature` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ClassVerifier::verify_cp_type`      | `<unknown>` |

##### `InterpreterRuntime::resolve_from_cache` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
| -40.0% |    -8 | 76.9% → 60.0% | 20 → 12 | `InterpreterRuntime::resolve_invoke`        | `<unknown>` |
| +50.0% |    +2 | 15.4% → 30.0% |   4 → 6 | `InterpreterRuntime::resolve_get_put`       | `<unknown>` |
| -50.0% |    -1 |   7.7% → 5.0% |   2 → 1 | `InterpreterRuntime::resolve_invokedynamic` | `<unknown>` |

##### `ImmutableOopMapBuilder::build` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                             | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
|  -60.0% |    -3 | 71.4% → 100.0% |   5 → 2 | `ImmutableOopMap::ImmutableOopMap` | `<unknown>` |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `OopMapSort::sort`                 | `<unknown>` |

##### `CodeBlob::CodeBlob` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `ImmutableOopMapSet::build_from` | `<unknown>` |

##### `CompiledMethod::CompiledMethod` (`<unknown>`)

| Change | Delta |      % | Samples | Callee               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `CodeBlob::CodeBlob` | `<unknown>` |

##### `IR::IR` (`<unknown>`)

| Change | Delta |      % | Samples | Callee             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
|  -7.1% |    -4 | 100.0% | 56 → 52 | `IRScope::IRScope` | `<unknown>` |

##### `IRScope::IRScope` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
|  -7.1% |    -4 | 100.0% | 56 → 52 | `GraphBuilder::GraphBuilder` | `<unknown>` |

##### `ImmutableOopMapSet::build_from` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                             | Location    |
| -----: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
| -71.4% |    -5 | 100.0% → 66.7% |   7 → 2 | `ImmutableOopMapBuilder::build`    | `<unknown>` |
|    new |    +1 |   0.0% → 33.3% |   0 → 1 | `ImmutableOopMap::ImmutableOopMap` | `<unknown>` |

##### `JVM_Clone` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                                                                                 | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `pthread_jit_write_protect_np`                                                                                                                         | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `AccessInternal::PostRuntimeDispatch<G1BarrierSet::AccessBarrier<270432ull, G1BarrierSet>, (AccessInternal::BarrierType)9, 270432ull>::access_barrier` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                  | Location    |
| -----: | ----: | -----: | ------: | ----------------------- | ----------- |
| -30.8% |    -4 | 100.0% |  13 → 9 | `PlatformMonitor::wait` | `<unknown>` |

##### `accept` (`org.jetbrains.kotlin.fir.declarations.FirFile`)

|  Change | Delta |             % | Samples | Callee      | Location                                                                                        |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------------------------------------------------------------------- |
|  -10.9% |    -5 | 79.3% → 78.8% | 46 → 41 | `visitFile` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`               |
| removed |    -2 |   3.4% → 0.0% |   2 → 0 | `visitFile` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.DeclarationCheckersDiagnosticComponent` |
|  -50.0% |    -1 |   3.4% → 1.9% |   2 → 1 | `visitFile` | `org.jetbrains.kotlin.fir.resolve.transformers.FirSupertypeResolverVisitor`                     |

##### `accept` (`org.jetbrains.kotlin.fir.expressions.FirBlock`)

|  Change | Delta |              % | Samples | Callee       | Location                                                                                           |
| ------: | ----: | -------------: | ------: | ------------ | -------------------------------------------------------------------------------------------------- |
|  -14.8% |    -4 | 93.1% → 100.0% | 27 → 23 | `visitBlock` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`                  |
| removed |    -1 |    3.4% → 0.0% |   1 → 0 | `visitBlock` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirUnusedCheckerBase$UsageVisitorBase`     |
|     new |    +1 |    0.0% → 4.3% |   0 → 1 | `visitBlock` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.ExpressionCheckersDiagnosticComponent`      |
| removed |    -1 |    3.4% → 0.0% |   1 → 0 | `visitBlock` | `org.jetbrains.kotlin.fir.resolve.dfa.FirLocalVariableAssignmentAnalyzer$Companion$MiniCfgBuilder` |
| removed |    -1 |    3.4% → 0.0% |   1 → 0 | `visitBlock` | `org.jetbrains.kotlin.fir.visitors.FirVisitor`                                                     |

##### `acceptChildren` (`org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl`)

|  Change | Delta |             % | Samples | Callee   | Location                                                   |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------------------------------- |
|  -37.5% |    -3 | 53.3% → 55.6% |   8 → 5 | `accept` | `org.jetbrains.kotlin.fir.expressions.FirWhenExpression`   |
|  -33.3% |    -2 | 40.0% → 44.4% |   6 → 4 | `accept` | `org.jetbrains.kotlin.fir.expressions.FirFunctionCall`     |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `accept` | `org.jetbrains.kotlin.fir.expressions.FirTypeOperatorCall` |

##### `check` (`org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArguments`)

| Change | Delta |      % | Samples | Callee            | Location                                                       |
| -----: | ----: | -----: | ------: | ----------------- | -------------------------------------------------------------- |
| -60.0% |    -6 | 100.0% |  10 → 4 | `resolveArgument` | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArguments` |

##### `checkElement` (`org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor`)

|  Change | Delta |            % | Samples | Callee   | Location                                                     |
| ------: | ----: | -----------: | ------: | -------- | ------------------------------------------------------------ |
| +266.7% |    +8 | 6.5% → 27.5% |  3 → 11 | `accept` | `org.jetbrains.kotlin.fir.declarations.FirNamedFunction`     |
|  -66.7% |    -4 | 13.0% → 5.0% |   6 → 2 | `accept` | `org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`          |
| removed |    -3 |  6.5% → 0.0% |   3 → 0 | `accept` | `org.jetbrains.kotlin.fir.declarations.FirProperty`          |
|     new |    +2 |  0.0% → 5.0% |   0 → 2 | `accept` | `org.jetbrains.kotlin.fir.declarations.FirAnonymousFunction` |
| removed |    -2 |  4.3% → 0.0% |   2 → 0 | `accept` | `org.jetbrains.kotlin.fir.declarations.FirFile`              |

##### `incorporate` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintIncorporator`)

|  Change | Delta |             % | Samples | Callee                  | Location                                                                         |
| ------: | ----: | ------------: | ------: | ----------------------- | -------------------------------------------------------------------------------- |
|  -83.3% |    -5 | 75.0% → 50.0% |   6 → 1 | `insideOtherConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintIncorporator` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `checkCanceled`         | `org.jetbrains.kotlin.progress.ProgressIndicatorAndCompilationCanceledStatus`    |

##### `performTransformations` (`org.jetbrains.kotlin.codegen.optimization.OptimizationMethodVisitor`)

| Change | Delta |      % | Samples | Callee      | Location                                                                           |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------------------------------------------------- |
| -46.2% |    -6 | 100.0% |  13 → 7 | `transform` | `org.jetbrains.kotlin.codegen.optimization.transformer.CompositeMethodTransformer` |

##### `processConstraints` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |      % | Samples | Callee                                | Location                                                                     |
| -----: | ----: | -----: | ------: | ------------------------------------- | ---------------------------------------------------------------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `processConstraintsIgnoringForksData` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `processConstraintsIgnoringForksData` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |      % | Samples | Callee                    | Location                                                                     |
| -----: | ----: | -----: | ------: | ------------------------- | ---------------------------------------------------------------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `processGivenConstraints` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `processGivenConstraints` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |      % | Samples | Callee        | Location                                                                         |
| -----: | ----: | -----: | ------: | ------------- | -------------------------------------------------------------------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `incorporate` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintIncorporator` |

##### `resolveArgument` (`org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArguments`)

|  Change | Delta |              % | Samples | Callee                              | Location                                                                  |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ------------------------------------------------------------------------- |
|  -55.6% |    -5 | 90.0% → 100.0% |   9 → 4 | `resolveArgumentExpression$default` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |
| removed |    -1 |   10.0% → 0.0% |   1 → 0 | `access$prepareExpectedType`        | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArgumentsKt`          |

##### `resolveArgumentExpression` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`)

|  Change | Delta |             % | Samples | Callee                                   | Location                                                                                  |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------------------------------------------------------------------------------------- |
|  -66.7% |    -6 | 90.0% → 75.0% |   9 → 3 | `resolveArgumentExpression`              | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`                 |
|  -66.7% |    -6 | 90.0% → 75.0% |   9 → 3 | `resolvePlainExpressionArgument$default` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`                 |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `<init>`                                 | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor$ArgumentContext` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `getCsBuilder`                           | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleterKt`                  |

##### `resolvePlainExpressionArgument` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`)

| Change | Delta |      % | Samples | Callee                             | Location                                                                  |
| -----: | ----: | -----: | ------: | ---------------------------------- | ------------------------------------------------------------------------- |
| -66.7% |    -6 | 100.0% |   9 → 3 | `resolvePlainArgumentType$default` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |

##### `resolvePlainExpressionArgument$default` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor`)

| Change | Delta |      % | Samples | Callee                           | Location                                                                  |
| -----: | ----: | -----: | ------: | -------------------------------- | ------------------------------------------------------------------------- |
| -66.7% |    -6 | 100.0% |   9 → 3 | `resolvePlainExpressionArgument` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                | Location    |
| ------: | ----: | -----------: | ------: | --------------------- | ----------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `G1CardSet::add_card` | `<unknown>` |

##### `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                                           | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `void OopOopIterateBoundedDispatch<G1ScanCardClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1ScanCardClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                | `<unknown>` |

##### `G1CMRootRegionScanTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `G1ConcurrentMark::scan_root_region` | `<unknown>` |

##### `G1ConcurrentMark::scan_root_region` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                                  | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `TaskTerminator::offer_termination` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1ScanCardClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                           | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `void G1ScanCardClosure::do_oop_work<narrowOop>` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                          | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `G1CMTask::make_reference_grey` | `<unknown>` |

##### `G1BarrierSet::write_ref_array_pre` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `SATBMarkQueueSet::enqueue_known_active` | `<unknown>` |

##### `G1CMTask::drain_local_queue` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| -25.0% |    -1 | 100.0% |   4 → 3 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `G1CMTask::make_reference_grey` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ConcurrentMark::mark_in_bitmap` | `<unknown>` |

##### `G1CollectionCandidateList::remove` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee        | Location    |
| ------: | ----: | ------------: | ------: | ------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_szone_free` | `<unknown>` |

##### `G1CollectionSet::finalize_old_part` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CollectionSetCandidates::remove` | `<unknown>` |

##### `G1CollectionSetCandidates::remove` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CollectionCandidateList::remove` | `<unknown>` |

##### `G1ParScanThreadState::do_partial_array` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                   | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>` | `<unknown>` |

##### `G1YoungCollector::pre_evacuate_collection_set` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CollectionSet::finalize_old_part` | `<unknown>` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |             % | Samples | Callee                    | Location                         |
| -----: | ----: | ------------: | ------: | ------------------------- | -------------------------------- |
| -50.0% |    -3 | 42.9% → 37.5% |   6 → 3 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `hash` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Callee     | Location                                                                                              |
| ------: | ----: | -----------: | ------: | ---------- | ----------------------------------------------------------------------------------------------------- |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `hashCode` | `java.lang.Object`                                                                                    |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `hashCode` | `kotlin.Pair`                                                                                         |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `hashCode` | `org.jetbrains.kotlin.fir.scopes.SubstitutionScopeKeyFactory$Default$DefaultConeSubstitutionScopeKey` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `hashCode` | `org.jetbrains.kotlin.fir.symbols.ConeTypeParameterLookupTag`                                         |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `hashCode` | `org.jetbrains.kotlin.fir.symbols.impl.ConeClassLikeLookupTagImpl`                                    |

##### `clone` (`java.lang.Object`)

|  Change | Delta |             % | Samples | Callee      | Location    |
| ------: | ----: | ------------: | ------: | ----------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `JVM_Clone` | `<unknown>` |

##### `defineClass` (`java.lang.System$2`)

| Change | Delta |      % | Samples | Callee         | Location                |
| -----: | ----: | -----: | ------: | -------------- | ----------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `defineClass0` | `java.lang.ClassLoader` |

##### `defineClass` (`java.lang.invoke.MethodHandles$Lookup$ClassDefiner`)

| Change | Delta |      % | Samples | Callee        | Location             |
| -----: | ----: | -----: | ------: | ------------- | -------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `defineClass` | `java.lang.System$2` |

##### `defineClass0` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Callee                                    | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------- | ----------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `Java_java_lang_ClassLoader_defineClass0` | `<unknown>` |

##### `getNode` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Callee   | Location            |
| ------: | ----: | -----------: | ------: | -------- | ------------------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `hash`   | `java.util.HashMap` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `equals` | `java.lang.String`  |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `equals` | `kotlin.Pair`       |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|  Change | Delta |             % | Samples | Callee   | Location                                                                                    |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------------------------------------------- |
|  -50.0% |    -1 | 15.4% → 10.0% |   2 → 1 | `invoke` | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile$$Lambda.0x000000d801390000`        |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `invoke` | `org.jetbrains.kotlin.fir.backend.Fir2IrBuiltinSymbolsContainer$$Lambda.0x0000000301784528` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `invoke` | `org.jetbrains.kotlin.fir.backend.Fir2IrTypeConverter$$Lambda.0x000000d801786a30`           |
|  -50.0% |    -1 | 15.4% → 10.0% |   2 → 1 | `invoke` | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass$$Lambda.0x000000d80160f940`        |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `invoke` | `org.jetbrains.kotlin.utils.PathUtil$$Lambda.0x00000003011560b8`                            |

##### `throwParameterIsNullNPE` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |              % | Samples | Callee               | Location                         |
| -----: | ----: | -------------: | ------: | -------------------- | -------------------------------- |
| -66.7% |    -4 | 100.0% → 66.7% |   6 → 2 | `sanitizeStackTrace` | `kotlin.jvm.internal.Intrinsics` |

##### `toByteArray` (`java.io.ByteArrayOutputStream`)

|  Change | Delta |              % | Samples | Callee                             | Location           |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ------------------ |
|  -66.7% |    -2 | 75.0% → 100.0% |   3 → 1 | `copyOf`                           | `java.util.Arrays` |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `arrayof_jlong_disjoint_arraycopy` | `<unknown>`        |

##### `acquireMethodAccessor` (`java.lang.reflect.Method`)

|  Change | Delta |             % | Samples | Callee              | Location                                 |
| ------: | ----: | ------------: | ------: | ------------------- | ---------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `newMethodAccessor` | `jdk.internal.reflect.ReflectionFactory` |

##### `add` (`java.util.HashSet`)

|  Change | Delta |             % | Samples | Callee | Location            |
| ------: | ----: | ------------: | ------: | ------ | ------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `put`  | `java.util.HashMap` |

##### `buildCallSite` (`java.lang.invoke.InnerClassLambdaMetafactory`)

| Change | Delta |             % | Samples | Callee            | Location                                       |
| -----: | ----: | ------------: | ------: | ----------------- | ---------------------------------------------- |
| -50.0% |    -2 | 57.1% → 40.0% |   4 → 2 | `findConstructor` | `java.lang.invoke.MethodHandles$Lookup`        |
|    new |    +1 |  0.0% → 20.0% |   0 → 1 | `constant`        | `java.lang.invoke.MethodHandles`               |
| -33.3% |    -1 | 42.9% → 40.0% |   3 → 2 | `spinInnerClass`  | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `calcNext` (`kotlin.sequences.FilteringSequence$iterator$1`)

|  Change | Delta |              % | Samples | Callee          | Location                                            |
| ------: | ----: | -------------: | ------: | --------------- | --------------------------------------------------- |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `hasAnnotation` | `org.jetbrains.kotlin.ir.types.IrTypeSystemContext` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `hasNext`       | `kotlin.sequences.TransformingSequence$iterator$1`  |
|  -25.0% |    -1 | 80.0% → 100.0% |   4 → 3 | `next`          | `kotlin.sequences.TransformingSequence$iterator$1`  |

##### `containsKey` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Callee    | Location            |
| ------: | ----: | ------------: | ------: | --------- | ------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `getNode` | `java.util.HashMap` |

##### `copyOf` (`java.util.Arrays`)

|  Change | Delta |            % | Samples | Callee                             | Location           |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ------------------ |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `clone`                            | `java.lang.Object` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `_new_array_nozero_Java`           | `<unknown>`        |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `arrayof_jlong_disjoint_arraycopy` | `<unknown>`        |

##### `copyOfRange` (`java.util.Arrays`)

|  Change | Delta |            % | Samples | Callee             | Location           |
| ------: | ----: | -----------: | ------: | ------------------ | ------------------ |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `clone`            | `java.lang.Object` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `copyOfRange`      | `java.util.Arrays` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `getComponentType` | `java.lang.Class`  |

##### `drop` (`kotlin.collections.CollectionsKt___CollectionsKt`)

|  Change | Delta |            % | Samples | Callee | Location                         |
| ------: | ----: | -----------: | ------: | ------ | -------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `next` | `kotlin.collections.IntIterator` |

##### `findConstructor` (`java.lang.invoke.MethodHandles$Lookup`)

| Change | Delta |     % | Samples | Callee                 | Location                                |
| -----: | ----: | ----: | ------: | ---------------------- | --------------------------------------- |
| -50.0% |    -1 | 50.0% |   2 → 1 | `getDirectConstructor` | `java.lang.invoke.MethodHandles$Lookup` |
| -50.0% |    -1 | 50.0% |   2 → 1 | `resolveOrFail`        | `java.lang.invoke.MethodHandles$Lookup` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +175.0% |    +7 | 0.3% → 0.8% |  4 → 11 | `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                       |
| +500.0% |    +5 | 0.1% → 0.5% |   1 → 6 | `fwd_copy_again` ← `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ScanHRForRegionClosure::scan_memregion` ← `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` ← `G1ScanHRForRegionClosure::scan_heap_roots` ← `G1ScanHRForRegionClosure::do_heap_region` ← `G1RemSet::scan_heap_roots` ← `G1EvacuateRegionsTask::scan_roots` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                    |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` ← `G1ParScanThreadState::do_copy_to_survivor_space` ← `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ParScanThreadState::steal_and_trim_queue` ← `G1ParEvacuateFollowersClosure::do_void` ← `G1EvacuateRegionsTask::evacuate_live_objects` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                       |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `Compile::identify_useful_nodes` ← `Matcher::specialize_generic_vector_operands` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ParScanThreadState::steal_and_trim_queue` ← `G1ParEvacuateFollowersClosure::do_void` ← `G1EvacuateRegionsTask::evacuate_live_objects` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +200.0% |    +4 | 0.2% → 0.5% |   2 → 6 | `PhaseIdealLoop::Dominators` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                              |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` ← `DebugInformationRecorder::describe_scope` ← `IRScopeDebugInfo::record_debug_info` ← `IRScopeDebugInfo::record_debug_info` ← `CodeEmitInfo::record_debug_info` ← `LIR_Assembler::add_call_info` ← `CounterOverflowStub::emit_code` ← `LIR_Assembler::emit_slow_case_stubs` ← `Compilation::emit_code_epilog` ← `Compilation::emit_code_body` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseCFG::schedule_late` ← `PhaseCFG::global_code_motion` ← `PhaseCFG::do_global_code_motion` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +20.0% |    +3 | 1.2% → 1.4% | 15 → 18 | `PhaseChaitin::Split` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +150.0% |    +3 | 0.2% → 0.4% |   2 → 5 | `PhaseIFG::SquareUp` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseIFG::remove_node` ← `PhaseChaitin::Simplify` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` ← `PhaseIdealLoop::compute_lca_of_uses` ← `PhaseIdealLoop::build_loop_late_post_work` ← `PhaseIdealLoop::build_loop_late` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                        |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `sys_icache_invalidate` ← `ICStub::finalize` ← `StubQueue::remove_all` ← `InlineCacheBuffer::update_inline_caches` ← `ParallelCleanupTask::work` ← `SafepointSynchronize::do_cleanup_tasks` ← `SafepointSynchronize::begin` ← `VMThread::inner_execute` ← `VMThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `updateBytesCRC32` ← `updateBytes` (`java.util.zip.CRC32`) ← `update` ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` ← `void G1CMTask::process_grey_task_entry<true>` ← `G1CMBitMap::iterate` ← `G1CMTask::do_marking_step` ← `G1CMConcurrentMarkingTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` ← `HeapRegionManager::par_iterate` ← `G1RebuildRSAndScrubTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                             |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `AddPNode::Opcode` ← `PhaseIdealLoop::split_if_with_blocks` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                           |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `Assembler::ldr` ← `MacroAssembler::emit_trampoline_stub` ← `MacroAssembler::trampoline_call` ← `CallStaticJavaDirectNode::emit` ← `PhaseOutput::fill_buffer` ← `PhaseOutput::Output` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                        |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` ← `DebugInformationRecorder::describe_scope` ← `NonSafepointEmitter::emit_non_safepoint` ← `NonSafepointEmitter::observe_instruction` ← `PhaseOutput::fill_buffer` ← `PhaseOutput::Output` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                          |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `G1CMBitMap::iterate` ← `G1CMTask::do_marking_step` ← `G1CMConcurrentMarkingTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `Compile::disconnect_useless_nodes` ← `PhaseRemoveUseless::PhaseRemoveUseless` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                 |
|  -83.3% |    -5 | 0.5% → 0.1% |   6 → 1 | `PhaseIdealLoop::is_dominator` ← `PhaseIdealLoop::get_late_ctrl_with_anti_dep` ← `PhaseIdealLoop::build_loop_late_post_work` ← `PhaseIdealLoop::build_loop_late` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`      |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `LinearScan::build_intervals` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                              |
|  -50.0% |    -4 | 0.6% → 0.3% |   8 → 4 | `inflate_table` ← `inflate` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                           |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `IndexSet::initialize` ← `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                        |
|  -60.0% |    -3 | 0.4% → 0.2% |   5 → 2 | `LinearScanWalker::free_collect_inactive_any` ← `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`   |
|  -21.4% |    -3 | 1.1% → 0.8% | 14 → 11 | `PhaseChaitin::build_ifg_physical` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                   |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` ← `PhaseChaitin::build_ifg_physical` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseIdealLoop::compute_lca_of_uses` ← `PhaseIdealLoop::build_loop_late_post_work` ← `PhaseIdealLoop::build_loop_late` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                           |
|  -50.0% |    -3 | 0.5% → 0.2% |   6 → 3 | `PhaseLive::add_liveout` ← `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                      |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `__gettimeofday` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                              |
|   -6.7% |    -3 | 3.5% → 3.2% | 45 → 42 | `inflate_fast` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                                        |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` ← `HeapRegionManager::par_iterate` ← `G1RebuildRSAndScrubTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                              |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `IndexSetIterator::advance_and_next` ← `PhaseLive::add_liveout` ← `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                               |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `LIR_Assembler::process_debug_info` ← `LIR_Assembler::emit_lir_list` ← `LIR_Assembler::emit_code` ← `Compilation::emit_code_body` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                   |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `LIR_Assembler::record_non_safepoint_debug_info` ← `LIR_Assembler::add_call_info` ← `LIR_Assembler::call` ← `LIR_Assembler::emit_call` ← `LIR_Assembler::emit_lir_list` ← `LIR_Assembler::emit_code` ← `Compilation::emit_code_body` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `LIR_Assembler::record_non_safepoint_debug_info` ← `LIR_Assembler::process_debug_info` ← `LIR_Assembler::emit_lir_list` ← `LIR_Assembler::emit_code` ← `Compilation::emit_code_body` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                |
|  -50.0% |    -2 | 0.3% → 0.2% |   4 → 2 | `LIR_OpVisitState::visit` ← `LinearScan::assign_reg_num` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                   |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `LinearScan::add_register_hints` ← `LinearScan::build_intervals` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                           |
|  -22.2% |    -2 | 0.7% → 0.5% |   9 → 7 | `LinearScanWalker::free_collect_inactive_fixed` ← `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start` |
