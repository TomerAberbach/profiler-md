# Sampling profile diff

Collected 1,672 → 1,305 samples (-367 samples, -21.9%).

| Category          | Change | Delta |             % |   Samples |
| ----------------- | -----: | ----: | ------------: | --------: |
| Compiler          |  -9.3% |   -61 | 39.4% → 45.7% | 658 → 597 |
| Native            | -33.6% |  -236 | 42.0% → 35.7% | 702 → 466 |
| Ours              | -16.1% |   -24 |   8.9% → 9.6% | 149 → 125 |
| Standard library  | -29.3% |   -24 |   4.9% → 4.4% |   82 → 58 |
| Garbage collector | -39.4% |   -26 |   3.9% → 3.1% |   66 → 40 |
| JIT               | +26.7% |    +4 |   0.9% → 1.5% |   15 → 19 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── … 1,106 → 867 samples (66.1% → 66.4%) Thread::call_run
│   ├── 966 → 812 samples (57.8% → 62.2%) JavaThread::thread_main_inner
│   │   └── 959 → 812 samples (57.4% → 62.2%) CompileBroker::compiler_thread_loop
│   │       ├── 916 → 799 samples (54.8% → 61.2%) CompileBroker::invoke_compiler_on_method
│   │       │   ├── 624 → 558 samples (37.3% → 42.8%) C2Compiler::compile_method
│   │       │   │   └── 620 → 556 samples (37.1% → 42.6%) Compile::Compile
│   │       │   │       ├── 312 → 280 samples (18.7% → 21.5%) Compile::Code_Gen
│   │       │   │       │   ├── 164 → 154 samples (9.8% → 11.8%) PhaseChaitin::Register_Allocate
│   │       │   │       │   │   ├── 28 → 22 samples (1.7%, self 1.0% → 0.8%) PhaseChaitin::build_ifg_physical
│   │       │   │       │   │   │   ├── 4 → 2 samples (0.2%, self 1.1% → 0.8% globally) IndexSetIterator::advance_and_next
│   │       │   │       │   │   │   └── 0 → 3 samples (0.0% → 0.2%, self 1.1% → 2.2% globally) tlv_get_addr
│   │       │   │       │   │   └── 136 → 130 samples (8.1% → 10.0%) 28 more callees, led by (1.6% → 2.1%) PhaseChaitin::Split
│   │       │   │       │   └── 148 → 126 samples (8.9% → 9.7%) 7 more callees, led by (2.3% → 4.2%) Matcher::match
│   │       │   │       └── 307 → 276 samples (18.4% → 21.1%) 11 more callees, led by (12.2% → 15.7%) Compile::Optimize
│   │       │   └── 290 → 241 samples (17.3% → 18.5%) 8 more callees, led by (16.3% → 17.7%) Compiler::compile_method
│   │       └── … 40 → 11 samples (2.4% → 0.8%) PlatformMonitor::wait
│   │           ├── 33 → 9 samples (2.0% → 0.7%, self 3.7% → 0.9% globally) __psynch_cvwait
│   │           └── … 6 → 1 sample (0.4% → 0.1%, self 4.6% → 1.0% globally) __psynch_mutexwait
│   ├── 114 → 52 samples (6.8% → 4.0%) WorkerThread::run
│   │   ├── 9 → 3 samples (0.5% → 0.2%) semaphore_wait_trap
│   │   └── 104 → 49 samples (6.2% → 3.8%) 5 more callees, led by (3.2% → 1.1%) G1EvacuateRegionsBaseTask::work
│   └── 26 → 3 samples (1.6% → 0.2%) 3 more callees, led by (1.1% → 0.0%) VMThread::run
├── 548 → 423 samples (32.8% → 32.4%) main at org.jetbrains.kotlin.preloading.Preloader
│   └── 548 → 423 samples (32.8% → 32.4%) run
│       ├── … 416 → 347 samples (24.9% → 26.6%) invokeExact_MT at java.lang.invoke.Invokers$Holder
│       │   ├── … 404 → 338 samples (24.2% → 25.9%) exec at org.jetbrains.kotlin.cli.common.CLICompiler
│       │   │   ├── … 386 → 325 samples (23.1% → 24.9%) execImpl at org.jetbrains.kotlin.cli.common.CLICompiler
│       │   │   │   └── 386 → 325 samples (23.1% → 24.9%) doExecutePhased at org.jetbrains.kotlin.cli.jvm.K2JVMCompiler …
│       │   │   └── 18 → 13 samples (1.1% → 1.0%) 4 more callees, led by (0.8% → 0.6%) <clinit> at org.jetbrains.kotlin.cli.common.ArgumentsKt
│       │   └── … 7 → 4 samples (0.4% → 0.3%) invokeStatic at java.lang.invoke.LambdaForm$DMH
│       └── 130 → 74 samples (7.8% → 5.7%) preloadClasses at org.jetbrains.kotlin.preloading.ClassPreloadingUtils
│           └── … 130 → 74 samples (7.8% → 5.7%) loadAllClassesFromJars at org.jetbrains.kotlin.preloading.ClassPreloadingUtils
│               ├── … 89 → 67 samples (5.3% → 5.1%) inflate at java.util.zip.Inflater
│               │   └── 87 → 67 samples (5.2% → 5.1%) inflateBytesBytes
│               │       └── 86 → 66 samples (5.1%) Java_java_util_zip_Inflater_inflateBytesBytes
│               │           ├── 67 → 46 samples (4.0% → 3.5%) inflate_fast
│               │           └── 19 → 20 samples (1.1% → 1.5%) 3 more callees, led by (0.9% → 1.2%) inflate
│               ├── … 5 → 1 sample (0.3% → 0.1%, self 1.3% → 0.5% globally) _platform_memset
│               └── 22 → 2 samples (1.3% → 0.2%) 6 more callees, led by (0.4% → 0.0%) <init> at java.io.ByteArrayOutputStream
└── 16 → 14 samples (1.0% → 1.1%) 7 more root frames, led by (0.5% → 0.8%) [break_stack_range]
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                             | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------- | ----------- |
|  +52.6% |   +10 | 1.1% → 2.2% | 19 → 29 | `tlv_get_addr`                                       | `<unknown>` |
| +200.0% |    +6 | 0.2% → 0.7% |   3 → 9 | `Arena::contains`                                    | `<unknown>` |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` | `<unknown>` |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `PhaseIdealLoop::split_if_with_blocks`               | `<unknown>` |
|  +62.5% |    +5 | 0.5% → 1.0% |  8 → 13 | `pthread_jit_write_protect_np`                       | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `ClassFileParser::skip_over_field_signature`         | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `I2C/C2I adapters(0xbb)`                             | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.5% |   3 → 7 | `Matcher::match_tree`                                | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `PhaseCFG::schedule_pinned_nodes`                    | `<unknown>` |
|  +36.4% |    +4 | 0.7% → 1.1% | 11 → 15 | `PhaseChaitin::gather_lrg_masks`                     | `<unknown>` |
|  +57.1% |    +4 | 0.4% → 0.8% |  7 → 11 | `PhaseIdealLoop::build_loop_early`                   | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `Scheduling::ComputeUseCount`                        | `<unknown>` |
|  +75.0% |    +3 | 0.2% → 0.5% |   4 → 7 | `I2C/C2I adapters(0xb)`                              | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `LinearScan::eliminate_spill_moves`                  | `<unknown>` |
|  +75.0% |    +3 | 0.2% → 0.5% |   4 → 7 | `Matcher::find_shared`                               | `<unknown>` |
| +100.0% |    +3 | 0.2% → 0.5% |   3 → 6 | `Matcher::xform`                                     | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `Node::add_req`                                      | `<unknown>` |
|  +75.0% |    +3 | 0.2% → 0.5% |   4 → 7 | `Node_Backward_Iterator::next`                       | `<unknown>` |
| +150.0% |    +3 | 0.1% → 0.4% |   2 → 5 | `PhaseAggressiveCoalesce::insert_copies`             | `<unknown>` |
|  +60.0% |    +3 | 0.3% → 0.6% |   5 → 8 | `PhaseChaitin::post_allocate_copy_removal`           | `<unknown>` |

##### Compiler

|  Change | Delta |           % | Samples | Function                                             | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------- | ----------- |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` | `<unknown>` |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `PhaseIdealLoop::split_if_with_blocks`               | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.5% |   3 → 7 | `Matcher::match_tree`                                | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `PhaseCFG::schedule_pinned_nodes`                    | `<unknown>` |
|  +36.4% |    +4 | 0.7% → 1.1% | 11 → 15 | `PhaseChaitin::gather_lrg_masks`                     | `<unknown>` |
|  +57.1% |    +4 | 0.4% → 0.8% |  7 → 11 | `PhaseIdealLoop::build_loop_early`                   | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `Scheduling::ComputeUseCount`                        | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `LinearScan::eliminate_spill_moves`                  | `<unknown>` |
|  +75.0% |    +3 | 0.2% → 0.5% |   4 → 7 | `Matcher::find_shared`                               | `<unknown>` |
| +100.0% |    +3 | 0.2% → 0.5% |   3 → 6 | `Matcher::xform`                                     | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `Node::add_req`                                      | `<unknown>` |
|  +75.0% |    +3 | 0.2% → 0.5% |   4 → 7 | `Node_Backward_Iterator::next`                       | `<unknown>` |
| +150.0% |    +3 | 0.1% → 0.4% |   2 → 5 | `PhaseAggressiveCoalesce::insert_copies`             | `<unknown>` |
|  +60.0% |    +3 | 0.3% → 0.6% |   5 → 8 | `PhaseChaitin::post_allocate_copy_removal`           | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseIFG::SquareUp`                                 | `<unknown>` |
|  +75.0% |    +3 | 0.2% → 0.5% |   4 → 7 | `PhaseIdealLoop::build_loop_tree`                    | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep`        | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `RegionNode::hash`                                   | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `CProjNode::is_CFG`                                  | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `DecodeNNode::Opcode`                                | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                                                                                 | Location    |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +52.6% |   +10 | 1.1% → 2.2% | 19 → 29 | `tlv_get_addr`                                                                                                                                           | `<unknown>` |
| +200.0% |    +6 | 0.2% → 0.7% |   3 → 9 | `Arena::contains`                                                                                                                                        | `<unknown>` |
|  +62.5% |    +5 | 0.5% → 1.0% |  8 → 13 | `pthread_jit_write_protect_np`                                                                                                                           | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `ClassFileParser::skip_over_field_signature`                                                                                                             | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `__vfprintf`                                                                                                                                             | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `ClassFileParser::parse_constant_pool_entries`                                                                                                           | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `ClassFileParser::parse_method`                                                                                                                          | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `CodeHeap::search_freelist`                                                                                                                              | `<unknown>` |
|  +16.7% |    +2 | 0.7% → 1.1% | 12 → 14 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `FieldInfoReader::read_field_info`                                                                                                                       | `<unknown>` |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `ImmutableOopMap::update_register_map`                                                                                                                   | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `Instruction::as_Phi`                                                                                                                                    | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `Klass::check_array_allocation_length`                                                                                                                   | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `LinkResolver::resolve_invoke`                                                                                                                           | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `MoveResolver::resolve_mappings`                                                                                                                         | `<unknown>` |
|  +10.0% |    +2 | 1.2% → 1.7% | 20 → 22 | `SymbolTable::do_lookup`                                                                                                                                 | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `_platform_memchr`                                                                                                                                       | `<unknown>` |
|  +25.0% |    +2 | 0.5% → 0.8% |  8 → 10 | `inflate_table`                                                                                                                                          | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `klassVtable::update_inherited_vtable`                                                                                                                   | `<unknown>` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `nmethod::oops_do`                                                                                                                                       | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function                                            | Location                                                                                            |
| -----: | ----: | ----------: | ------: | --------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                                  |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `shouldWeSkipConstraint`                            | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`                        |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.builder.AbstractRawFirBuilder$$Lambda.0x000000700153fcf8`                 |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.expressions.FirExpression`                                                |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.resolve.substitution.AbstractConeSubstitutor`                             |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.fir.types.ConeKotlinTypeProjection`                                           |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.ir.builders.IrStatementsBuilder`                                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.protobuf.GeneratedMessageLite$ExtendableMessage`                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.kotlin.resolve.calls.inference.components.TypeVariableDependencyInformationProvider` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                                            | `org.jetbrains.org.objectweb.asm.FieldVisitor`                                                      |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `accept`                                            | `org.jetbrains.kotlin.fir.contracts.FirEffectDeclaration`                                           |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `accept`                                            | `org.jetbrains.kotlin.fir.references.FirThisReference`                                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `accept`                                            | `org.jetbrains.kotlin.ir.expressions.IrGetValue`                                                    |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `acceptChildren`                                    | `org.jetbrains.kotlin.ir.declarations.IrFunction`                                                   |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `addConstantUtf8`                                   | `org.jetbrains.org.objectweb.asm.SymbolTable`                                                       |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `addLocalVariableAlias`                             | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem`                                                  |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `addSmartcastIfNeeded`                              | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`       |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `advance`                                           | `org.jetbrains.kotlin.lexer._JetLexer`                                                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `applyResultsOfAnalyzedLambdaToCandidateSystem`     | `org.jetbrains.kotlin.fir.resolve.inference.PostponedArgumentsAnalyzer`                             |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `asCapturedTypeUnwrappingDnn`                       | `org.jetbrains.kotlin.types.model.TypeSystemContext`                                                |

##### Standard library

| Change | Delta |           % | Samples | Function                          | Location                                                                            |
| -----: | ----: | ----------: | ------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| +50.0% |    +2 | 0.2% → 0.5% |   4 → 6 | `checkNotNullParameter`           | `kotlin.jvm.internal.Intrinsics`                                                    |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `hasNext`                         | `kotlin.collections.ReversedListReadOnly$listIterator$1`                            |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                          | `java.lang.Object`                                                                  |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                          | `java.util.ArrayList`                                                               |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                          | `kotlin.reflect.jvm.internal.impl.name.FqName`                                      |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>`                          | `kotlinx.collections.immutable.implementations.persistentOrderedSet.Links`          |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `SH`                              | `java.util.zip.ZipUtils`                                                            |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `add`                             | `kotlinx.collections.immutable.implementations.immutableList.SmallPersistentVector` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `areEqual`                        | `kotlin.jvm.internal.Intrinsics`                                                    |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `charAt`                          | `java.lang.String`                                                                  |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `checkElementIndex$kotlin_stdlib` | `kotlin.collections.AbstractList$Companion`                                         |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `collectionSizeOrDefault`         | `kotlin.collections.CollectionsKt__IterablesKt`                                     |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `computeAllFrames`                | `jdk.internal.org.objectweb.asm.MethodWriter`                                       |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `copyOfRange`                     | `java.util.Arrays`                                                                  |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `ensureCapacityInternal`          | `java.lang.AbstractStringBuilder`                                                   |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `equals`                          | `java.lang.Object`                                                                  |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `getAttribute`                    | `jdk.internal.jimage.ImageLocation`                                                 |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `getChars`                        | `java.lang.Long`                                                                    |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `getShortUnalignedInternal`       | `jdk.internal.misc.ScopedMemoryAccess`                                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `getSize`                         | `kotlin.collections.builders.ListBuilder`                                           |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                               | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
|  +60.0% |    +3 | 0.3% → 0.6% |   5 → 8 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`         | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CMTask::make_reference_grey`                                                                        | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSet::coarsen_container`                                                                         | `<unknown>` |
|  +50.0% |    +1 | 0.1% → 0.2% |   2 → 3 | `G1CardSetHashTable::get_or_add`                                                                       | `<unknown>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `G1CodeRootSet::add`                                                                                   | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1ParScanThreadState::steal_and_trim_queue`                                                           | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `g1_post_barrier_slow`                                                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `void G1CMTask::process_grey_task_entry<true>`                                                         | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### JIT

|  Change | Delta |           % | Samples | Function                 | Location    |
| ------: | ----: | ----------: | ------: | ------------------------ | ----------- |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `I2C/C2I adapters(0xbb)` | `<unknown>` |
|  +75.0% |    +3 | 0.2% → 0.5% |   4 → 7 | `I2C/C2I adapters(0xb)`  | `<unknown>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `I2C/C2I adapters`       | `<unknown>` |
|  +50.0% |    +1 | 0.1% → 0.2% |   2 → 3 | `itable stub`            | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `vtable stub`            | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                                                     | Location            |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ------------------- |
|  -83.1% |   -64 | 4.6% → 1.0% | 77 → 13 | `__psynch_mutexwait`                                                                                                         | `<unknown>`         |
|  -80.6% |   -50 | 3.7% → 0.9% | 62 → 12 | `__psynch_cvwait`                                                                                                            | `<unknown>`         |
|  -32.9% |   -23 | 4.2% → 3.6% | 70 → 47 | `inflate_fast`                                                                                                               | `<unknown>`         |
|  -68.2% |   -15 | 1.3% → 0.5% |  22 → 7 | `_platform_memset`                                                                                                           | `<unknown>`         |
|  -78.6% |   -11 | 0.8% → 0.2% |  14 → 3 | `semaphore_wait_trap`                                                                                                        | `<unknown>`         |
|  -76.9% |   -10 | 0.8% → 0.2% |  13 → 3 | `LinearScanWalker::alloc_free_reg`                                                                                           | `<unknown>`         |
| removed |    -9 | 0.5% → 0.0% |   9 → 0 | `swtch_pri`                                                                                                                  | `<unknown>`         |
| removed |    -8 | 0.5% → 0.0% |   8 → 0 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>`         |
|  -87.5% |    -7 | 0.5% → 0.1% |   8 → 1 | `CodeCache::make_marked_nmethods_deoptimized`                                                                                | `<unknown>`         |
|  -38.9% |    -7 | 1.1% → 0.8% | 18 → 11 | `IndexSetIterator::advance_and_next`                                                                                         | `<unknown>`         |
|  -66.7% |    -6 | 0.5% → 0.2% |   9 → 3 | `Dictionary::find`                                                                                                           | `<unknown>`         |
|  -85.7% |    -6 | 0.4% → 0.1% |   7 → 1 | `getNode`                                                                                                                    | `java.util.HashMap` |
|  -31.3% |    -5 | 1.0% → 0.8% | 16 → 11 | `PhaseChaitin::build_ifg_physical`                                                                                           | `<unknown>`         |
|  -33.3% |    -5 | 0.9% → 0.8% | 15 → 10 | `PhaseChaitin::elide_copy`                                                                                                   | `<unknown>`         |
|  -62.5% |    -5 | 0.5% → 0.2% |   8 → 3 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                       | `<unknown>`         |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `zero_blocks`                                                                                                                | `<unknown>`         |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `G1CardSet::add_to_howl`                                                                                                     | `<unknown>`         |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `<unknown>`         |
|  -28.6% |    -4 |        0.8% | 14 → 10 | `InstanceKlass::find_method_index`                                                                                           | `<unknown>`         |
|  -57.1% |    -4 | 0.4% → 0.2% |   7 → 3 | `LinearScanWalker::free_collect_inactive_fixed`                                                                              | `<unknown>`         |

##### Compiler

|  Change | Delta |           % | Samples | Function                                              | Location    |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------- | ----------- |
|  -76.9% |   -10 | 0.8% → 0.2% |  13 → 3 | `LinearScanWalker::alloc_free_reg`                    | `<unknown>` |
|  -38.9% |    -7 | 1.1% → 0.8% | 18 → 11 | `IndexSetIterator::advance_and_next`                  | `<unknown>` |
|  -31.3% |    -5 | 1.0% → 0.8% | 16 → 11 | `PhaseChaitin::build_ifg_physical`                    | `<unknown>` |
|  -33.3% |    -5 | 0.9% → 0.8% | 15 → 10 | `PhaseChaitin::elide_copy`                            | `<unknown>` |
|  -57.1% |    -4 | 0.4% → 0.2% |   7 → 3 | `LinearScanWalker::free_collect_inactive_fixed`       | `<unknown>` |
|  -66.7% |    -4 | 0.4% → 0.2% |   6 → 2 | `MultiNode::is_CFG`                                   | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `PhaseChaitin::Simplify`                              | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `PhaseIterGVN::add_users_to_worklist`                 | `<unknown>` |
|  -30.0% |    -3 | 0.6% → 0.5% |  10 → 7 | `IntervalWalker::walk_to`                             | `<unknown>` |
|  -37.5% |    -3 | 0.5% → 0.4% |   8 → 5 | `LinearScanWalker::split_before_usage`                | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `MethodLiveness::BasicBlock::compute_gen_kill_single` | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseCFG::build_cfg`                                 | `<unknown>` |
|  -30.0% |    -3 | 0.6% → 0.5% |  10 → 7 | `PhaseIdealLoop::build_loop_late`                     | `<unknown>` |
|  -75.0% |    -3 | 0.2% → 0.1% |   4 → 1 | `PhaseIdealLoop::build_loop_tree_impl`                | `<unknown>` |
|  -27.3% |    -3 | 0.7% → 0.6% |  11 → 8 | `PhaseLive::compute`                                  | `<unknown>` |
|  -50.0% |    -3 | 0.4% → 0.2% |   6 → 3 | `PhaseOutput::BuildOopMaps`                           | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `ProjNode::is_CFG`                                    | `<unknown>` |
|  -75.0% |    -3 | 0.2% → 0.1% |   4 → 1 | `RegMask::is_misaligned_pair`                         | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `RegionNode::Ideal`                                   | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `TypeInstPtr::hash`                                   | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                      | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------- | ----------- |
|  -83.1% |   -64 | 4.6% → 1.0% | 77 → 13 | `__psynch_mutexwait`                          | `<unknown>` |
|  -80.6% |   -50 | 3.7% → 0.9% | 62 → 12 | `__psynch_cvwait`                             | `<unknown>` |
|  -32.9% |   -23 | 4.2% → 3.6% | 70 → 47 | `inflate_fast`                                | `<unknown>` |
|  -68.2% |   -15 | 1.3% → 0.5% |  22 → 7 | `_platform_memset`                            | `<unknown>` |
|  -78.6% |   -11 | 0.8% → 0.2% |  14 → 3 | `semaphore_wait_trap`                         | `<unknown>` |
| removed |    -9 | 0.5% → 0.0% |   9 → 0 | `swtch_pri`                                   | `<unknown>` |
|  -87.5% |    -7 | 0.5% → 0.1% |   8 → 1 | `CodeCache::make_marked_nmethods_deoptimized` | `<unknown>` |
|  -66.7% |    -6 | 0.5% → 0.2% |   9 → 3 | `Dictionary::find`                            | `<unknown>` |
|  -28.6% |    -4 |        0.8% | 14 → 10 | `InstanceKlass::find_method_index`            | `<unknown>` |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `SignatureStream::next`                       | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `__psynch_cvbroad`                            | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `__psynch_mutexdrop`                          | `<unknown>` |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `forward_copy_longs`                          | `<unknown>` |
|  -40.0% |    -4 | 0.6% → 0.5% |  10 → 6 | `inflate`                                     | `<unknown>` |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `mach_absolute_time`                          | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `BitMap::set_from`                            | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhiResolver::create_node`                    | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `Symbol::decrement_refcount`                  | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `ValueRecorder<Metadata*>::maybe_find_index`  | `<unknown>` |
|  -42.9% |    -3 | 0.4% → 0.3% |   7 → 4 | `fwd_copy_again`                              | `<unknown>` |

##### Ours

|  Change | Delta |           % | Samples | Function                 | Location                                                                                                           |
| ------: | ----: | ----------: | ------: | ------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `analyzeMainLoop`        | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`                                                    |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `getApplicability`       | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$ResolutionResult`                                          |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils`                                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<clinit>`               | `org.jetbrains.kotlin.backend.jvm.lower.TypeOperatorLowering$WhenMappings`                                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.backend.jvm.codegen.LineNumberMapper`                                                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.fir.expressions.impl.FirLiteralExpressionImpl`                                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$ResolutionResult`                                          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue`                                                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector$TypeResolutionResult`                   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.ir.expressions.IrConst`                                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression`                                                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.ir.types.IrTypeSubstitutor`                                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.kotlin.resolve.calls.inference.model.ConstraintSystemError`                                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`                 | `org.jetbrains.org.objectweb.asm.tree.analysis.Frame`                                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept`                 | `org.jetbrains.kotlin.fir.FirLabel`                                                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept`                 | `org.jetbrains.kotlin.fir.expressions.FirReturnExpression`                                                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept`                 | `org.jetbrains.kotlin.ir.expressions.IrThrow`                                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `acceptChildren`         | `org.jetbrains.kotlin.fir.expressions.impl.FirWhenExpressionImpl`                                                  |

##### Standard library

|  Change | Delta |           % | Samples | Function             | Location                                                |
| ------: | ----: | ----------: | ------: | -------------------- | ------------------------------------------------------- |
|  -85.7% |    -6 | 0.4% → 0.1% |   7 → 1 | `getNode`            | `java.util.HashMap`                                     |
|  -42.9% |    -3 | 0.4% → 0.3% |   7 → 4 | `sanitizeStackTrace` | `kotlin.jvm.internal.Intrinsics`                        |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `inflate`            | `java.util.zip.Inflater`                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`             | `java.lang.StringBuilder`                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`             | `java.math.MutableBigInteger`                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`             | `java.net.URI`                                          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`             | `java.net.URLClassLoader$2`                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`             | `java.util.concurrent.locks.AbstractQueuedSynchronizer` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`             | `jdk.internal.org.objectweb.asm.SymbolTable`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>`             | `kotlin.coroutines.jvm.internal.ContinuationImpl`       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `add`                | `kotlin.collections.builders.SetBuilder`                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `checkAndAddEntry`   | `java.util.zip.ZipFile$Source`                          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `checkIsMutable`     | `kotlin.collections.builders.ListBuilder`               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `checkMethod`        | `java.lang.invoke.MethodHandles$Lookup`                 |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `checkNotNull`       | `kotlin.jvm.internal.Intrinsics`                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `decompress`         | `jdk.internal.jimage.ImageLocation`                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `descriptorToName`   | `java.lang.invoke.TypeConvertingMethodAdapter`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `digit`              | `java.lang.CharacterDataLatin1`                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `equals`             | `kotlin.collections.EmptySet`                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `filter`             | `java.lang.PublicMethods$MethodList`                    |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                     | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -8 | 0.5% → 0.0% |   8 → 0 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
|  -62.5% |    -5 | 0.5% → 0.2% |   8 → 3 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                       | `<unknown>` |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `G1CardSet::add_to_howl`                                                                                                     | `<unknown>` |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `<unknown>` |
|  -60.0% |    -3 | 0.3% → 0.2% |   5 → 2 | `G1CardSet::add_card`                                                                                                        | `<unknown>` |
|  -42.9% |    -3 | 0.4% → 0.3% |   7 → 4 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                                     | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                      | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CMTask::drain_global_stack`                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CardSet::add_to_container`                                                                                                | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1ClearBitMapTask::G1ClearBitmapHRClosure::do_heap_region`                                                                  | `<unknown>` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `G1ConcurrentMark::mark_in_bitmap`                                                                                           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1PreBarrierStub::visit`                                                                                                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>`                                                          | `<unknown>` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>`                | `<unknown>` |

##### JIT

|  Change | Delta |           % | Samples | Function               | Location    |
| ------: | ----: | ----------: | ------: | ---------------------- | ----------- |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `zero_blocks`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `I2C/C2I adapters(0x)` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `tlv_get_addr` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                               | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
|     new |    +3 | 0.0% → 10.3% |   0 → 3 | `PhaseChaitin::build_ifg_physical`   | `<unknown>` |
|     new |    +2 |  0.0% → 6.9% |   0 → 2 | `TypeInstPtr::add_offset`            | `<unknown>` |
| removed |    -1 |  5.3% → 0.0% |   1 → 0 | `BlockBegin::BlockBegin`             | `<unknown>` |
| removed |    -1 |  5.3% → 0.0% |   1 → 0 | `BlockList::iterate_forward`         | `<unknown>` |
|     new |    +1 |  0.0% → 3.4% |   0 → 1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `Arena::contains` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller           | Location    |
| ------: | ----: | -----: | ------: | ---------------- | ----------- |
| +200.0% |    +6 | 100.0% |   3 → 9 | `Matcher::xform` | `<unknown>` |

##### `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                        | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `PhaseIdealLoop::compute_lca_of_uses`         | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                   | Location                                                  |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | --------------------------------------------------------- |
|     new |    +2 | 0.0% → 15.4% |   0 → 2 | `JVM_IHashCode`                          | `<unknown>`                                               |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `<clinit>`                               | `org.jetbrains.kotlin.fir.analysis.diagnostics.FirErrors` |
|     new |    +1 |  0.0% → 7.7% |   0 → 1 | `InterpreterRuntime::anewarray`          | `<unknown>`                                               |
|     new |    +1 |  0.0% → 7.7% |   0 → 1 | `InterpreterRuntime::resolve_from_cache` | `<unknown>`                                               |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `JVM_Clone`                              | `<unknown>`                                               |

##### `ClassFileParser::skip_over_field_signature` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                           | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `ClassFileParser::parse_localvariable_table`     | `<unknown>` |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `ClassFileParser::verify_legal_method_signature` | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                    | Location                                                                                  |
| -----: | ----: | -----------: | ------: | ------------------------- | ----------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `buildSmartCastStatement` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`                                |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `childContext$default`    | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext`                      |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `data$lambda$0`           | `kotlin.reflect.jvm.internal.KClassImpl`                                                  |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `isInplaceCallEndMarker`  | `org.jetbrains.kotlin.codegen.inline.InlineArgumentsInPlaceKt`                            |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `parseMethodDescription`  | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaMethodBase$Companion` |

##### `Matcher::match_tree` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                | Location    |
| ------: | ----: | -------------: | ------: | --------------------- | ----------- |
| +100.0% |    +3 | 100.0% → 85.7% |   3 → 6 | `Matcher::xform`      | `<unknown>` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `Matcher::match_sfpt` | `<unknown>` |

##### `PhaseCFG::schedule_pinned_nodes` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +36.4% |    +4 | 100.0% | 11 → 15 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `Scheduling::ComputeUseCount` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `Scheduling::DoScheduling` | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                     | Location                                                                                                           |
| ------: | ----: | -----------: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `<init>`                   | `org.jetbrains.kotlin.resolve.constants.AnnotationValue`                                                           |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `addPossibleNewConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `isInvokeSuspendOfLambda`  | `org.jetbrains.kotlin.backend.jvm.ir.JvmIrCoroutineUtilsKt`                                                        |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `isPrimitiveType`          | `org.jetbrains.kotlin.backend.jvm.mapping.IrTypeCheckerContextForTypeMapping`                                      |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `joinFlow`                 | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem`                                                                 |

##### `LinearScan::eliminate_spill_moves` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                       | Location    |
| ------: | ----: | -----: | ------: | ---------------------------- | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `Matcher::find_shared` (`<unknown>`)

| Change | Delta |      % | Samples | Caller           | Location    |
| -----: | ----: | -----: | ------: | ---------------- | ----------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `Matcher::match` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller           | Location    |
| ------: | ----: | -----: | ------: | ---------------- | ----------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `Matcher::match` | `<unknown>` |

##### `Node::add_req` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `MergeMemNode::iteration_setup`    | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `Parse::return_current`            | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseChaitin::get_spillcopy_wide` | `<unknown>` |

##### `Node_Backward_Iterator::next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| +100.0% |    +2 | 50.0% → 57.1% |   2 → 4 | `PhaseCFG::schedule_late`      | `<unknown>` |
|  +50.0% |    +1 | 50.0% → 42.9% |   2 → 3 | `PhaseCFG::global_code_motion` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIFG::SquareUp` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_tree` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +75.0% |    +3 | 100.0% |   4 → 7 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::get_late_ctrl_with_anti_dep` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `RegionNode::hash` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseIterGVN::optimize` | `<unknown>` |

##### `CProjNode::is_CFG` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                            | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseIdealLoop::Dominators`      | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseIdealLoop::build_loop_tree` | `<unknown>` |

##### `DecodeNNode::Opcode` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                       | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `Matcher::match`             | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseIterGVN::subsume_node` | `<unknown>` |

##### `__vfprintf` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller       | Location    |
| ------: | ----: | -----: | ------: | ------------ | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `_vsnprintf` | `<unknown>` |

##### `ClassFileParser::parse_constant_pool_entries` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                 | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `ClassFileParser::parse_constant_pool` | `<unknown>` |

##### `ClassFileParser::parse_method` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassFileParser::parse_methods` | `<unknown>` |

##### `CodeHeap::search_freelist` (`<unknown>`)

| Change | Delta |             % | Samples | Caller               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CodeHeap::allocate` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| +500.0% |    +5 |  8.3% → 42.9% |   1 → 6 | `DebugInformationRecorder::serialize_scope_values` | `<unknown>` |
|  -27.3% |    -3 | 91.7% → 57.1% |  11 → 8 | `DebugInformationRecorder::describe_scope`         | `<unknown>` |

##### `FieldInfoReader::read_field_info` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                             | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% → 66.7% |   1 → 2 | `InstanceKlass::find_local_field`  | `<unknown>` |
|     new |    +1 |   0.0% → 33.3% |   0 → 1 | `JavaFieldStream::JavaFieldStream` | `<unknown>` |

##### `ImmutableOopMap::update_register_map` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                             | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `frame::sender_for_compiled_frame` | `<unknown>` |

##### `Instruction::as_Phi` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                       | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `Compilation::build_hir`                     | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `GlobalValueNumbering::GlobalValueNumbering` | `<unknown>` |

##### `Klass::check_array_allocation_length` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                          | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `InterpreterRuntime::anewarray` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `InterpreterRuntime::newarray`  | `<unknown>` |

##### `LinkResolver::resolve_invoke` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                   | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `InterpreterRuntime::resolve_invoke`     | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `SharedRuntime::find_callee_info_helper` | `<unknown>` |

##### `MoveResolver::resolve_mappings` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                          | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LinearScan::resolve_data_flow` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LinearScanWalker::insert_move` | `<unknown>` |

##### `SymbolTable::do_lookup` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                         | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| +70.0% |    +7 | 50.0% → 77.3% | 10 → 17 | `SymbolTable::lookup_only`                     | `<unknown>` |
| -66.7% |    -4 |  30.0% → 9.1% |   6 → 2 | `ClassFileParser::parse_constant_pool_entries` | `<unknown>` |
| -25.0% |    -1 | 20.0% → 13.6% |   4 → 3 | `SymbolTable::new_symbol`                      | `<unknown>` |

##### `_platform_memchr` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                           | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ----------- |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `SignatureIterator::return_type`                                 | `<unknown>` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `SignatureStream::SignatureStream`                               | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `StackMapFrame::set_locals_from_arg`                             | `<unknown>` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `void SignatureIterator::do_parameters_on<ArgumentSizeComputer>` | `<unknown>` |

##### `inflate_table` (`<unknown>`)

| Change | Delta |      % | Samples | Caller    | Location    |
| -----: | ----: | -----: | ------: | --------- | ----------- |
| +25.0% |    +2 | 100.0% |  8 → 10 | `inflate` | `<unknown>` |

##### `klassVtable::update_inherited_vtable` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `klassVtable::initialize_vtable` | `<unknown>` |

##### `nmethod::oops_do` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                     | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `BarrierSetNMethod::nmethod_entry_barrier` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `G1CollectedHeap::register_nmethod`        | `<unknown>` |

##### `processCandidatesWithGivenImplicitReceiverAsValue` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`)

| Change | Delta |            % | Samples | Caller                                                     | Location                                                           |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `access$processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `runResolverForNoReceiver`                                 | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |

##### `shouldWeSkipConstraint` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |             % | Samples | Caller                    | Location                                                                     |
| -----: | ----: | ------------: | ------: | ------------------------- | ---------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `processGivenConstraints` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `<init>` (`org.jetbrains.kotlin.fir.builder.AbstractRawFirBuilder$$Lambda.0x000000700153fcf8`)

| Change | Delta |             % | Samples | Caller             | Location                                     |
| -----: | ----: | ------------: | ------: | ------------------ | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `<init>` (`org.jetbrains.kotlin.fir.expressions.FirExpression`)

| Change | Delta |             % | Samples | Caller   | Location                                             |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.kotlin.fir.expressions.FirAnnotation` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.substitution.AbstractConeSubstitutor`)

| Change | Delta |             % | Samples | Caller   | Location                                                             |
| -----: | ----: | ------------: | ------: | -------- | -------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.kotlin.fir.resolve.substitution.ConeSubstitutorByMap` |

##### `<init>` (`org.jetbrains.kotlin.fir.types.ConeKotlinTypeProjection`)

| Change | Delta |             % | Samples | Caller   | Location                                                  |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.kotlin.fir.types.ConeKotlinTypeProjection` |

##### `<init>` (`org.jetbrains.kotlin.ir.builders.IrStatementsBuilder`)

| Change | Delta |             % | Samples | Caller   | Location                                              |
| -----: | ----: | ------------: | ------: | -------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.kotlin.ir.builders.IrBlockBodyBuilder` |

##### `<init>` (`org.jetbrains.kotlin.protobuf.GeneratedMessageLite$ExtendableMessage`)

| Change | Delta |             % | Samples | Caller   | Location                                         |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.kotlin.metadata.ProtoBuf$Package` |

##### `<init>` (`org.jetbrains.kotlin.resolve.calls.inference.components.TypeVariableDependencyInformationProvider`)

| Change | Delta |             % | Samples | Caller                        | Location                                                                         |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `findTypeVariableForFixation` | `org.jetbrains.kotlin.resolve.calls.inference.components.VariableFixationFinder` |

##### `<init>` (`org.jetbrains.org.objectweb.asm.FieldVisitor`)

| Change | Delta |             % | Samples | Caller   | Location                                       |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.org.objectweb.asm.FieldVisitor` |

##### `accept` (`org.jetbrains.kotlin.fir.contracts.FirEffectDeclaration`)

| Change | Delta |             % | Samples | Caller           | Location                                                                     |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `acceptChildren` | `org.jetbrains.kotlin.fir.contracts.impl.FirResolvedContractDescriptionImpl` |

##### `accept` (`org.jetbrains.kotlin.fir.references.FirThisReference`)

| Change | Delta |             % | Samples | Caller         | Location                                                                                |
| -----: | ----: | ------------: | ------: | -------------- | --------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `checkElement` | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |

##### `accept` (`org.jetbrains.kotlin.ir.expressions.IrGetValue`)

| Change | Delta |             % | Samples | Caller           | Location                                                       |
| -----: | ----: | ------------: | ------: | ---------------- | -------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `acceptChildren` | `org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression` |

##### `acceptChildren` (`org.jetbrains.kotlin.ir.declarations.IrFunction`)

| Change | Delta |             % | Samples | Caller         | Location                                                       |
| -----: | ----: | ------------: | ------: | -------------- | -------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visitElement` | `org.jetbrains.kotlin.backend.jvm.ir.IrInlineReferenceLocator` |

##### `addConstantUtf8` (`org.jetbrains.org.objectweb.asm.SymbolTable`)

| Change | Delta |             % | Samples | Caller   | Location                                       |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.org.objectweb.asm.MethodWriter` |

##### `addLocalVariableAlias` (`org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem`)

| Change | Delta |             % | Samples | Caller                       | Location                                                   |
| -----: | ----: | ------------: | ------: | ---------------------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `exitVariableInitialization` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer` |

##### `addSmartcastIfNeeded` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`)

| Change | Delta |             % | Samples | Caller                                                       | Location                                                                                      |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `transformFunctionCallInternal$org_jetbrains_kotlin_resolve` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `advance` (`org.jetbrains.kotlin.lexer._JetLexer`)

| Change | Delta |             % | Samples | Caller        | Location                         |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `locateToken` | `com.intellij.lexer.FlexAdapter` |

##### `applyResultsOfAnalyzedLambdaToCandidateSystem` (`org.jetbrains.kotlin.fir.resolve.inference.PostponedArgumentsAnalyzer`)

| Change | Delta |             % | Samples | Caller          | Location                                                                |
| -----: | ----: | ------------: | ------: | --------------- | ----------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `analyzeLambda` | `org.jetbrains.kotlin.fir.resolve.inference.PostponedArgumentsAnalyzer` |

##### `asCapturedTypeUnwrappingDnn` (`org.jetbrains.kotlin.types.model.TypeSystemContext`)

| Change | Delta |             % | Samples | Caller                        | Location                                                         |
| -----: | ----: | ------------: | ------: | ----------------------------- | ---------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `asCapturedTypeUnwrappingDnn` | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt` |

##### `checkNotNullParameter` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |            % | Samples | Caller                    | Location                                                                    |
| ------: | ----: | -----------: | ------: | ------------------------- | --------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `<init>`                  | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `argumentsCount`          | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt`            |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `checkAndCommitReportsOn` | `org.jetbrains.kotlin.diagnostics.impl.PendingDiagnosticsReporterImpl`      |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `filterNotNullTo`         | `kotlin.collections.ArraysKt___ArraysKt`                                    |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `firstOrNull`             | `kotlin.collections.CollectionsKt___CollectionsKt`                          |

##### `hasNext` (`kotlin.collections.ReversedListReadOnly$listIterator$1`)

| Change | Delta |            % | Samples | Caller                                              | Location                                                           |
| -----: | ----: | -----------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `toArray`                                           | `kotlin.jvm.internal.CollectionToArray`                            |

##### `<init>` (`java.lang.Object`)

| Change | Delta |             % | Samples | Caller   | Location                                                                        |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `org.jetbrains.kotlin.codegen.optimization.temporaryVals.TemporaryValsAnalyzer` |

##### `<init>` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller          | Location                                           |
| -----: | ----: | ------------: | ------: | --------------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `toMutableList` | `kotlin.collections.CollectionsKt___CollectionsKt` |

##### `<init>` (`kotlin.reflect.jvm.internal.impl.name.FqName`)

| Change | Delta |             % | Samples | Caller     | Location                                                             |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<clinit>` | `kotlin.reflect.jvm.internal.impl.builtins.jvm.JavaToKotlinClassMap` |

##### `<init>` (`kotlinx.collections.immutable.implementations.persistentOrderedSet.Links`)

| Change | Delta |             % | Samples | Caller   | Location                                                                   |
| -----: | ----: | ------------: | ------: | -------- | -------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>` | `kotlinx.collections.immutable.implementations.persistentOrderedSet.Links` |

##### `SH` (`java.util.zip.ZipUtils`)

| Change | Delta |             % | Samples | Caller   | Location                 |
| -----: | ----: | ------------: | ------: | -------- | ------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `CENCOM` | `java.util.zip.ZipUtils` |

##### `add` (`kotlinx.collections.immutable.implementations.immutableList.SmallPersistentVector`)

| Change | Delta |             % | Samples | Caller           | Location                                           |
| -----: | ----: | ------------: | ------: | ---------------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `addImplication` | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem` |

##### `areEqual` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |             % | Samples | Caller                                       | Location                                                   |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `shouldGenerateAnnotationsOnValueParameters` | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen` |

##### `charAt` (`java.lang.String`)

| Change | Delta |             % | Samples | Caller                       | Location                               |
| -----: | ----: | ------------: | ------: | ---------------------------- | -------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getArgumentsAndReturnSizes` | `org.jetbrains.org.objectweb.asm.Type` |

##### `checkElementIndex$kotlin_stdlib` (`kotlin.collections.AbstractList$Companion`)

| Change | Delta |             % | Samples | Caller | Location                       |
| -----: | ----: | ------------: | ------: | ------ | ------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get`  | `kotlin.enums.EnumEntriesList` |

##### `collectionSizeOrDefault` (`kotlin.collections.CollectionsKt__IterablesKt`)

| Change | Delta |             % | Samples | Caller      | Location                                                       |
| -----: | ----: | ------------: | ------: | ----------- | -------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `rigidType` | `org.jetbrains.kotlin.fir.deserialization.FirTypeDeserializer` |

##### `computeAllFrames` (`jdk.internal.org.objectweb.asm.MethodWriter`)

| Change | Delta |             % | Samples | Caller      | Location                                      |
| -----: | ----: | ------------: | ------: | ----------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visitMaxs` | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `copyOfRange` (`java.util.Arrays`)

| Change | Delta |             % | Samples | Caller      | Location                 |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `newString` | `java.lang.StringLatin1` |

##### `ensureCapacityInternal` (`java.lang.AbstractStringBuilder`)

| Change | Delta |             % | Samples | Caller   | Location                          |
| -----: | ----: | ------------: | ------: | -------- | --------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `append` | `java.lang.AbstractStringBuilder` |

##### `equals` (`java.lang.Object`)

| Change | Delta |             % | Samples | Caller     | Location                         |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `areEqual` | `kotlin.jvm.internal.Intrinsics` |

##### `getAttribute` (`jdk.internal.jimage.ImageLocation`)

| Change | Delta |             % | Samples | Caller             | Location                            |
| -----: | ----: | ------------: | ------: | ------------------ | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getContentOffset` | `jdk.internal.jimage.ImageLocation` |

##### `getChars` (`java.lang.Long`)

| Change | Delta |             % | Samples | Caller     | Location         |
| -----: | ----: | ------------: | ------: | ---------- | ---------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `toString` | `java.lang.Long` |

##### `getShortUnalignedInternal` (`jdk.internal.misc.ScopedMemoryAccess`)

| Change | Delta |             % | Samples | Caller              | Location                               |
| -----: | ----: | ------------: | ------: | ------------------- | -------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getShortUnaligned` | `jdk.internal.misc.ScopedMemoryAccess` |

##### `getSize` (`kotlin.collections.builders.ListBuilder`)

| Change | Delta |             % | Samples | Caller | Location                                 |
| -----: | ----: | ------------: | ------: | ------ | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `size` | `kotlin.collections.AbstractMutableList` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `G1CMTask::make_reference_grey` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                         | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1CardSet::coarsen_container` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card` | `<unknown>` |

##### `G1CardSetHashTable::get_or_add` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `G1CardSet::add_card` | `<unknown>` |

##### `G1CodeRootSet::add` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `nmethod::oops_do` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `g1_post_barrier_slow` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                             | Location                                         |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `filterOutEquivalentSupertypesWithSameConstructor` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CMTask::drain_local_queue` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `I2C/C2I adapters` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location                                                                                      |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `casTail`                                                   | `java.util.concurrent.locks.AbstractQueuedSynchronizer`                                       |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `transformBlockInCurrentScope$org_jetbrains_kotlin_resolve` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `visitVarInsn`                                              | `org.jetbrains.org.objectweb.asm.tree.MethodNode`                                             |

##### `itable stub` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                  | Location                                                                                |
| ------: | ----: | -----------: | ------: | ----------------------- | --------------------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `addAll`                | `java.util.AbstractCollection`                                                          |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `checkElement`          | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `isClassWithNamePrefix` | `org.jetbrains.kotlin.ir.util.IrTypeUtilsKt`                                            |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `isDeprecatedInJavaDoc` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaModifierListOwner`  |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `lookahead`             | `org.jetbrains.kotlin.parsing.AbstractKotlinParsing`                                    |

##### `vtable stub` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location            |
| -----: | ----: | ------------: | ------: | -------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `putVal` | `java.util.HashMap` |

##### `__psynch_mutexwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -83.1% |   -64 | 100.0% | 77 → 13 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                  | Location    |
| -----: | ----: | -----: | ------: | ----------------------- | ----------- |
| -80.6% |   -50 | 100.0% | 62 → 12 | `PlatformMonitor::wait` | `<unknown>` |

##### `inflate_fast` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -32.9% |   -23 | 100.0% | 70 → 47 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
|  -80.0% |    -4 | 22.7% → 14.3% |   5 → 1 | `MemAllocator::allocate`                      | `<unknown>` |
| removed |    -3 |  13.6% → 0.0% |   3 → 0 | `MarkBitMap::do_clear`                        | `<unknown>` |
| removed |    -2 |   9.1% → 0.0% |   2 → 0 | `MethodLiveness::BasicBlock::get_liveness_at` | `<unknown>` |
| removed |    -2 |   9.1% → 0.0% |   2 → 0 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `BlockListBuilder::mark_loops`                | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                           | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------- | ----------- |
|  -66.7% |    -6 | 64.3% → 100.0% |   9 → 3 | `WorkerThread::run`              | `<unknown>` |
| removed |    -2 |   14.3% → 0.0% |   2 → 0 | `GenericWaitBarrier::Cell::wait` | `<unknown>` |
| removed |    -2 |   14.3% → 0.0% |   2 → 0 | `WorkerThreads::run_task`        | `<unknown>` |
| removed |    -1 |    7.1% → 0.0% |   1 → 0 | `SafepointSynchronize::begin`    | `<unknown>` |

##### `LinearScanWalker::alloc_free_reg` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -76.9% |   -10 | 100.0% |  13 → 3 | `LinearScanWalker::activate_current` | `<unknown>` |

##### `swtch_pri` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                                                                                                                                                                                                                                                           | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| removed |    -5 | 55.6% → 0.0% |   5 → 0 | `bool ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::internal_insert_get<G1CodeRootSetHashTable::HashTableLookUp, bool ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::insert<G1CodeRootSetHashTable::HashTableLookUp>(Thread*, G1CodeRootSetHashTable::HashTableLookUp&, nmethod* const&, bool*, bool*)::NOP>` | `<unknown>` |
| removed |    -4 | 44.4% → 0.0% |   4 → 0 | `TaskTerminator::offer_termination`                                                                                                                                                                                                                                                                                                              | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                            | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -7 | 87.5% → 0.0% |   7 → 0 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |

##### `CodeCache::make_marked_nmethods_deoptimized` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                  | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------- | ----------- |
| -87.5% |    -7 | 100.0% |   8 → 1 | `Deoptimization::deoptimize_all_marked` | `<unknown>` |

##### `IndexSetIterator::advance_and_next` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| removed |    -3 |  16.7% → 0.0% |   3 → 0 | `PhaseChaitin::Select`                         | `<unknown>` |
|  -50.0% |    -2 | 22.2% → 18.2% |   4 → 2 | `PhaseChaitin::build_ifg_physical`             | `<unknown>` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `PhaseChaitin::compute_initial_block_pressure` | `<unknown>` |
|  -25.0% |    -1 | 22.2% → 27.3% |   4 → 3 | `PhaseIFG::SquareUp`                           | `<unknown>` |
| +100.0% |    +1 |  5.6% → 18.2% |   1 → 2 | `PhaseIFG::effective_degree`                   | `<unknown>` |

##### `Dictionary::find` (`<unknown>`)

| Change | Delta |     % | Samples | Caller                                                       | Location    |
| -----: | ----: | ----: | ------: | ------------------------------------------------------------ | ----------- |
| -66.7% |    -4 | 66.7% |   6 → 2 | `SystemDictionary::resolve_instance_class_or_null`           | `<unknown>` |
| -66.7% |    -2 | 33.3% |   3 → 1 | `SystemDictionary::find_constrained_instance_or_array_klass` | `<unknown>` |

##### `getNode` (`java.util.HashMap`)

|  Change | Delta |              % | Samples | Caller | Location                  |
| ------: | ----: | -------------: | ------: | ------ | ------------------------- |
|  -83.3% |    -5 | 85.7% → 100.0% |   6 → 1 | `get`  | `java.util.HashMap`       |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `get`  | `java.util.LinkedHashMap` |

##### `PhaseChaitin::build_ifg_physical` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -31.3% |    -5 | 100.0% | 16 → 11 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseChaitin::elide_copy` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| -33.3% |    -5 | 100.0% | 15 → 10 | `PhaseChaitin::post_allocate_copy_removal` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| -62.5% |    -5 | 100.0% |   8 → 3 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                        |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `<init>` | `java.io.ByteArrayOutputStream` |

##### `G1CardSet::add_to_howl` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `G1CardSet::add_card` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                       | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------------- | ----------- |
| removed |    -2 |   40.0% → 0.0% |   2 → 0 | `G1ScanHRForRegionClosure::scan_memregion`   | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `G1ParEvacuateFollowersClosure::do_void`     | `<unknown>` |
|  -50.0% |    -1 | 40.0% → 100.0% |   2 → 1 | `G1ParScanThreadState::steal_and_trim_queue` | `<unknown>` |

##### `InstanceKlass::find_method_index` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
|  -38.5% |    -5 | 92.9% → 80.0% |  13 → 8 | `InstanceKlass::uncached_lookup_method` | `<unknown>` |
| +100.0% |    +1 |  7.1% → 20.0% |   1 → 2 | `InstanceKlass::find_method`            | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_fixed` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `MultiNode::is_CFG` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                 | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------- | ----------- |
| removed |    -2 |   33.3% → 0.0% |   2 → 0 | `PhaseIdealLoop::Dominators`           | `<unknown>` |
|  -33.3% |    -1 | 50.0% → 100.0% |   3 → 2 | `PhaseIdealLoop::build_and_optimize`   | `<unknown>` |
| removed |    -1 |   16.7% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_loop_tree_impl` | `<unknown>` |

##### `PhaseChaitin::Simplify` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseIterGVN::add_users_to_worklist` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------- |
| removed |    -2 |   40.0% → 0.0% |   2 → 0 | `PhaseIterGVN::PhaseIterGVN`  | `<unknown>` |
|  -66.7% |    -2 | 60.0% → 100.0% |   3 → 1 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| -44.4% |    -4 | 90.0% → 71.4% |   9 → 5 | `IntervalWalker::walk_to`     | `<unknown>` |
|    new |    +1 |  0.0% → 14.3% |   0 → 1 | `LinearScan::compute_oop_map` | `<unknown>` |

##### `LinearScanWalker::split_before_usage` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| -60.0% |    -3 | 62.5% → 40.0% |   5 → 2 | `LinearScanWalker::alloc_free_reg` | `<unknown>` |

##### `MethodLiveness::BasicBlock::compute_gen_kill_single` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                               | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `MethodLiveness::BasicBlock::compute_gen_kill_range` | `<unknown>` |

##### `PhaseCFG::build_cfg` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller               | Location    |
| ------: | ----: | ------------: | ------: | -------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseCFG::PhaseCFG` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -30.0% |    -3 | 100.0% |  10 → 7 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_tree_impl` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `PhaseIdealLoop::build_loop_tree` | `<unknown>` |

##### `PhaseLive::compute` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -27.3% |    -3 | 100.0% |  11 → 8 | `PhaseChaitin::Register_Allocate` | `<unknown>` |

##### `PhaseOutput::BuildOopMaps` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -50.0% |    -3 | 100.0% |   6 → 3 | `PhaseOutput::Output` | `<unknown>` |

##### `ProjNode::is_CFG` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                               | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseIdealLoop::Dominators`         | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_loop_late`    | `<unknown>` |

##### `RegMask::is_misaligned_pair` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `PhaseChaitin::gather_lrg_masks`   | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `PhaseChaitin::use_prior_register` | `<unknown>` |

##### `RegionNode::Ideal` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseIterGVN::transform_old` | `<unknown>` |

##### `TypeInstPtr::hash` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------- | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `Dict::Insert`               | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `NodeHash::hash_find_insert` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `Type::hashcons`             | `<unknown>` |

##### `SignatureStream::next` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                    | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------- | ----------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `ArgumentSizeComputer::ArgumentSizeComputer`              | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `SignatureStream::SignatureStream`                        | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `ciSignature::ciSignature`                                | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `void SignatureIterator::do_parameters_on<Fingerprinter>` | `<unknown>` |

##### `__psynch_cvbroad` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                               | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------ | ----------- |
|  -66.7% |    -2 | 60.0% → 100.0% |   3 → 1 | `CompileBroker::create_compile_task` | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `TaskTerminator::offer_termination`  | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `VMThread::wait_for_operation`       | `<unknown>` |

##### `__psynch_mutexdrop` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `forward_copy_longs` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                             | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `arrayof_jlong_disjoint_arraycopy` | `<unknown>` |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `jbyte_disjoint_arraycopy`         | `<unknown>` |

##### `inflate` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -40.0% |    -4 | 100.0% |  10 → 6 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `mach_absolute_time` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                | Location    |
| ------: | ----: | -----------: | ------: | --------------------- | ----------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `os::elapsed_counter` | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `os::elapsedTime`     | `<unknown>` |

##### `BitMap::set_from` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                            | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `MethodLiveness::get_liveness_at` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `Parse::ensure_phi`               | `<unknown>` |

##### `PhiResolver::create_node` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `LIRGenerator::move_to_phi` | `<unknown>` |

##### `Symbol::decrement_refcount` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ciObjectFactory::remove_symbols`   | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `ClassFileParser::~ClassFileParser` | `<unknown>` |

##### `ValueRecorder<Metadata*>::maybe_find_index` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                     | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------ | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `OopRecorder::find_index`                  | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `DebugInformationRecorder::describe_scope` | `<unknown>` |

##### `fwd_copy_again` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                          | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
| -57.1% |    -4 | 100.0% → 75.0% |   7 → 3 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `CodeBuffer::copy_code_to`                      | `<unknown>` |

##### `analyzeMainLoop` (`org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`)

|  Change | Delta |             % | Samples | Caller    | Location                                                        |
| ------: | ----: | ------------: | ------: | --------- | --------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `analyze` | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer` |

##### `getApplicability` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$ResolutionResult`)

|  Change | Delta |             % | Samples | Caller                          | Location                                                 |
| ------: | ----: | ------------: | ------: | ------------------------------- | -------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `resolveCallAndSelectCandidate` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`)

| Change | Delta |      % | Samples | Caller           | Location                                               |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `preloadClasses` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `<clinit>` (`org.jetbrains.kotlin.backend.jvm.lower.TypeOperatorLowering$WhenMappings`)

|  Change | Delta |             % | Samples | Caller              | Location                                                      |
| ------: | ----: | ------------: | ------: | ------------------- | ------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `visitTypeOperator` | `org.jetbrains.kotlin.backend.jvm.lower.TypeOperatorLowering` |

##### `<init>` (`org.jetbrains.kotlin.backend.jvm.codegen.LineNumberMapper`)

|  Change | Delta |             % | Samples | Caller   | Location                                                     |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen` |

##### `<init>` (`org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`)

|  Change | Delta |             % | Samples | Caller   | Location                                                          |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl` |

##### `<init>` (`org.jetbrains.kotlin.fir.expressions.impl.FirLiteralExpressionImpl`)

|  Change | Delta |             % | Samples | Caller   | Location                                                             |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.fir.expressions.impl.FirLiteralExpressionImpl` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$ResolutionResult`)

|  Change | Delta |             % | Samples | Caller              | Location                                                 |
| ------: | ----: | ------------: | ------: | ------------------- | -------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `collectCandidates` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue`)

|  Change | Delta |             % | Samples | Caller   | Location                                                       |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue` |

##### `<init>` (`org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector$TypeResolutionResult`)

|  Change | Delta |             % | Samples | Caller   | Location                                                                                         |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector$TypeResolutionResult` |

##### `<init>` (`org.jetbrains.kotlin.ir.expressions.IrConst`)

|  Change | Delta |             % | Samples | Caller   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.ir.expressions.impl.IrConstImpl` |

##### `<init>` (`org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression`)

|  Change | Delta |             % | Samples | Caller   | Location                                                         |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.ir.expressions.IrFunctionAccessExpression` |

##### `<init>` (`org.jetbrains.kotlin.ir.types.IrTypeSubstitutor`)

|  Change | Delta |             % | Samples | Caller   | Location                                          |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.ir.types.IrTypeSubstitutor` |

##### `<init>` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector`)

|  Change | Delta |             % | Samples | Caller                        | Location                                                                     |
| ------: | ----: | ------------: | ------: | ----------------------------- | ---------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `addInitialSubtypeConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `<init>` (`org.jetbrains.kotlin.resolve.calls.inference.model.ConstraintSystemError`)

|  Change | Delta |             % | Samples | Caller   | Location                                                                |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintError` |

##### `<init>` (`org.jetbrains.org.objectweb.asm.tree.analysis.Frame`)

|  Change | Delta |             % | Samples | Caller            | Location                                                              |
| ------: | ----: | ------------: | ------: | ----------------- | --------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `_init_$lambda$0` | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer` |

##### `accept` (`org.jetbrains.kotlin.fir.FirLabel`)

|  Change | Delta |             % | Samples | Caller           | Location                                                              |
| ------: | ----: | ------------: | ------: | ---------------- | --------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `acceptChildren` | `org.jetbrains.kotlin.fir.declarations.impl.FirAnonymousFunctionImpl` |

##### `accept` (`org.jetbrains.kotlin.fir.expressions.FirReturnExpression`)

|  Change | Delta |             % | Samples | Caller           | Location                                                 |
| ------: | ----: | ------------: | ------: | ---------------- | -------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `acceptChildren` | `org.jetbrains.kotlin.fir.expressions.impl.FirBlockImpl` |

##### `accept` (`org.jetbrains.kotlin.ir.expressions.IrThrow`)

|  Change | Delta |             % | Samples | Caller           | Location                                                    |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `acceptChildren` | `org.jetbrains.kotlin.ir.expressions.IrContainerExpression` |

##### `acceptChildren` (`org.jetbrains.kotlin.fir.expressions.impl.FirWhenExpressionImpl`)

|  Change | Delta |             % | Samples | Caller                | Location                                                                          |
| ------: | ----: | ------------: | ------: | --------------------- | --------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `visitNestedElements` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `sanitizeStackTrace` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |      % | Samples | Caller                    | Location                         |
| -----: | ----: | -----: | ------: | ------------------------- | -------------------------------- |
| -42.9% |    -3 | 100.0% |   7 → 4 | `throwParameterIsNullNPE` | `kotlin.jvm.internal.Intrinsics` |

##### `inflate` (`java.util.zip.Inflater`)

|  Change | Delta |             % | Samples | Caller | Location                            |
| ------: | ----: | ------------: | ------: | ------ | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `read` | `java.util.zip.InflaterInputStream` |

##### `<init>` (`java.lang.StringBuilder`)

|  Change | Delta |             % | Samples | Caller               | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------- | -------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getInlineScopeInfo` | `org.jetbrains.kotlin.codegen.inline.InlineScopeUtilsKt` |

##### `<init>` (`java.math.MutableBigInteger`)

|  Change | Delta |             % | Samples | Caller          | Location               |
| ------: | ----: | ------------: | ------: | --------------- | ---------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `smallToString` | `java.math.BigInteger` |

##### `<init>` (`java.net.URI`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `[break_stack_range]` | `<unknown>` |

##### `<init>` (`java.net.URLClassLoader$2`)

|  Change | Delta |             % | Samples | Caller         | Location                  |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `findResource` | `java.net.URLClassLoader` |

##### `<init>` (`java.util.concurrent.locks.AbstractQueuedSynchronizer`)

|  Change | Delta |             % | Samples | Caller   | Location                                        |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `java.util.concurrent.locks.ReentrantLock$Sync` |

##### `<init>` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|  Change | Delta |             % | Samples | Caller   | Location                                     |
| ------: | ----: | ------------: | ------: | -------- | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `jdk.internal.org.objectweb.asm.ClassWriter` |

##### `<init>` (`kotlin.coroutines.jvm.internal.ContinuationImpl`)

|  Change | Delta |             % | Samples | Caller   | Location                                       |
| ------: | ----: | ------------: | ------: | -------- | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `kotlin.coroutines.jvm.internal.SuspendLambda` |

##### `add` (`kotlin.collections.builders.SetBuilder`)

|  Change | Delta |             % | Samples | Caller                                                              | Location                                                        |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | --------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `extractAllContainingTypeVariablesNoCaptureTypeProcessing$lambda$0` | `org.jetbrains.kotlin.resolve.calls.inference.InferenceUtilsKt` |

##### `checkAndAddEntry` (`java.util.zip.ZipFile$Source`)

|  Change | Delta |             % | Samples | Caller    | Location                       |
| ------: | ----: | ------------: | ------: | --------- | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `initCEN` | `java.util.zip.ZipFile$Source` |

##### `checkIsMutable` (`kotlin.collections.builders.ListBuilder`)

|  Change | Delta |             % | Samples | Caller | Location                                  |
| ------: | ----: | ------------: | ------: | ------ | ----------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `add`  | `kotlin.collections.builders.ListBuilder` |

##### `checkMethod` (`java.lang.invoke.MethodHandles$Lookup`)

|  Change | Delta |             % | Samples | Caller                  | Location                                |
| ------: | ----: | ------------: | ------: | ----------------------- | --------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getDirectMethodCommon` | `java.lang.invoke.MethodHandles$Lookup` |

##### `checkNotNull` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |             % | Samples | Caller      | Location                                                           |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `transform` | `org.jetbrains.kotlin.fir.expressions.FirPropertyAccessExpression` |

##### `decompress` (`jdk.internal.jimage.ImageLocation`)

|  Change | Delta |             % | Samples | Caller          | Location                               |
| ------: | ----: | ------------: | ------: | --------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getAttributes` | `jdk.internal.jimage.BasicImageReader` |

##### `descriptorToName` (`java.lang.invoke.TypeConvertingMethodAdapter`)

|  Change | Delta |             % | Samples | Caller | Location                                       |
| ------: | ----: | ------------: | ------: | ------ | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `cast` | `java.lang.invoke.TypeConvertingMethodAdapter` |

##### `digit` (`java.lang.CharacterDataLatin1`)

|  Change | Delta |             % | Samples | Caller  | Location              |
| ------: | ----: | ------------: | ------: | ------- | --------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `digit` | `java.lang.Character` |

##### `equals` (`kotlin.collections.EmptySet`)

|  Change | Delta |             % | Samples | Caller     | Location                         |
| ------: | ----: | ------------: | ------: | ---------- | -------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `areEqual` | `kotlin.jvm.internal.Intrinsics` |

##### `filter` (`java.lang.PublicMethods$MethodList`)

|  Change | Delta |             % | Samples | Caller                | Location          |
| ------: | ----: | ------------: | ------: | --------------------- | ----------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getMethodsRecursive` | `java.lang.Class` |

##### `G1CardSet::add_card` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                 | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| -50.0% |    -2 | 57.1% → 50.0% |   4 → 2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |
| -33.3% |    -1 | 42.9% → 50.0% |   3 → 2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`  | `<unknown>` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                               | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `G1ConcurrentMark::scan_root_region` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `G1CMRootRegionScanTask::work`       | `<unknown>` |

##### `G1CMTask::drain_global_stack` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CMBitMap::iterate` | `<unknown>` |

##### `G1CardSet::add_to_container` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CardSet::add_card` | `<unknown>` |

##### `G1ClearBitMapTask::G1ClearBitmapHRClosure::do_heap_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `G1CMTask::make_reference_grey` | `<unknown>` |

##### `G1PreBarrierStub::visit` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `LinearScan::compute_local_live_sets` | `<unknown>` |

##### `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassLoaderData::oops_do` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `G1CMObjArrayProcessor::process_slice` | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CMObjArrayProcessor::process_obj`   | `<unknown>` |

##### `I2C/C2I adapters(0x)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                                                        |
| ------: | ----: | ------------: | ------: | -------- | --------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.metadata.ProtoBuf$ValueParameter$Builder` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % |   Samples | Function                                         | Location                                      |
| ------: | ----: | ----------: | --------: | ------------------------------------------------ | --------------------------------------------- |
|  +41.0% |   +16 | 2.3% → 4.2% |   39 → 55 | `Matcher::match`                                 | `<unknown>`                                   |
|  +31.9% |   +15 | 2.8% → 4.8% |   47 → 62 | `Compile::optimize_loops`                        | `<unknown>`                                   |
|  +53.6% |   +15 | 1.7% → 3.3% |   28 → 43 | `Matcher::xform`                                 | `<unknown>`                                   |
|  +52.6% |   +10 | 1.1% → 2.2% |   19 → 29 | `tlv_get_addr`                                   | `<unknown>`                                   |
|   +8.2% |    +8 | 5.8% → 8.0% |  97 → 105 | `PhaseIdealLoop::build_and_optimize`             | `<unknown>`                                   |
|  +50.0% |    +8 | 1.0% → 1.8% |   16 → 24 | `PhaseIdealLoop::build_loop_late_post_work`      | `<unknown>`                                   |
|  +88.9% |    +8 | 0.5% → 1.3% |    9 → 17 | `nmethod::nmethod`                               | `<unknown>`                                   |
| +233.3% |    +7 | 0.2% → 0.8% |    3 → 10 | `LIR_Assembler::process_debug_info`              | `<unknown>`                                   |
| +140.0% |    +7 | 0.3% → 0.9% |    5 → 12 | `LIR_Assembler::record_non_safepoint_debug_info` | `<unknown>`                                   |
| +100.0% |    +7 | 0.4% → 1.1% |    7 → 14 | `Matcher::Label_Root`                            | `<unknown>`                                   |
|  +38.9% |    +7 | 1.1% → 1.9% |   18 → 25 | `Matcher::match_tree`                            | `<unknown>`                                   |
|   +7.1% |    +7 | 5.9% → 8.0% |  98 → 105 | `PhaseIdealLoop::PhaseIdealLoop`                 | `<unknown>`                                   |
|  +87.5% |    +7 | 0.5% → 1.1% |    8 → 15 | `PhaseIdealLoop::build_loop_early`               | `<unknown>`                                   |
|  +50.0% |    +7 | 0.8% → 1.6% |   14 → 21 | `nmethod::new_nmethod`                           | `<unknown>`                                   |
| +200.0% |    +6 | 0.2% → 0.7% |     3 → 9 | `Arena::contains`                                | `<unknown>`                                   |
| +600.0% |    +6 | 0.1% → 0.5% |     1 → 7 | `I2C/C2I adapters(0xbb)`                         | `<unknown>`                                   |
|   +5.2% |    +6 | 6.9% → 9.3% | 115 → 121 | `PhaseIdealLoop::optimize`                       | `<unknown>`                                   |
|  +11.3% |    +6 | 3.2% → 4.5% |   53 → 59 | `PhaseIterGVN::optimize`                         | `<unknown>`                                   |
| +200.0% |    +6 | 0.2% → 0.7% |     3 → 9 | `State::DFA`                                     | `<unknown>`                                   |
| +100.0% |    +6 | 0.4% → 0.9% |    6 → 12 | `accept`                                         | `org.jetbrains.kotlin.ir.declarations.IrFile` |

##### Compiler

|  Change | Delta |           % |   Samples | Function                                             | Location    |
| ------: | ----: | ----------: | --------: | ---------------------------------------------------- | ----------- |
|  +41.0% |   +16 | 2.3% → 4.2% |   39 → 55 | `Matcher::match`                                     | `<unknown>` |
|  +31.9% |   +15 | 2.8% → 4.8% |   47 → 62 | `Compile::optimize_loops`                            | `<unknown>` |
|  +53.6% |   +15 | 1.7% → 3.3% |   28 → 43 | `Matcher::xform`                                     | `<unknown>` |
|   +8.2% |    +8 | 5.8% → 8.0% |  97 → 105 | `PhaseIdealLoop::build_and_optimize`                 | `<unknown>` |
|  +50.0% |    +8 | 1.0% → 1.8% |   16 → 24 | `PhaseIdealLoop::build_loop_late_post_work`          | `<unknown>` |
| +233.3% |    +7 | 0.2% → 0.8% |    3 → 10 | `LIR_Assembler::process_debug_info`                  | `<unknown>` |
| +140.0% |    +7 | 0.3% → 0.9% |    5 → 12 | `LIR_Assembler::record_non_safepoint_debug_info`     | `<unknown>` |
| +100.0% |    +7 | 0.4% → 1.1% |    7 → 14 | `Matcher::Label_Root`                                | `<unknown>` |
|  +38.9% |    +7 | 1.1% → 1.9% |   18 → 25 | `Matcher::match_tree`                                | `<unknown>` |
|   +7.1% |    +7 | 5.9% → 8.0% |  98 → 105 | `PhaseIdealLoop::PhaseIdealLoop`                     | `<unknown>` |
|  +87.5% |    +7 | 0.5% → 1.1% |    8 → 15 | `PhaseIdealLoop::build_loop_early`                   | `<unknown>` |
|   +5.2% |    +6 | 6.9% → 9.3% | 115 → 121 | `PhaseIdealLoop::optimize`                           | `<unknown>` |
|  +11.3% |    +6 | 3.2% → 4.5% |   53 → 59 | `PhaseIterGVN::optimize`                             | `<unknown>` |
|     new |    +5 | 0.0% → 0.4% |     0 → 5 | `PhaseIdealLoop::compute_lca_of_uses`                | `<unknown>` |
|     new |    +5 | 0.0% → 0.4% |     0 → 5 | `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` | `<unknown>` |
|  +21.7% |    +5 | 1.4% → 2.1% |   23 → 28 | `ciEnv::register_method`                             | `<unknown>` |
|  +50.0% |    +4 | 0.5% → 0.9% |    8 → 12 | `ConnectionGraph::do_analysis`                       | `<unknown>` |
|  +66.7% |    +4 | 0.4% → 0.8% |    6 → 10 | `LinearScan::build_intervals`                        | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.5% |     3 → 7 | `LinearScan::compute_debug_info_for_scope`           | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |     0 → 4 | `Matcher::match_sfpt`                                | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                               | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------ | ----------- |
|  +52.6% |   +10 | 1.1% → 2.2% | 19 → 29 | `tlv_get_addr`                                         | `<unknown>` |
|  +88.9% |    +8 | 0.5% → 1.3% |  9 → 17 | `nmethod::nmethod`                                     | `<unknown>` |
|  +50.0% |    +7 | 0.8% → 1.6% | 14 → 21 | `nmethod::new_nmethod`                                 | `<unknown>` |
| +200.0% |    +6 | 0.2% → 0.7% |   3 → 9 | `Arena::contains`                                      | `<unknown>` |
| +200.0% |    +6 | 0.2% → 0.7% |   3 → 9 | `State::DFA`                                           | `<unknown>` |
|  +62.5% |    +5 | 0.5% → 1.0% |  8 → 13 | `pthread_jit_write_protect_np`                         | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `ClassFileParser::skip_over_field_signature`           | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `MethodData::initialize`                               | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `Parse::build_exits`                                   | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `State::_sub_Op_ConI`                                  | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `__vfprintf`                                           | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `_vsnprintf`                                           | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `klassVtable::initialize_vtable`                       | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `klassVtable::initialize_vtable_and_check_constraints` | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `os::vsnprintf`                                        | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `BarrierSetNMethod::nmethod_stub_entry_barrier`        | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `ClassVerifier::verify_field_instructions`             | `<unknown>` |
|  +33.3% |    +3 | 0.5% → 0.9% |  9 → 12 | `GlobalValueNumbering::GlobalValueNumbering`           | `<unknown>` |
| +150.0% |    +3 | 0.1% → 0.4% |   2 → 5 | `ImmutableOopMapBuilder::build`                        | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `InterpreterRuntime::anewarray`                        | `<unknown>` |

##### Ours

|  Change | Delta |           % | Samples | Function                           | Location                                                                          |
| ------: | ----: | ----------: | ------: | ---------------------------------- | --------------------------------------------------------------------------------- |
| +100.0% |    +6 | 0.4% → 0.9% |  6 → 12 | `accept`                           | `org.jetbrains.kotlin.ir.declarations.IrFile`                                     |
|     new |    +6 | 0.0% → 0.5% |   0 → 6 | `acceptChildren`                   | `org.jetbrains.kotlin.ir.declarations.IrClass`                                    |
| +300.0% |    +6 | 0.1% → 0.6% |   2 → 8 | `acceptChildren`                   | `org.jetbrains.kotlin.ir.declarations.IrPackageFragment`                          |
| +166.7% |    +5 | 0.2% → 0.6% |   3 → 8 | `accept`                           | `org.jetbrains.kotlin.fir.expressions.FirAnonymousFunctionExpression`             |
| +166.7% |    +5 | 0.2% → 0.6% |   3 → 8 | `fixVariable`                      | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`            |
| +166.7% |    +5 | 0.2% → 0.6% |   3 → 8 | `fixVariableIfReady`               | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`            |
| +166.7% |    +5 | 0.2% → 0.6% |   3 → 8 | `mapSignature`                     | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`                  |
| +166.7% |    +5 | 0.2% → 0.6% |   3 → 8 | `mapSignature$default`             | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`                  |
| +250.0% |    +5 | 0.1% → 0.5% |   2 → 7 | `visitAnonymousFunction`           | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
| +250.0% |    +5 | 0.1% → 0.5% |   2 → 7 | `visitAnonymousFunctionExpression` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `writeParameter`                   | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`                  |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `accept`                           | `org.jetbrains.kotlin.fir.declarations.FirValueParameter`                         |
|  +66.7% |    +4 | 0.4% → 0.8% |  6 → 10 | `accept`                           | `org.jetbrains.kotlin.fir.expressions.FirArgumentList`                            |
|  +80.0% |    +4 | 0.3% → 0.7% |   5 → 9 | `accept`                           | `org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`                               |
|  +66.7% |    +4 | 0.4% → 0.8% |  6 → 10 | `acceptChildren`                   | `org.jetbrains.kotlin.fir.expressions.impl.FirResolvedArgumentList`               |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `addDeclarationProto`              | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer`                     |
| +100.0% |    +4 | 0.2% → 0.6% |   4 → 8 | `compileInlineFunction`            | `org.jetbrains.kotlin.backend.jvm.codegen.IrSourceCompilerForInline`              |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `functionProto`                    | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer`                     |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `packagePartProto`                 | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer`                     |
|  +50.0% |    +4 | 0.5% → 0.9% |  8 → 12 | `processConstraints`               | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`      |

##### Standard library

|  Change | Delta |           % | Samples | Function                      | Location                                                 |
| ------: | ----: | ----------: | ------: | ----------------------------- | -------------------------------------------------------- |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `linkToTargetMethod`          | `java.lang.invoke.Invokers$Holder`                       |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `newInvokeSpecial`            | `java.lang.invoke.DirectMethodHandle$Holder`             |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `<init>`                      | `java.util.ArrayList`                                    |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `addMethod`                   | `java.lang.invoke.InvokerBytecodeGenerator`              |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `append`                      | `java.lang.StringBuilder`                                |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `asType`                      | `java.lang.invoke.MethodHandle`                          |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `asTypeUncached`              | `java.lang.invoke.MethodHandle`                          |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `collectionSizeOrDefault`     | `kotlin.collections.CollectionsKt__IterablesKt`          |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `compileToBytecode`           | `java.lang.invoke.LambdaForm`                            |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `emitStaticInvoke`            | `java.lang.invoke.InvokerBytecodeGenerator`              |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `generateCustomizedCodeBytes` | `java.lang.invoke.InvokerBytecodeGenerator`              |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `hasNext`                     | `kotlin.collections.ReversedListReadOnly$listIterator$1` |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `invokeStatic`                | `java.lang.invoke.DirectMethodHandle$Holder`             |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `makePairwiseConvert`         | `java.lang.invoke.MethodHandleImpl`                      |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `makePairwiseConvertByEditor` | `java.lang.invoke.MethodHandleImpl`                      |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `parseAnnotation2`            | `sun.reflect.annotation.AnnotationParser`                |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `parseAnnotations`            | `sun.reflect.annotation.AnnotationParser`                |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `parseAnnotations2`           | `sun.reflect.annotation.AnnotationParser`                |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `toList`                      | `kotlin.sequences.SequencesKt___SequencesKt`             |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `toString`                    | `java.lang.Long`                                         |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                              | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------- | ----------- |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `G1CollectedHeap::register_nmethod`                                                                                   | `<unknown>` |
|  +40.0% |    +4 | 0.6% → 1.1% | 10 → 14 | `void G1CMTask::process_grey_task_entry<true>`                                                                        | `<unknown>` |
|  +37.5% |    +3 | 0.5% → 0.8% |  8 → 11 | `G1CMBitMap::iterate`                                                                                                 | `<unknown>` |
|  +60.0% |    +3 | 0.3% → 0.6% |   5 → 8 | `G1CMTask::drain_local_queue`                                                                                         | `<unknown>` |
|  +60.0% |    +3 | 0.3% → 0.6% |   5 → 8 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                        | `<unknown>` |
|  +14.3% |    +2 | 0.8% → 1.2% | 14 → 16 | `G1CMConcurrentMarkingTask::work`                                                                                     | `<unknown>` |
|  +14.3% |    +2 | 0.8% → 1.2% | 14 → 16 | `G1CMTask::do_marking_step`                                                                                           | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CMObjArrayProcessor::process_obj`                                                                                  | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSet::coarsen_container`                                                                                        | `<unknown>` |
|  +50.0% |    +1 | 0.1% → 0.2% |   2 → 3 | `G1CardSetHashTable::get_or_add`                                                                                      | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSetHashTable::grow`                                                                                            | `<unknown>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `G1CodeRootSet::add`                                                                                                  | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object`                                        | `<unknown>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `G1RootProcessor::evacuate_roots`                                                                                     | `<unknown>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `G1RootProcessor::process_java_roots`                                                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `g1_post_barrier_slow`                                                                                                | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `void OopOopIterateBoundedDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                        | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                | `<unknown>` |

##### JIT

|  Change | Delta |           % | Samples | Function                 | Location    |
| ------: | ----: | ----------: | ------: | ------------------------ | ----------- |
| +600.0% |    +6 | 0.1% → 0.5% |   1 → 7 | `I2C/C2I adapters(0xbb)` | `<unknown>` |
|  +75.0% |    +3 | 0.2% → 0.5% |   4 → 7 | `I2C/C2I adapters(0xb)`  | `<unknown>` |
| +100.0% |    +1 | 0.1% → 0.2% |   1 → 2 | `I2C/C2I adapters`       | `<unknown>` |
|  +50.0% |    +1 | 0.1% → 0.2% |   2 → 3 | `itable stub`            | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `vtable stub`            | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |     Samples | Function                                   | Location                                                |
| -----: | ----: | ------------: | ----------: | ------------------------------------------ | ------------------------------------------------------- |
| -21.7% |  -240 | 66.3% → 66.5% | 1,108 → 868 | `_pthread_start`                           | `<unknown>`                                             |
| -21.7% |  -240 | 66.2% → 66.4% | 1,107 → 867 | `thread_native_entry`                      | `<unknown>`                                             |
| -21.7% |  -240 | 66.3% → 66.5% | 1,108 → 868 | `thread_start`                             | `<unknown>`                                             |
| -21.6% |  -239 | 66.1% → 66.4% | 1,106 → 867 | `Thread::call_run`                         | `<unknown>`                                             |
| -15.9% |  -154 | 57.8% → 62.2% |   966 → 812 | `JavaThread::thread_main_inner`            | `<unknown>`                                             |
| -15.3% |  -147 | 57.4% → 62.2% |   959 → 812 | `CompileBroker::compiler_thread_loop`      | `<unknown>`                                             |
| -22.8% |  -125 | 32.8% → 32.4% |   548 → 423 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`             |
| -22.8% |  -125 | 32.8% → 32.4% |   548 → 423 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`             |
| -12.8% |  -117 | 54.8% → 61.2% |   916 → 799 | `CompileBroker::invoke_compiler_on_method` | `<unknown>`                                             |
| -16.5% |   -69 | 24.9% → 26.7% |   417 → 348 | `invoke`                                   | `java.lang.reflect.Method`                              |
| -16.5% |   -69 | 24.9% → 26.7% |   417 → 348 | `invoke`                                   | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| -16.5% |   -69 | 24.9% → 26.7% |   417 → 348 | `invokeImpl`                               | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| -16.4% |   -68 | 24.8% → 26.6% |   415 → 347 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
| -16.3% |   -68 | 24.9% → 26.7% |   416 → 348 | `invoke`                                   | `java.lang.invoke.LambdaForm$MH.0x0000007001009800`     |
| -16.3% |   -68 | 24.9% → 26.7% |   416 → 348 | `invokeExact_MT`                           | `java.lang.invoke.Invokers$Holder`                      |
| -16.3% |   -68 | 24.9% → 26.7% |   416 → 348 | `invokeStatic`                             | `java.lang.invoke.LambdaForm$DMH`                       |
| -16.3% |   -68 | 24.9% → 26.7% |   416 → 348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
| -16.3% |   -68 | 24.9% → 26.7% |   416 → 348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`  |
| -16.2% |   -67 | 24.7% → 26.5% |   413 → 346 | `doMainNoExit`                             | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
| -16.2% |   -67 | 24.8% → 26.6% |   414 → 347 | `doMainNoExit$default`                     | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### Compiler

| Change | Delta |             % |   Samples | Function                                    | Location    |
| -----: | ----: | ------------: | --------: | ------------------------------------------- | ----------- |
| -15.3% |  -147 | 57.4% → 62.2% | 959 → 812 | `CompileBroker::compiler_thread_loop`       | `<unknown>` |
| -12.8% |  -117 | 54.8% → 61.2% | 916 → 799 | `CompileBroker::invoke_compiler_on_method`  | `<unknown>` |
| -10.6% |   -66 | 37.3% → 42.8% | 624 → 558 | `C2Compiler::compile_method`                | `<unknown>` |
| -10.5% |   -65 | 37.1% → 42.6% | 621 → 556 | `Compile::Compile`                          | `<unknown>` |
| -18.4% |   -46 | 15.0% → 15.6% | 250 → 204 | `Compilation::compile_java_method`          | `<unknown>` |
| -15.1% |   -41 | 16.2% → 17.6% | 271 → 230 | `Compilation::Compilation`                  | `<unknown>` |
| -14.8% |   -40 | 16.1% → 17.6% | 270 → 230 | `Compilation::compile_method`               | `<unknown>` |
| -10.5% |   -33 | 18.7% → 21.5% | 313 → 280 | `Compile::Code_Gen`                         | `<unknown>` |
| -68.3% |   -28 |   2.5% → 1.0% |   41 → 13 | `CompileQueue::get`                         | `<unknown>` |
| -22.5% |   -23 |          6.1% |  102 → 79 | `Compilation::build_hir`                    | `<unknown>` |
| -28.8% |   -23 |   4.8% → 4.4% |   80 → 57 | `GraphBuilder::GraphBuilder`                | `<unknown>` |
| -77.8% |   -21 |   1.6% → 0.5% |    27 → 6 | `CompilationPolicy::event`                  | `<unknown>` |
| -83.3% |   -20 |   1.4% → 0.3% |    24 → 4 | `CompileBroker::compile_method`             | `<unknown>` |
| -26.7% |   -20 |   4.5% → 4.2% |   75 → 55 | `GraphBuilder::iterate_all_blocks`          | `<unknown>` |
| -26.0% |   -19 |   4.4% → 4.1% |   73 → 54 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| -85.7% |   -18 |   1.3% → 0.2% |    21 → 3 | `CompileBroker::compile_method_base`        | `<unknown>` |
| -41.9% |   -18 |   2.6% → 1.9% |   43 → 25 | `IntervalWalker::walk_to`                   | `<unknown>` |
| -48.6% |   -18 |   2.2% → 1.5% |   37 → 19 | `ciBytecodeStream::get_method`              | `<unknown>` |
| -16.0% |   -16 |   6.0% → 6.4% |  100 → 84 | `Compilation::emit_lir`                     | `<unknown>` |
| -37.5% |   -15 |   2.4% → 1.9% |   40 → 25 | `LinearScan::allocate_registers`            | `<unknown>` |

##### Native

| Change | Delta |             % |     Samples | Function                                        | Location    |
| -----: | ----: | ------------: | ----------: | ----------------------------------------------- | ----------- |
| -21.7% |  -240 | 66.3% → 66.5% | 1,108 → 868 | `_pthread_start`                                | `<unknown>` |
| -21.7% |  -240 | 66.2% → 66.4% | 1,107 → 867 | `thread_native_entry`                           | `<unknown>` |
| -21.7% |  -240 | 66.3% → 66.5% | 1,108 → 868 | `thread_start`                                  | `<unknown>` |
| -21.6% |  -239 | 66.1% → 66.4% | 1,106 → 867 | `Thread::call_run`                              | `<unknown>` |
| -15.9% |  -154 | 57.8% → 62.2% |   966 → 812 | `JavaThread::thread_main_inner`                 | `<unknown>` |
| -83.1% |   -64 |   4.6% → 1.0% |     77 → 13 | `__psynch_mutexwait`                            | `<unknown>` |
| -83.1% |   -64 |   4.6% → 1.0% |     77 → 13 | `_pthread_mutex_firstfit_lock_slow`             | `<unknown>` |
| -54.4% |   -62 |   6.8% → 4.0% |    114 → 52 | `WorkerThread::run`                             | `<unknown>` |
| -80.6% |   -58 |   4.3% → 1.1% |     72 → 14 | `PlatformMonitor::wait`                         | `<unknown>` |
| -80.6% |   -50 |   3.7% → 0.9% |     62 → 12 | `__psynch_cvwait`                               | `<unknown>` |
| -15.1% |   -41 | 16.3% → 17.7% |   272 → 231 | `Compiler::compile_method`                      | `<unknown>` |
| -86.1% |   -31 |   2.2% → 0.4% |      36 → 5 | `Mutex::lock`                                   | `<unknown>` |
| -73.2% |   -30 |   2.5% → 0.8% |     41 → 11 | `Monitor::wait`                                 | `<unknown>` |
| -35.7% |   -30 |   5.0% → 4.1% |     84 → 54 | `Parse::do_all_blocks`                          | `<unknown>` |
| -33.7% |   -29 |   5.1% → 4.4% |     86 → 57 | `Parse::Parse`                                  | `<unknown>` |
| -34.9% |   -29 |   5.0% → 4.1% |     83 → 54 | `Parse::do_one_block`                           | `<unknown>` |
| -33.7% |   -29 |   5.1% → 4.4% |     86 → 57 | `ParseGenerator::generate`                      | `<unknown>` |
| -87.1% |   -27 |   1.9% → 0.3% |      31 → 4 | `Monitor::wait_without_safepoint_check`         | `<unknown>` |
| -26.1% |   -24 |   5.5% → 5.2% |     92 → 68 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |
| -80.0% |   -24 |   1.8% → 0.5% |      30 → 6 | `ThreadCritical::ThreadCritical`                | `<unknown>` |

##### Ours

| Change | Delta |             % |   Samples | Function                                   | Location                                                    |
| -----: | ----: | ------------: | --------: | ------------------------------------------ | ----------------------------------------------------------- |
| -22.8% |  -125 | 32.8% → 32.4% | 548 → 423 | `main`                                     | `org.jetbrains.kotlin.preloading.Preloader`                 |
| -22.8% |  -125 | 32.8% → 32.4% | 548 → 423 | `run`                                      | `org.jetbrains.kotlin.preloading.Preloader`                 |
| -16.4% |   -68 | 24.8% → 26.6% | 415 → 347 | `doMain`                                   | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| -16.3% |   -68 | 24.9% → 26.7% | 416 → 348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| -16.3% |   -68 | 24.9% → 26.7% | 416 → 348 | `main`                                     | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`      |
| -16.2% |   -67 | 24.7% → 26.5% | 413 → 346 | `doMainNoExit`                             | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| -16.2% |   -67 | 24.8% → 26.6% | 414 → 347 | `doMainNoExit$default`                     | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| -16.2% |   -67 | 24.7% → 26.5% | 413 → 346 | `exec`                                     | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| -16.1% |   -63 | 23.4% → 25.2% | 392 → 329 | `runPhasedPipeline`                        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| -15.7% |   -62 | 23.6% → 25.4% | 394 → 332 | `doExecutePhased`                          | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| -15.7% |   -62 | 23.6% → 25.4% | 394 → 332 | `execImpl`                                 | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| -15.6% |   -61 | 23.4% → 25.4% | 392 → 331 | `execute`                                  | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| -15.6% |   -61 | 23.4% → 25.4% | 392 → 331 | `executeAndReturnPipeLineArtifact`         | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| -15.6% |   -61 | 23.4% → 25.4% | 392 → 331 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| -15.5% |   -60 | 23.2% → 25.1% | 388 → 328 | `invoke`                                   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |
| -15.5% |   -60 | 23.2% → 25.1% | 388 → 328 | `invoke`                                   | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`     |
| -15.5% |   -60 | 23.2% → 25.1% | 388 → 328 | `invokeToplevel`                           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`        |
| -15.5% |   -60 | 23.2% → 25.1% | 388 → 328 | `phaseBody`                                | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`           |
| -43.1% |   -56 |   7.8% → 5.7% |  130 → 74 | `loadAllClassesFromJars`                   | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils`      |
| -43.1% |   -56 |   7.8% → 5.7% |  130 → 74 | `preloadClasses`                           | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils`      |

##### Standard library

|  Change | Delta |             % |   Samples | Function            | Location                                            |
| ------: | ----: | ------------: | --------: | ------------------- | --------------------------------------------------- |
|  -16.5% |   -69 | 24.9% → 26.7% | 417 → 348 | `invoke`            | `java.lang.reflect.Method`                          |
|  -16.5% |   -69 | 24.9% → 26.7% | 417 → 348 | `invoke`            | `jdk.internal.reflect.DirectMethodHandleAccessor`   |
|  -16.5% |   -69 | 24.9% → 26.7% | 417 → 348 | `invokeImpl`        | `jdk.internal.reflect.DirectMethodHandleAccessor`   |
|  -16.3% |   -68 | 24.9% → 26.7% | 416 → 348 | `invoke`            | `java.lang.invoke.LambdaForm$MH.0x0000007001009800` |
|  -16.3% |   -68 | 24.9% → 26.7% | 416 → 348 | `invokeExact_MT`    | `java.lang.invoke.Invokers$Holder`                  |
|  -16.3% |   -68 | 24.9% → 26.7% | 416 → 348 | `invokeStatic`      | `java.lang.invoke.LambdaForm$DMH`                   |
|  -28.9% |   -28 |   5.8% → 5.3% |   97 → 69 | `read`              | `java.io.FilterInputStream`                         |
|  -28.9% |   -28 |   5.8% → 5.3% |   97 → 69 | `read`              | `java.util.zip.ZipInputStream`                      |
|  -27.8% |   -27 |   5.8% → 5.4% |   97 → 70 | `read`              | `java.util.zip.InflaterInputStream`                 |
|  -27.4% |   -26 |   5.7% → 5.3% |   95 → 69 | `inflate`           | `java.util.zip.Inflater`                            |
|  -28.7% |   -25 |   5.2% → 4.8% |   87 → 62 | `loadClass`         | `java.lang.ClassLoader`                             |
|  -25.8% |   -24 |   5.6% → 5.3% |   93 → 69 | `inflateBytesBytes` | `java.util.zip.Inflater`                            |
|  -23.4% |   -18 |   4.6% → 4.5% |   77 → 59 | `defineClass`       | `java.lang.ClassLoader`                             |
|  -21.3% |   -16 |          4.5% |   75 → 59 | `defineClass1`      | `java.lang.ClassLoader`                             |
|  -42.3% |   -11 |   1.6% → 1.1% |   26 → 15 | `getValue`          | `kotlin.SynchronizedLazyImpl`                       |
| removed |    -7 |   0.4% → 0.0% |     7 → 0 | `<init>`            | `java.io.ByteArrayOutputStream`                     |
|  -85.7% |    -6 |   0.4% → 0.1% |     7 → 1 | `get`               | `java.util.HashMap`                                 |
|  -85.7% |    -6 |   0.4% → 0.1% |     7 → 1 | `getNode`           | `java.util.HashMap`                                 |
|  -35.3% |    -6 |   1.0% → 0.8% |   17 → 11 | `getValue`          | `kotlin.UnsafeLazyImpl`                             |
|  -75.0% |    -6 |   0.5% → 0.2% |     8 → 2 | `toByteArray`       | `java.io.ByteArrayOutputStream`                     |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                     | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -72.2% |   -39 | 3.2% → 1.1% | 54 → 15 | `G1EvacuateRegionsBaseTask::work`                                                                                            | `<unknown>` |
|  -76.3% |   -29 | 2.3% → 0.7% |  38 → 9 | `G1EvacuateRegionsTask::evacuate_live_objects`                                                                               | `<unknown>` |
|  -76.3% |   -29 | 2.3% → 0.7% |  38 → 9 | `G1ParEvacuateFollowersClosure::do_void`                                                                                     | `<unknown>` |
|  -88.2% |   -15 | 1.0% → 0.2% |  17 → 2 | `G1ParEvacuateFollowersClosure::offer_termination`                                                                           | `<unknown>` |
|  -60.0% |   -15 | 1.5% → 0.8% | 25 → 10 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `<unknown>` |
|  -45.5% |   -15 | 2.0% → 1.4% | 33 → 18 | `HeapRegionManager::par_iterate`                                                                                             | `<unknown>` |
|  -77.8% |   -14 | 1.1% → 0.3% |  18 → 4 | `G1ParScanThreadState::steal_and_trim_queue`                                                                                 | `<unknown>` |
|  -37.9% |   -11 | 1.7% → 1.4% | 29 → 18 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region`                                           | `<unknown>` |
|  -39.3% |   -11 | 1.7% → 1.3% | 28 → 17 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                                     | `<unknown>` |
|  -37.9% |   -11 | 1.7% → 1.4% | 29 → 18 | `G1RebuildRSAndScrubTask::work`                                                                                              | `<unknown>` |
|  -47.6% |   -10 | 1.3% → 0.8% | 21 → 11 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                       | `<unknown>` |
| removed |    -9 | 0.5% → 0.0% |   9 → 0 | `G1CodeBlobClosure::do_code_blob`                                                                                            | `<unknown>` |
| removed |    -9 | 0.5% → 0.0% |   9 → 0 | `G1CodeRootSet::nmethods_do`                                                                                                 | `<unknown>` |
| removed |    -9 | 0.5% → 0.0% |   9 → 0 | `G1CollectedHeap::par_iterate_regions_array`                                                                                 | `<unknown>` |
| removed |    -9 | 0.5% → 0.0% |   9 → 0 | `G1RemSet::scan_collection_set_code_roots`                                                                                   | `<unknown>` |
| removed |    -9 | 0.5% → 0.0% |   9 → 0 | `G1ScanAndCountCodeBlobClosure::do_code_blob`                                                                                | `<unknown>` |
| removed |    -9 | 0.5% → 0.0% |   9 → 0 | `G1ScanCodeRootsClosure::do_heap_region`                                                                                     | `<unknown>` |
| removed |    -8 | 0.5% → 0.0% |   8 → 0 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |
| removed |    -7 | 0.4% → 0.0% |   7 → 0 | `G1CollectedHeap::do_collection_pause_at_safepoint_helper`                                                                   | `<unknown>` |
|  -58.3% |    -7 | 0.7% → 0.4% |  12 → 5 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |

##### JIT

|  Change | Delta |           % | Samples | Function               | Location    |
| ------: | ----: | ----------: | ------: | ---------------------- | ----------- |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `zero_blocks`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `I2C/C2I adapters(0x)` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Matcher::match` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| +41.0% |   +16 | 100.0% | 39 → 55 | `Compile::Code_Gen` | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| +31.9% |   +15 | 100.0% | 47 → 62 | `Compile::Optimize` | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

| Change | Delta |      % | Samples | Caller           | Location    |
| -----: | ----: | -----: | ------: | ---------------- | ----------- |
| +53.6% |   +15 | 100.0% | 28 → 43 | `Matcher::match` | `<unknown>` |

##### `tlv_get_addr` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                               | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
|     new |    +3 | 0.0% → 10.3% |   0 → 3 | `PhaseChaitin::build_ifg_physical`   | `<unknown>` |
|     new |    +2 |  0.0% → 6.9% |   0 → 2 | `TypeInstPtr::add_offset`            | `<unknown>` |
| removed |    -1 |  5.3% → 0.0% |   1 → 0 | `BlockBegin::BlockBegin`             | `<unknown>` |
| removed |    -1 |  5.3% → 0.0% |   1 → 0 | `BlockList::iterate_forward`         | `<unknown>` |
|     new |    +1 |  0.0% → 3.4% |   0 → 1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                           | Location    |
| -----: | ----: | -----: | -------: | -------------------------------- | ----------- |
|  +8.2% |    +8 | 100.0% | 97 → 105 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +50.0% |    +8 | 100.0% | 16 → 24 | `PhaseIdealLoop::build_loop_late` | `<unknown>` |

##### `nmethod::nmethod` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location    |
| -----: | ----: | -----: | ------: | ---------------------- | ----------- |
| +88.9% |    +8 | 100.0% |  9 → 17 | `nmethod::new_nmethod` | `<unknown>` |

##### `LIR_Assembler::process_debug_info` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                         | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------ | ----------- |
| +200.0% |    +6 | 100.0% → 90.0% |   3 → 9 | `LIR_Assembler::emit_lir_list` | `<unknown>` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `LIR_Assembler::emit_code`     | `<unknown>` |

##### `LIR_Assembler::record_non_safepoint_debug_info` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| +350.0% |    +7 | 40.0% → 75.0% |   2 → 9 | `LIR_Assembler::process_debug_info` | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                | Location    |
| ------: | ----: | ------------: | ------: | --------------------- | ----------- |
| +100.0% |    +7 |        100.0% |  7 → 14 | `Matcher::match_tree` | `<unknown>` |
|  +80.0% |    +4 | 71.4% → 64.3% |   5 → 9 | `Matcher::Label_Root` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                | Location    |
| -----: | ----: | -------------: | ------: | --------------------- | ----------- |
| +22.2% |    +4 | 100.0% → 88.0% | 18 → 22 | `Matcher::xform`      | `<unknown>` |
|    new |    +3 |   0.0% → 12.0% |   0 → 3 | `Matcher::match_sfpt` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                     | Location    |
| -----: | ----: | -----: | -------: | -------------------------- | ----------- |
|  +7.1% |    +7 | 100.0% | 98 → 105 | `PhaseIdealLoop::optimize` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +87.5% |    +7 | 100.0% |  8 → 15 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |

##### `nmethod::new_nmethod` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| +50.0% |    +7 | 100.0% | 14 → 21 | `ciEnv::register_method` | `<unknown>` |

##### `Arena::contains` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller           | Location    |
| ------: | ----: | -----: | ------: | ---------------- | ----------- |
| +200.0% |    +6 | 100.0% |   3 → 9 | `Matcher::xform` | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                    | Location                                                             |
| -----: | ----: | -----------: | ------: | ------------------------- | -------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `addType`                 | `jdk.internal.org.objectweb.asm.SymbolTable`                         |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `buildSmartCastStatement` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`           |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `childContext$default`    | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `containingNonLocalClass` | `org.jetbrains.kotlin.fir.FirVisibilityCheckerKt`                    |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `data$lambda$0`           | `kotlin.reflect.jvm.internal.KClassImpl`                             |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                    | Location    |
| -----: | ----: | ------------: | ------: | ------------------------- | ----------- |
| +34.8% |   +16 | 40.0% → 51.2% | 46 → 62 | `Compile::optimize_loops` | `<unknown>` |
| -14.5% |   -10 | 60.0% → 48.8% | 69 → 59 | `Compile::Optimize`       | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|  +23.3% |    +7 | 56.6% → 62.7% | 30 → 37 | `Compile::Optimize`                        | `<unknown>` |
|  -33.3% |    -2 |  11.3% → 6.8% |   6 → 4 | `PhaseMacroExpand::expand_macro_nodes`     | `<unknown>` |
|     new |    +1 |   0.0% → 1.7% |   0 → 1 | `Compile::inline_incrementally_cleanup`    | `<unknown>` |
| +100.0% |    +1 |   1.9% → 3.4% |   1 → 2 | `Compile::process_for_post_loop_opts_igvn` | `<unknown>` |
|   -6.3% |    -1 | 30.2% → 25.4% | 16 → 15 | `PhaseIdealLoop::optimize`                 | `<unknown>` |

##### `State::DFA` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                | Location    |
| ------: | ----: | -----: | ------: | --------------------- | ----------- |
| +200.0% |    +6 | 100.0% |   3 → 9 | `Matcher::Label_Root` | `<unknown>` |

##### `accept` (`org.jetbrains.kotlin.ir.declarations.IrFile`)

| Change | Delta |             % | Samples | Caller                | Location                                                                              |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------------------------------------------------------------- |
| +50.0% |    +1 | 33.3% → 25.0% |   2 → 3 | `acceptVoid`          | `org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`                                       |
|    new |    +1 |   0.0% → 8.3% |   0 → 1 | `findInlineCallSites` | `org.jetbrains.kotlin.backend.jvm.ir.IrInlineReferenceLocatorKt`                      |
|    new |    +1 |   0.0% → 8.3% |   0 → 1 | `lower`               | `org.jetbrains.kotlin.backend.jvm.lower.FakeLocalVariablesForBytecodeInlinerLowering` |
|    new |    +1 |   0.0% → 8.3% |   0 → 1 | `lower`               | `org.jetbrains.kotlin.backend.jvm.lower.RecordEnclosingMethodsLowering`               |
|    new |    +1 |   0.0% → 8.3% |   0 → 1 | `lower`               | `org.jetbrains.kotlin.backend.jvm.lower.StaticDefaultFunctionLowering`                |

##### `PhaseIdealLoop::compute_lca_of_uses` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `PhaseIdealLoop::build_loop_late_post_work` | `<unknown>` |

##### `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                        | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `PhaseIdealLoop::compute_lca_of_uses`         | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep` | `<unknown>` |

##### `ciEnv::register_method` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                        | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------- |
| +41.2% |    +7 | 73.9% → 85.7% | 17 → 24 | `Compilation::compile_method` | `<unknown>` |
| -33.3% |    -2 | 26.1% → 14.3% |   6 → 4 | `PhaseOutput::install_code`   | `<unknown>` |

##### `ConnectionGraph::do_analysis` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| +50.0% |    +4 | 100.0% |  8 → 12 | `Compile::Optimize` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| +66.7% |    +4 | 100.0% |  6 → 10 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `LinearScan::compute_debug_info_for_scope` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| +133.3% |    +4 |        100.0% |   3 → 7 | `LinearScan::assign_reg_num`               | `<unknown>` |
| +400.0% |    +4 | 33.3% → 71.4% |   1 → 5 | `LinearScan::compute_debug_info_for_scope` | `<unknown>` |

##### `Matcher::match_sfpt` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location    |
| -----: | ----: | ------------: | ------: | ---------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `Matcher::xform` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                   | Location                                                  |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | --------------------------------------------------------- |
|     new |    +2 | 0.0% → 15.4% |   0 → 2 | `JVM_IHashCode`                          | `<unknown>`                                               |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `<clinit>`                               | `org.jetbrains.kotlin.fir.analysis.diagnostics.FirErrors` |
|     new |    +1 |  0.0% → 7.7% |   0 → 1 | `InterpreterRuntime::anewarray`          | `<unknown>`                                               |
|     new |    +1 |  0.0% → 7.7% |   0 → 1 | `InterpreterRuntime::resolve_from_cache` | `<unknown>`                                               |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `JVM_Clone`                              | `<unknown>`                                               |

##### `ClassFileParser::skip_over_field_signature` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                           | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `ClassFileParser::parse_localvariable_table`     | `<unknown>` |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `ClassFileParser::verify_legal_method_signature` | `<unknown>` |

##### `MethodData::initialize` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                 | Location    |
| -----: | ----: | ------------: | ------: | ---------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `MethodData::allocate` | `<unknown>` |

##### `Parse::build_exits` (`<unknown>`)

| Change | Delta |             % | Samples | Caller         | Location    |
| -----: | ----: | ------------: | ------: | -------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `Parse::Parse` | `<unknown>` |

##### `State::_sub_Op_ConI` (`<unknown>`)

| Change | Delta |             % | Samples | Caller       | Location    |
| -----: | ----: | ------------: | ------: | ------------ | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `State::DFA` | `<unknown>` |

##### `__vfprintf` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller       | Location    |
| ------: | ----: | -----: | ------: | ------------ | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `_vsnprintf` | `<unknown>` |

##### `_vsnprintf` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller          | Location    |
| ------: | ----: | -----: | ------: | --------------- | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `os::vsnprintf` | `<unknown>` |

##### `klassVtable::initialize_vtable` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                 | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `klassVtable::initialize_vtable_and_check_constraints` | `<unknown>` |

##### `klassVtable::initialize_vtable_and_check_constraints` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `InstanceKlass::link_class_impl` | `<unknown>` |

##### `os::vsnprintf` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                | Location    |
| ------: | ----: | -------------: | ------: | --------------------- | ----------- |
|     new |    +1 |   0.0% → 20.0% |   0 → 1 | `jio_snprintf`        | `<unknown>` |
|     new |    +1 |   0.0% → 20.0% |   0 → 1 | `jio_vsnprintf`       | `<unknown>` |
|     new |    +1 |   0.0% → 20.0% |   0 → 1 | `os::snprintf`        | `<unknown>` |
| +100.0% |    +1 | 100.0% → 40.0% |   1 → 2 | `outputStream::print` | `<unknown>` |

##### `BarrierSetNMethod::nmethod_stub_entry_barrier` (`<unknown>`)

| Change | Delta |            % | Samples | Caller               | Location                                                                     |
| -----: | ----: | -----------: | ------: | -------------------- | ---------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `contains`           | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `getClassifierNames` | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope`         |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `requireNonNull`     | `java.util.Objects`                                                          |

##### `ClassVerifier::verify_field_instructions` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `ClassVerifier::verify_method` | `<unknown>` |

##### `GlobalValueNumbering::GlobalValueNumbering` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------ | ----------- |
| +33.3% |    +3 | 100.0% |  9 → 12 | `Compilation::build_hir` | `<unknown>` |

##### `ImmutableOopMapBuilder::build` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                           | Location    |
| ------: | ----: | -----: | ------: | -------------------------------- | ----------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `ImmutableOopMapSet::build_from` | `<unknown>` |

##### `InterpreterRuntime::anewarray` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                | Location                                      |
| -----: | ----: | -----------: | ------: | --------------------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `<init>`              | `java.util.ArrayDeque`                        |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `[break_stack_range]` | `<unknown>`                                   |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `addTypeInternal`     | `org.jetbrains.org.objectweb.asm.SymbolTable` |

##### `acceptChildren` (`org.jetbrains.kotlin.ir.declarations.IrClass`)

| Change | Delta |            % | Samples | Caller               | Location                                                                        |
| -----: | ----: | -----------: | ------: | -------------------- | ------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `visitElement`       | `org.jetbrains.kotlin.backend.jvm.ir.IrInlineReferenceLocator`                  |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `visitElement`       | `org.jetbrains.kotlin.backend.jvm.lower.InterfaceObjectCallsLowering`           |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `acceptChildrenVoid` | `org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`                                 |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `visitElement`       | `org.jetbrains.kotlin.backend.jvm.lower.RecordEnclosingMethodsLowering$lower$1` |

##### `acceptChildren` (`org.jetbrains.kotlin.ir.declarations.IrPackageFragment`)

| Change | Delta |              % | Samples | Caller               | Location                                                                        |
| -----: | ----: | -------------: | ------: | -------------------- | ------------------------------------------------------------------------------- |
|    new |    +2 |   0.0% → 25.0% |   0 → 2 | `lower`              | `org.jetbrains.kotlin.backend.jvm.lower.InterfaceObjectCallsLowering`           |
|    new |    +2 |   0.0% → 25.0% |   0 → 2 | `visitElement`       | `org.jetbrains.kotlin.backend.jvm.ir.IrInlineReferenceLocator`                  |
| +50.0% |    +1 | 100.0% → 37.5% |   2 → 3 | `acceptChildrenVoid` | `org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`                                 |
|    new |    +1 |   0.0% → 12.5% |   0 → 1 | `visitElement`       | `org.jetbrains.kotlin.backend.jvm.lower.RecordEnclosingMethodsLowering$lower$1` |

##### `accept` (`org.jetbrains.kotlin.fir.expressions.FirAnonymousFunctionExpression`)

|  Change | Delta |             % | Samples | Caller                                              | Location                                                                                           |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| +250.0% |    +5 | 66.7% → 87.5% |   2 → 7 | `acceptChildren`                                    | `org.jetbrains.kotlin.fir.expressions.impl.FirResolvedArgumentList`                                |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `convertToIrExpression$org_jetbrains_kotlin_fir2ir` | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                                   |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `visitFunctionCall`                                 | `org.jetbrains.kotlin.fir.resolve.dfa.FirLocalVariableAssignmentAnalyzer$Companion$MiniCfgBuilder` |

##### `fixVariable` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |      % | Samples | Caller               | Location                                                               |
| ------: | ----: | -----: | ------: | -------------------- | ---------------------------------------------------------------------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `fixVariableIfReady` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `fixVariableIfReady` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |      % | Samples | Caller          | Location                                                               |
| ------: | ----: | -----: | ------: | --------------- | ---------------------------------------------------------------------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `runCompletion` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `mapSignature` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

|  Change | Delta |      % | Samples | Caller                 | Location                                                         |
| ------: | ----: | -----: | ------: | ---------------------- | ---------------------------------------------------------------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `mapSignature$default` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `mapSignature$default` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

| Change | Delta |              % | Samples | Caller                                | Location                                                         |
| -----: | ----: | -------------: | ------: | ------------------------------------- | ---------------------------------------------------------------- |
|    new |    +3 |   0.0% → 37.5% |   0 → 3 | `mapSignatureSkipGeneric`             | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |
|    new |    +1 |   0.0% → 12.5% |   0 → 1 | `mapFakeOverrideSignatureSkipGeneric` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |
| +33.3% |    +1 | 100.0% → 50.0% |   3 → 4 | `mapSignatureWithGeneric`             | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `visitAnonymousFunction` (`org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`)

|  Change | Delta |      % | Samples | Caller                             | Location                                                                          |
| ------: | ----: | -----: | ------: | ---------------------------------- | --------------------------------------------------------------------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `visitAnonymousFunctionExpression` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `visitAnonymousFunctionExpression` (`org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`)

|  Change | Delta |      % | Samples | Caller                             | Location                                                                          |
| ------: | ----: | -----: | ------: | ---------------------------------- | --------------------------------------------------------------------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `accept`                           | `org.jetbrains.kotlin.fir.expressions.FirAnonymousFunctionExpression`             |
| +250.0% |    +5 | 100.0% |   2 → 7 | `visitAnonymousFunctionExpression` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `writeParameter` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

| Change | Delta |             % | Samples | Caller         | Location                                                         |
| -----: | ----: | ------------: | ------: | -------------- | ---------------------------------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `mapSignature` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `accept` (`org.jetbrains.kotlin.fir.declarations.FirValueParameter`)

|  Change | Delta |            % | Samples | Caller           | Location                                                                                |
| ------: | ----: | -----------: | ------: | ---------------- | --------------------------------------------------------------------------------------- |
| +400.0% |    +4 |       100.0% |   1 → 5 | `acceptChildren` | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`                       |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `checkElement`   | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |

##### `accept` (`org.jetbrains.kotlin.fir.expressions.FirArgumentList`)

|  Change | Delta |             % | Samples | Caller           | Location                                                              |
| ------: | ----: | ------------: | ------: | ---------------- | --------------------------------------------------------------------- |
|  +80.0% |    +4 | 83.3% → 90.0% |   5 → 9 | `acceptChildren` | `org.jetbrains.kotlin.fir.expressions.impl.FirFunctionCallImpl`       |
| +100.0% |    +1 | 16.7% → 20.0% |   1 → 2 | `acceptChildren` | `org.jetbrains.kotlin.fir.expressions.impl.FirImplicitInvokeCallImpl` |

##### `accept` (`org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`)

|  Change | Delta |             % | Samples | Caller           | Location                                                                                |
| ------: | ----: | ------------: | ------: | ---------------- | --------------------------------------------------------------------------------------- |
| +133.3% |    +4 | 60.0% → 77.8% |   3 → 7 | `checkElement`   | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
| +200.0% |    +2 | 20.0% → 33.3% |   1 → 3 | `acceptChildren` | `org.jetbrains.kotlin.fir.declarations.impl.FirValueParameterImpl`                      |
|  +50.0% |    +1 | 40.0% → 33.3% |   2 → 3 | `acceptChildren` | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`                       |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `acceptChildren` | `org.jetbrains.kotlin.fir.declarations.impl.FirPrimaryConstructor`                      |
|  -50.0% |    -1 | 40.0% → 11.1% |   2 → 1 | `acceptChildren` | `org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl`                   |

##### `acceptChildren` (`org.jetbrains.kotlin.fir.expressions.impl.FirResolvedArgumentList`)

| Change | Delta |      % | Samples | Caller                | Location                                                                          |
| -----: | ----: | -----: | ------: | --------------------- | --------------------------------------------------------------------------------- |
| +66.7% |    +4 | 100.0% |  6 → 10 | `visitNestedElements` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `addDeclarationProto` (`org.jetbrains.kotlin.fir.serialization.FirElementSerializer`)

| Change | Delta |             % | Samples | Caller             | Location                                                      |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `packagePartProto` | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer` |

##### `compileInlineFunction` (`org.jetbrains.kotlin.backend.jvm.codegen.IrSourceCompilerForInline`)

|  Change | Delta |      % | Samples | Caller          | Location                                                   |
| ------: | ----: | -----: | ------: | --------------- | ---------------------------------------------------------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `genInlineCall` | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen` |

##### `functionProto` (`org.jetbrains.kotlin.fir.serialization.FirElementSerializer`)

| Change | Delta |             % | Samples | Caller                | Location                                                      |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `addDeclarationProto` | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer` |

##### `packagePartProto` (`org.jetbrains.kotlin.fir.serialization.FirElementSerializer`)

| Change | Delta |             % | Samples | Caller      | Location                                                     |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------------------------ |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `serialize` | `org.jetbrains.kotlin.fir.backend.jvm.FirMetadataSerializer` |

##### `processConstraints` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |     % | Samples | Caller                                  | Location                                                                     |
| -----: | ----: | ----: | ------: | --------------------------------------- | ---------------------------------------------------------------------------- |
| +50.0% |    +3 | 75.0% |   6 → 9 | `addSubTypeConstraintAndIncorporateIt`  | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |
| +50.0% |    +1 | 25.0% |   2 → 3 | `addEqualityConstraintAndIncorporateIt` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `linkToTargetMethod` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |            % | Samples | Caller                        | Location                                                                |
| -----: | ----: | -----------: | ------: | ----------------------------- | ----------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `toIrType`                    | `org.jetbrains.kotlin.fir.backend.Fir2IrTypeConverter`                  |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `<init>`                      | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `approximateToSuperType`      | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                   |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `toInterpolatingCall$default` | `org.jetbrains.kotlin.fir.builder.AbstractRawFirBuilder`                |

##### `newInvokeSpecial` (`java.lang.invoke.DirectMethodHandle$Holder`)

| Change | Delta |             % | Samples | Caller               | Location                           |
| -----: | ----: | ------------: | ------: | -------------------- | ---------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `linkToTargetMethod` | `java.lang.invoke.Invokers$Holder` |

##### `<init>` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller          | Location                                           |
| -----: | ----: | ------------: | ------: | --------------- | -------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `toMutableList` | `kotlin.collections.CollectionsKt___CollectionsKt` |

##### `addMethod` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |      % | Samples | Caller                        | Location                                    |
| ------: | ----: | -----: | ------: | ----------------------------- | ------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `generateCustomizedCodeBytes` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `append` (`java.lang.StringBuilder`)

|  Change | Delta |            % | Samples | Caller             | Location                                                              |
| ------: | ----: | -----------: | ------: | ------------------ | --------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `<init>`           | `org.jetbrains.kotlin.descriptors.impl.PackageFragmentDescriptorImpl` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `appendDescriptor` | `org.jetbrains.org.objectweb.asm.Type`                                |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `endFormals`       | `org.jetbrains.org.objectweb.asm.signature.SignatureWriter`           |
| +100.0% |    +1 |        50.0% |   1 → 2 | `toString`         | `org.jetbrains.kotlin.config.MavenComparableVersion$ListItem`         |

##### `asType` (`java.lang.invoke.MethodHandle`)

| Change | Delta |            % | Samples | Caller                  | Location                                           |
| -----: | ----: | -----------: | ------: | ----------------------- | -------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `asSpreader`            | `java.lang.invoke.MethodHandle`                    |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `makeSpecializedTarget` | `jdk.internal.reflect.MethodHandleAccessorFactory` |

##### `asTypeUncached` (`java.lang.invoke.MethodHandle`)

| Change | Delta |             % | Samples | Caller   | Location                        |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `asType` | `java.lang.invoke.MethodHandle` |

##### `collectionSizeOrDefault` (`kotlin.collections.CollectionsKt__IterablesKt`)

| Change | Delta |            % | Samples | Caller                   | Location                                                                                  |
| -----: | ----: | -----------: | ------: | ------------------------ | ----------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `createArgumentsMapping` | `org.jetbrains.kotlin.fir.resolve.transformers.FirCallCompletionResultsWriterTransformer` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `rigidType`              | `org.jetbrains.kotlin.fir.deserialization.FirTypeDeserializer`                            |

##### `compileToBytecode` (`java.lang.invoke.LambdaForm`)

| Change | Delta |            % | Samples | Caller         | Location                              |
| -----: | ----: | -----------: | ------: | -------------- | ------------------------------------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `maybeCompile` | `java.lang.invoke.DirectMethodHandle` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `prepare`      | `java.lang.invoke.LambdaForm`         |

##### `emitStaticInvoke` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |             % | Samples | Caller      | Location                                    |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `addMethod` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `generateCustomizedCodeBytes` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |      % | Samples | Caller                   | Location                                    |
| ------: | ----: | -----: | ------: | ------------------------ | ------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `generateCustomizedCode` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `hasNext` (`kotlin.collections.ReversedListReadOnly$listIterator$1`)

| Change | Delta |            % | Samples | Caller                                              | Location                                                           |
| -----: | ----: | -----------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `processCandidatesWithGivenImplicitReceiverAsValue` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `toArray`                                           | `kotlin.jvm.internal.CollectionToArray`                            |

##### `invokeStatic` (`java.lang.invoke.DirectMethodHandle$Holder`)

| Change | Delta |              % | Samples | Caller            | Location                                          |
| -----: | ----: | -------------: | ------: | ----------------- | ------------------------------------------------- |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `copyWithExtendL` | `java.lang.invoke.BoundMethodHandle$Species_LLLL` |
| +50.0% |    +1 | 100.0% → 75.0% |   2 → 3 | `invokeExact_MT`  | `java.lang.invoke.Invokers$Holder`                |

##### `makePairwiseConvert` (`java.lang.invoke.MethodHandleImpl`)

| Change | Delta |             % | Samples | Caller                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------- | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `asTypeUncached`      | `java.lang.invoke.MethodHandle`     |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `makePairwiseConvert` | `java.lang.invoke.MethodHandleImpl` |

##### `makePairwiseConvertByEditor` (`java.lang.invoke.MethodHandleImpl`)

| Change | Delta |             % | Samples | Caller                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------- | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `makePairwiseConvert` | `java.lang.invoke.MethodHandleImpl` |

##### `parseAnnotation2` (`sun.reflect.annotation.AnnotationParser`)

|  Change | Delta |            % | Samples | Caller              | Location                                  |
| ------: | ----: | -----------: | ------: | ------------------- | ----------------------------------------- |
| +100.0% |    +2 |       100.0% |   2 → 4 | `parseAnnotations2` | `sun.reflect.annotation.AnnotationParser` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `parseAnnotation`   | `sun.reflect.annotation.AnnotationParser` |

##### `parseAnnotations` (`sun.reflect.annotation.AnnotationParser`)

| Change | Delta |              % | Samples | Caller                 | Location                  |
| -----: | ----: | -------------: | ------: | ---------------------- | ------------------------- |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `createAnnotationData` | `java.lang.Class`         |
| +50.0% |    +1 | 100.0% → 75.0% |   2 → 3 | `declaredAnnotations`  | `java.lang.reflect.Field` |

##### `parseAnnotations2` (`sun.reflect.annotation.AnnotationParser`)

|  Change | Delta |      % | Samples | Caller                   | Location                                  |
| ------: | ----: | -----: | ------: | ------------------------ | ----------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `parseAnnotations`       | `sun.reflect.annotation.AnnotationParser` |
| +100.0% |    +1 |  50.0% |   1 → 2 | `parseSelectAnnotations` | `sun.reflect.annotation.AnnotationParser` |

##### `toList` (`kotlin.sequences.SequencesKt___SequencesKt`)

| Change | Delta |            % | Samples | Caller                     | Location                                                                                                              |
| -----: | ----: | -----------: | ------: | -------------------------- | --------------------------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `createProjectEnvironment` | `org.jetbrains.kotlin.cli.jvm.compiler.legacy.pipeline.JvmCompilerPipelineKt`                                         |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `generateBodies`           | `org.jetbrains.kotlin.fir.backend.generators.Fir2IrDataClassGeneratedMemberBodyGenerator$MyDataClassMethodsGenerator` |

##### `toString` (`java.lang.Long`)

| Change | Delta |             % | Samples | Caller          | Location               |
| -----: | ----: | ------------: | ------: | --------------- | ---------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `smallToString` | `java.math.BigInteger` |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `toString`      | `java.lang.Long`       |

##### `G1CollectedHeap::register_nmethod` (`<unknown>`)

| Change | Delta |             % | Samples | Caller             | Location    |
| -----: | ----: | ------------: | ------: | ------------------ | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `nmethod::nmethod` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------- |
|  +60.0% |    +3 | 50.0% → 57.1% |   5 → 8 | `G1CMTask::drain_local_queue` | `<unknown>` |
|  +50.0% |    +2 | 40.0% → 42.9% |   4 → 6 | `G1CMBitMap::iterate`         | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `G1CMTask::do_marking_step`   | `<unknown>` |

##### `G1CMBitMap::iterate` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                      | Location    |
| -----: | ----: | -----: | ------: | --------------------------- | ----------- |
| +37.5% |    +3 | 100.0% |  8 → 11 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CMTask::drain_local_queue` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| +100.0% |    +2 | 40.0% → 50.0% |   2 → 4 | `G1CMBitMap::iterate`       | `<unknown>` |
|  +33.3% |    +1 | 60.0% → 50.0% |   3 → 4 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| +14.3% |    +2 | 100.0% | 14 → 16 | `WorkerThread::run` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +14.3% |    +2 | 100.0% | 14 → 16 | `G1CMConcurrentMarkingTask::work` | `<unknown>` |

##### `G1CMObjArrayProcessor::process_obj` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                         | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `G1CardSet::coarsen_container` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card` | `<unknown>` |

##### `G1CardSetHashTable::get_or_add` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `G1CardSet::add_card` | `<unknown>` |

##### `G1CardSetHashTable::grow` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card` | `<unknown>` |

##### `G1CodeRootSet::add` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `nmethod::oops_do` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `G1RootProcessor::evacuate_roots` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                              | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `G1EvacuateRegionsTask::scan_roots` | `<unknown>` |

##### `G1RootProcessor::process_java_roots` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                            | Location    |
| ------: | ----: | -----: | ------: | --------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `G1RootProcessor::evacuate_roots` | `<unknown>` |

##### `g1_post_barrier_slow` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                             | Location                                         |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `filterOutEquivalentSupertypesWithSameConstructor` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

##### `void OopOopIterateBoundedDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                         | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                     | Location                                                                                                           |
| ------: | ----: | -----------: | ------: | -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `<init>`                   | `org.jetbrains.kotlin.resolve.constants.AnnotationValue`                                                           |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `addPossibleNewConstraint` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `isInvokeSuspendOfLambda`  | `org.jetbrains.kotlin.backend.jvm.ir.JvmIrCoroutineUtilsKt`                                                        |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `isPrimitiveType`          | `org.jetbrains.kotlin.backend.jvm.mapping.IrTypeCheckerContextForTypeMapping`                                      |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `joinFlow`                 | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem`                                                                 |

##### `I2C/C2I adapters` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                      | Location                                                                                      |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `casTail`                                                   | `java.util.concurrent.locks.AbstractQueuedSynchronizer`                                       |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `transformBlockInCurrentScope$org_jetbrains_kotlin_resolve` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `visitVarInsn`                                              | `org.jetbrains.org.objectweb.asm.tree.MethodNode`                                             |

##### `itable stub` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                  | Location                                                                                |
| ------: | ----: | -----------: | ------: | ----------------------- | --------------------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `addAll`                | `java.util.AbstractCollection`                                                          |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `checkElement`          | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `isClassWithNamePrefix` | `org.jetbrains.kotlin.ir.util.IrTypeUtilsKt`                                            |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `isDeprecatedInJavaDoc` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaModifierListOwner`  |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `lookahead`             | `org.jetbrains.kotlin.parsing.AbstractKotlinParsing`                                    |

##### `vtable stub` (`<unknown>`)

| Change | Delta |             % | Samples | Caller   | Location            |
| -----: | ----: | ------------: | ------: | -------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `putVal` | `java.util.HashMap` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |      % |     Samples | Caller         | Location    |
| -----: | ----: | -----: | ----------: | -------------- | ----------- |
| -21.7% |  -240 | 100.0% | 1,108 → 868 | `thread_start` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

| Change | Delta |      % |     Samples | Caller           | Location    |
| -----: | ----: | -----: | ----------: | ---------------- | ----------- |
| -21.7% |  -240 | 100.0% | 1,107 → 867 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

| Change | Delta |      % |     Samples | Caller                | Location    |
| -----: | ----: | -----: | ----------: | --------------------- | ----------- |
| -21.6% |  -239 | 100.0% | 1,106 → 867 | `thread_native_entry` | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
| -15.9% |  -154 | 100.0% | 966 → 812 | `Thread::call_run` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                          | Location    |
| -----: | ----: | -----: | --------: | ------------------------------- | ----------- |
| -15.3% |  -147 | 100.0% | 959 → 812 | `JavaThread::thread_main_inner` | `<unknown>` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

| Change | Delta |      % |   Samples | Caller | Location                                    |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------- |
| -22.8% |  -125 | 100.0% | 548 → 423 | `main` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------- | ----------- |
| -12.8% |  -117 | 100.0% | 916 → 799 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `invoke` (`java.lang.reflect.Method`)

|  Change | Delta |              % |   Samples | Caller                                  | Location                                                                |
| ------: | ----: | -------------: | --------: | --------------------------------------- | ----------------------------------------------------------------------- |
|  -16.3% |   -68 | 99.8% → 100.0% | 416 → 348 | `run`                                   | `org.jetbrains.kotlin.preloading.Preloader`                             |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `getEnumConstantsShared`                | `java.lang.Class`                                                       |
|     new |    +1 |    0.0% → 0.3% |     0 → 1 | `parsePreprocessedCommandLineArguments` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Caller   | Location                   |
| -----: | ----: | -----: | --------: | -------- | -------------------------- |
| -16.5% |   -69 | 100.0% | 417 → 348 | `invoke` | `java.lang.reflect.Method` |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Caller   | Location                                          |
| -----: | ----: | -----: | --------: | -------- | ------------------------------------------------- |
| -16.5% |   -69 | 100.0% | 417 → 348 | `invoke` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `doMain` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Caller | Location                                               |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------------------ |
| -16.4% |   -68 | 100.0% | 415 → 347 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x0000007001009800`)

| Change | Delta |      % |   Samples | Caller           | Location                           |
| -----: | ----: | -----: | --------: | ---------------- | ---------------------------------- |
| -16.3% |   -68 | 100.0% | 416 → 348 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |           % |   Samples | Caller       | Location                                          |
| -----: | ----: | ----------: | --------: | ------------ | ------------------------------------------------- |
| -16.3% |   -68 |      100.0% | 416 → 348 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
| -22.2% |    -2 | 2.2% → 2.0% |     9 → 7 | `invoke`     | `java.lang.invoke.BootstrapMethodInvoker`         |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH`)

| Change | Delta |           % |   Samples | Caller           | Location                                            |
| -----: | ----: | ----------: | --------: | ---------------- | --------------------------------------------------- |
| -16.3% |   -68 |      100.0% | 416 → 348 | `invoke`         | `java.lang.invoke.LambdaForm$MH.0x0000007001009800` |
| -42.9% |    -3 | 1.7% → 1.1% |     7 → 4 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder`                  |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Caller         | Location                          |
| -----: | ----: | -----: | --------: | -------------- | --------------------------------- |
| -16.3% |   -68 | 100.0% | 416 → 348 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

| Change | Delta |      % |   Samples | Caller | Location                                     |
| -----: | ----: | -----: | --------: | ------ | -------------------------------------------- |
| -16.3% |   -68 | 100.0% | 416 → 348 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMainNoExit` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Caller                 | Location                                                |
| -----: | ----: | -----: | --------: | ---------------------- | ------------------------------------------------------- |
| -16.2% |   -67 | 100.0% | 413 → 346 | `doMainNoExit$default` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit$default` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Caller   | Location                                                |
| -----: | ----: | -----: | --------: | -------- | ------------------------------------------------------- |
| -16.2% |   -67 | 100.0% | 414 → 347 | `doMain` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `C2Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                     | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------------ | ----------- |
| -10.6% |   -66 | 100.0% | 624 → 558 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

|  Change | Delta |              % |   Samples | Caller                       | Location    |
| ------: | ----: | -------------: | --------: | ---------------------------- | ----------- |
|  -10.3% |   -64 | 99.8% → 100.0% | 620 → 556 | `C2Compiler::compile_method` | `<unknown>` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `OptoRuntime::generate_stub` | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                        | Location    |
| -----: | ----: | -----: | --------: | ----------------------------- | ----------- |
| -18.4% |   -46 | 100.0% | 250 → 204 | `Compilation::compile_method` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                     | Location    |
| -----: | ----: | -----: | --------: | -------------------------- | ----------- |
| -15.1% |   -41 | 100.0% | 271 → 230 | `Compiler::compile_method` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                     | Location    |
| -----: | ----: | -----: | --------: | -------------------------- | ----------- |
| -14.8% |   -40 | 100.0% | 270 → 230 | `Compilation::Compilation` | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller             | Location    |
| -----: | ----: | -----: | --------: | ------------------ | ----------- |
| -10.5% |   -33 | 100.0% | 313 → 280 | `Compile::Compile` | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| -68.3% |   -28 | 100.0% | 41 → 13 | `CompileBroker::compiler_thread_loop` | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                             | Location    |
| -----: | ----: | -----: | -------: | ---------------------------------- | ----------- |
| -22.5% |   -23 | 100.0% | 102 → 79 | `Compilation::compile_java_method` | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| -28.8% |   -23 | 100.0% | 80 → 57 | `IRScope::IRScope` | `<unknown>` |

##### `CompilationPolicy::event` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                 | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ | ----------- |
| -76.2% |   -16 | 77.8% → 83.3% |  21 → 5 | `InterpreterRuntime::frequency_counter_overflow_inner` | `<unknown>` |
| -83.3% |    -5 | 22.2% → 16.7% |   6 → 1 | `Runtime1::counter_overflow`                           | `<unknown>` |

##### `CompileBroker::compile_method` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| -83.3% |   -20 | 100.0% |  24 → 4 | `CompilationPolicy::event`      | `<unknown>` |
| -83.3% |   -20 | 100.0% |  24 → 4 | `CompileBroker::compile_method` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| -26.7% |   -20 |        100.0% | 75 → 55 | `GraphBuilder::GraphBuilder`    | `<unknown>` |
| -25.0% |   -10 | 53.3% → 54.5% | 40 → 30 | `GraphBuilder::try_inline_full` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------- | ----------- |
| -26.0% |   -19 | 100.0% | 73 → 54 | `GraphBuilder::iterate_all_blocks` | `<unknown>` |

##### `CompileBroker::compile_method_base` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                          | Location    |
| -----: | ----: | -----: | ------: | ------------------------------- | ----------- |
| -85.7% |   -18 | 100.0% |  21 → 3 | `CompileBroker::compile_method` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| -40.0% |   -16 | 93.0% → 96.0% | 40 → 24 | `LinearScan::allocate_registers` | `<unknown>` |
| -44.4% |    -4 | 20.9% → 20.0% |   9 → 5 | `IntervalWalker::walk_to`        | `<unknown>` |
| -66.7% |    -2 |   7.0% → 4.0% |   3 → 1 | `LinearScan::compute_oop_map`    | `<unknown>` |

##### `ciBytecodeStream::get_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|  -85.7% |   -12 | 37.8% → 10.5% |  14 → 2 | `ciTypeFlow::StateVector::do_invoke`  | `<unknown>` |
|  -35.0% |    -7 | 54.1% → 68.4% | 20 → 13 | `GraphBuilder::invoke`                | `<unknown>` |
|     new |    +1 |   0.0% → 5.3% |   0 → 1 | `BCEscapeAnalyzer::iterate_one_block` | `<unknown>` |
| removed |    -1 |   2.7% → 0.0% |   1 → 0 | `Parse::do_call`                      | `<unknown>` |
|  +50.0% |    +1 |  5.4% → 15.8% |   2 → 3 | `ciMethod::get_method_at_bci`         | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                             | Location    |
| -----: | ----: | -----: | -------: | ---------------------------------- | ----------- |
| -16.0% |   -16 | 100.0% | 100 → 84 | `Compilation::compile_java_method` | `<unknown>` |

##### `LinearScan::allocate_registers` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------- | ----------- |
| -37.5% |   -15 | 100.0% | 40 → 25 | `LinearScan::do_linear_scan` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -83.1% |   -64 | 100.0% | 77 → 13 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| -85.7% |   -30 | 45.5% → 38.5% |  35 → 5 | `Mutex::lock`                         | `<unknown>` |
| -76.9% |   -20 | 33.8% → 46.2% |  26 → 6 | `ThreadCritical::ThreadCritical`      | `<unknown>` |
| -88.9% |    -8 |  11.7% → 7.7% |   9 → 1 | `_pthread_cond_wait`                  | `<unknown>` |
| -85.7% |    -6 |   9.1% → 7.7% |   7 → 1 | `Mutex::lock_without_safepoint_check` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller             | Location    |
| -----: | ----: | -----: | -------: | ------------------ | ----------- |
| -54.4% |   -62 | 100.0% | 114 → 52 | `Thread::call_run` | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                  | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
| -73.2% |   -30 | 56.9% → 78.6% | 41 → 11 | `Monitor::wait`                         | `<unknown>` |
| -90.3% |   -28 | 43.1% → 21.4% |  31 → 3 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                  | Location    |
| -----: | ----: | -----: | ------: | ----------------------- | ----------- |
| -80.6% |   -50 | 100.0% | 62 → 12 | `PlatformMonitor::wait` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                     | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------------ | ----------- |
| -15.1% |   -41 | 100.0% | 272 → 231 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |

##### `Mutex::lock` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|  -93.8% |   -15 | 44.4% → 20.0% |  16 → 1 | `CompileBroker::compile_method_base`   | `<unknown>` |
|  -80.0% |    -4 | 13.9% → 20.0% |   5 → 1 | `InstanceKlass::add_to_hierarchy_impl` | `<unknown>` |
| removed |    -4 |  11.1% → 0.0% |   4 → 0 | `InstanceKlass::link_class_impl`       | `<unknown>` |
|  -66.7% |    -4 | 16.7% → 40.0% |   6 → 2 | `ciMethod::ciMethod`                   | `<unknown>` |
|  -66.7% |    -2 |  8.3% → 20.0% |   3 → 1 | `ciEnv::register_method`               | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                          | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------- | ----------- |
|  -72.5% |   -29 | 97.6% → 100.0% | 40 → 11 | `CompileQueue::get`             | `<unknown>` |
| removed |    -1 |    2.4% → 0.0% |   1 → 0 | `VMThread::wait_until_executed` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

| Change | Delta |      % | Samples | Caller         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| -35.7% |   -30 | 100.0% | 84 → 54 | `Parse::Parse` | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                     | Location    |
| -----: | ----: | -----: | ------: | -------------------------- | ----------- |
| -33.7% |   -29 | 100.0% | 86 → 57 | `ParseGenerator::generate` | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                 | Location    |
| -----: | ----: | -----: | ------: | ---------------------- | ----------- |
| -34.9% |   -29 | 100.0% | 83 → 54 | `Parse::do_all_blocks` | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                 | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------------- | ----------- |
|  -32.1% |   -27 | 97.7% → 100.0% | 84 → 57 | `Compile::Compile`                     | `<unknown>` |
|  -34.8% |   -16 |  53.5% → 52.6% | 46 → 30 | `PredictedCallGenerator::generate`     | `<unknown>` |
|  -20.6% |    -7 |  39.5% → 47.4% | 34 → 27 | `Parse::do_call`                       | `<unknown>` |
| removed |    -1 |    1.2% → 0.0% |   1 → 0 | `CallGenerator::do_late_inline_helper` | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ----------- |
|  -88.9% |    -8 | 29.0% → 25.0% |   9 → 1 | `TaskTerminator::offer_termination`                           | `<unknown>` |
| removed |    -6 |  19.4% → 0.0% |   6 → 0 | `ServiceThread::service_thread_entry`                         | `<unknown>` |
| removed |    -5 |  16.1% → 0.0% |   5 → 0 | `VMThread::wait_for_operation`                                | `<unknown>` |
|  -80.0% |    -4 | 16.1% → 25.0% |   5 → 1 | `WatcherThread::sleep`                                        | `<unknown>` |
|  -50.0% |    -1 |  6.5% → 25.0% |   2 → 1 | `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` | `<unknown>` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location                 |
| -----: | ----: | -----: | ------: | ------------------- | ------------------------ |
| -26.1% |   -24 | 100.0% | 92 → 68 | `inflateBytesBytes` | `java.util.zip.Inflater` |

##### `ThreadCritical::ThreadCritical` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
| -81.0% |   -17 | 70.0% → 66.7% |  21 → 4 | `Chunk::operator new` | `<unknown>` |
| -77.8% |    -7 | 30.0% → 33.3% |   9 → 2 | `Chunk::chop`         | `<unknown>` |

##### `exec` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Caller         | Location                                                |
| -----: | ----: | -----: | --------: | -------------- | ------------------------------------------------------- |
| -16.2% |   -67 | 100.0% | 413 → 346 | `doMainNoExit` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
| -16.2% |   -67 | 100.0% | 413 → 346 | `exec`         | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `runPhasedPipeline` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller                             | Location                                                |
| -----: | ----: | -----: | --------: | ---------------------------------- | ------------------------------------------------------- |
| -16.1% |   -63 | 100.0% | 392 → 329 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `doExecutePhased` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Caller            | Location                                      |
| -----: | ----: | -----: | --------: | ----------------- | --------------------------------------------- |
| -15.7% |   -62 | 100.0% | 394 → 332 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`  |
| -15.7% |   -62 | 100.0% | 394 → 332 | `execImpl`        | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execImpl` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Caller | Location                                      |
| -----: | ----: | -----: | --------: | ------ | --------------------------------------------- |
| -15.7% |   -62 | 100.0% | 394 → 332 | `exec` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execute` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller            | Location                                     |
| -----: | ----: | -----: | --------: | ----------------- | -------------------------------------------- |
| -15.6% |   -61 | 100.0% | 392 → 331 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller                                     | Location                                                |
| -----: | ----: | -----: | --------: | ------------------------------------------ | ------------------------------------------------------- |
| -15.6% |   -61 | 100.0% | 392 → 331 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller    | Location                                                |
| -----: | ----: | -----: | --------: | --------- | ------------------------------------------------------- |
| -15.6% |   -61 | 100.0% | 392 → 331 | `execute` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

| Change | Delta |      % |   Samples | Caller           | Location                                             |
| -----: | ----: | -----: | --------: | ---------------- | ---------------------------------------------------- |
| -15.5% |   -60 | 100.0% | 388 → 328 | `invokeToplevel` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

| Change | Delta |           % |   Samples | Caller     | Location                                                          |
| -----: | ----: | ----------: | --------: | ---------- | ----------------------------------------------------------------- |
| -15.5% |   -60 |      100.0% | 388 → 328 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
| -10.5% |    -2 | 4.9% → 5.2% |   19 → 17 | `invoke`   | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
| -20.0% |    -1 | 1.3% → 1.2% |     5 → 4 | `runPhase` | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |

##### `invokeToplevel` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

| Change | Delta |      % |   Samples | Caller              | Location                                                |
| -----: | ----: | -----: | --------: | ------------------- | ------------------------------------------------------- |
| -15.5% |   -60 | 100.0% | 388 → 328 | `runPhasedPipeline` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `phaseBody` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

| Change | Delta |      % |   Samples | Caller      | Location                                                |
| -----: | ----: | -----: | --------: | ----------- | ------------------------------------------------------- |
| -15.5% |   -60 | 100.0% | 388 → 328 | `invoke`    | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |
| -15.5% |   -60 | 100.0% | 388 → 328 | `phaseBody` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`       |

##### `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`)

| Change | Delta |      % |  Samples | Caller           | Location                                               |
| -----: | ----: | -----: | -------: | ---------------- | ------------------------------------------------------ |
| -43.1% |   -56 | 100.0% | 130 → 74 | `preloadClasses` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `preloadClasses` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`)

| Change | Delta |            % |  Samples | Caller           | Location                                               |
| -----: | ----: | -----------: | -------: | ---------------- | ------------------------------------------------------ |
| -43.1% |   -56 |       100.0% | 130 → 74 | `run`            | `org.jetbrains.kotlin.preloading.Preloader`            |
| -50.0% |    -7 | 10.8% → 9.5% |   14 → 7 | `preloadClasses` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `read` (`java.io.FilterInputStream`)

| Change | Delta |           % | Samples | Caller                   | Location                                               |
| -----: | ----: | ----------: | ------: | ------------------------ | ------------------------------------------------------ |
| -28.9% |   -28 |      100.0% | 97 → 69 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
| -66.7% |    -2 | 3.1% → 1.4% |   3 → 1 | `read`                   | `java.io.PushbackInputStream`                          |

##### `read` (`java.util.zip.ZipInputStream`)

| Change | Delta |      % | Samples | Caller | Location                    |
| -----: | ----: | -----: | ------: | ------ | --------------------------- |
| -28.9% |   -28 | 100.0% | 97 → 69 | `read` | `java.io.FilterInputStream` |

##### `read` (`java.util.zip.InflaterInputStream`)

| Change | Delta |             % | Samples | Caller     | Location                       |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------------ |
| -26.6% |   -25 | 96.9% → 98.6% | 94 → 69 | `read`     | `java.util.zip.ZipInputStream` |
| -66.7% |    -2 |   3.1% → 1.4% |   3 → 1 | `getBytes` | `jdk.internal.loader.Resource` |

##### `inflate` (`java.util.zip.Inflater`)

| Change | Delta |             % | Samples | Caller                         | Location                                                          |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------------------------------------------------------------- |
| -25.3% |   -23 | 95.8% → 98.6% | 91 → 68 | `read`                         | `java.util.zip.InflaterInputStream`                               |
| -75.0% |    -3 |   4.2% → 1.4% |   4 → 1 | `contentsToByteArray$lambda$0` | `org.jetbrains.kotlin.cli.jvm.compiler.jarfs.ZipImplementationKt` |
| -75.0% |    -3 |   4.2% → 1.4% |   4 → 1 | `inflate`                      | `java.util.zip.Inflater`                                          |

##### `loadClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Caller            | Location                                                                                                |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------------------------------------------------------------------------------------------- |
|  -24.7% |   -20 | 93.1% → 98.4% | 81 → 61 | `loadClass`       | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                                                |
| removed |    -2 |   2.3% → 0.0% |   2 → 0 | `forName0`        | `java.lang.Class`                                                                                       |
| removed |    -1 |   1.1% → 0.0% |   1 → 0 | `<clinit>`        | `org.jetbrains.kotlin.scripting.compiler.plugin.services.FirScriptResolutionConfigurationExtensionImpl` |
|     new |    +1 |   0.0% → 1.6% |   0 → 1 | `_init_$lambda$0` | `org.jetbrains.kotlin.scripting.definitions.ScriptCompilationConfigurationFromLegacyTemplate`           |
| removed |    -1 |   1.1% → 0.0% |   1 → 0 | `getResource`     | `jdk.internal.jimage.BasicImageReader`                                                                  |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

| Change | Delta |      % | Samples | Caller    | Location                 |
| -----: | ----: | -----: | ------: | --------- | ------------------------ |
| -25.8% |   -24 | 100.0% | 93 → 69 | `inflate` | `java.util.zip.Inflater` |

##### `defineClass` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Caller        | Location                                                 |
| -----: | ----: | -----: | ------: | ------------- | -------------------------------------------------------- |
| -23.4% |   -18 | 100.0% | 77 → 59 | `defineClass` | `java.lang.ClassLoader`                                  |
| -23.4% |   -18 | 100.0% | 77 → 59 | `findClass`   | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `defineClass1` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Caller        | Location                |
| -----: | ----: | -----: | ------: | ------------- | ----------------------- |
| -21.3% |   -16 | 100.0% | 75 → 59 | `defineClass` | `java.lang.ClassLoader` |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|  Change | Delta |             % | Samples | Caller                                                                  | Location                                                                   |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
|  -66.7% |    -4 | 23.1% → 13.3% |   6 → 2 | `getSuperTypeRefs`                                                      | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass`                  |
|  -60.0% |    -3 | 19.2% → 13.3% |   5 → 2 | `getMyChildren`                                                         | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile`                  |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `getAllBooleanOperatorExpressionCheckers$org_jetbrains_kotlin_checkers` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.ExpressionCheckers` |
| +100.0% |    +1 |  3.8% → 13.3% |   1 → 2 | `getAnnotations`                                                        | `org.jetbrains.kotlin.ir.descriptors.IrBasedDeclarationDescriptor`         |
| removed |    -1 |   3.8% → 0.0% |   1 → 0 | `getCapturedParametersSizeOnStack`                                      | `org.jetbrains.kotlin.codegen.inline.Parameters`                           |

##### `<init>` (`java.io.ByteArrayOutputStream`)

|  Change | Delta |             % | Samples | Caller                   | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------------------ |
| removed |    -7 | 100.0% → 0.0% |   7 → 0 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `get` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller                   | Location                                                         |
| ------: | ----: | ------------: | ------: | ------------------------ | ---------------------------------------------------------------- |
| removed |    -6 |  85.7% → 0.0% |   6 → 0 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils`           |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `getIntrinsic`           | `org.jetbrains.kotlin.backend.jvm.intrinsics.IrIntrinsicMethods` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `mapJavaToKotlin`        | `org.jetbrains.kotlin.builtins.jvm.JavaToKotlinClassMap`         |

##### `getNode` (`java.util.HashMap`)

|  Change | Delta |              % | Samples | Caller | Location                  |
| ------: | ----: | -------------: | ------: | ------ | ------------------------- |
|  -83.3% |    -5 | 85.7% → 100.0% |   6 → 1 | `get`  | `java.util.HashMap`       |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `get`  | `java.util.LinkedHashMap` |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|  Change | Delta |            % | Samples | Caller                          | Location                                                                                                                        |
| ------: | ----: | -----------: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| removed |    -2 | 11.8% → 0.0% |   2 → 0 | `getData`                       | `org.jetbrains.kotlin.fir.analysis.cfa.util.PropertyInitializationInfoData`                                                     |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `getCallResolver`               | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformer$BodyResolveTransformerComponents` |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `getClassifierResolutionResult` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaAnnotation`                                                 |
| +100.0% |    +1 | 5.9% → 18.2% |   1 → 2 | `getClassifierResolverResult`   | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.PlainJavaClassifierType`                                              |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `getContextQualifiers`          | `org.jetbrains.kotlin.fir.java.enhancement.FirSignatureEnhancement`                                                             |

##### `toByteArray` (`java.io.ByteArrayOutputStream`)

| Change | Delta |      % | Samples | Caller                   | Location                                               |
| -----: | ----: | -----: | ------: | ------------------------ | ------------------------------------------------------ |
| -75.0% |    -6 | 100.0% |   8 → 2 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -72.2% |   -39 | 100.0% | 54 → 15 | `WorkerThread::run` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                            | Location    |
| -----: | ----: | -----: | ------: | --------------------------------- | ----------- |
| -76.3% |   -29 | 100.0% |  38 → 9 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| -76.3% |   -29 | 100.0% |  38 → 9 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| -88.2% |   -15 | 100.0% |  17 → 2 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                              | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ----------- |
| -82.4% |   -14 | 68.0% → 30.0% |  17 → 3 | `G1ParScanThreadState::steal_and_trim_queue`                        | `<unknown>` |
| -40.0% |    -2 | 20.0% → 30.0% |   5 → 3 | `G1ScanHRForRegionClosure::scan_memregion`                          | `<unknown>` |
|    new |    +1 |  0.0% → 10.0% |   0 → 1 | `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                          | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------- | ----------- |
|  -37.9% |   -11 | 87.9% → 100.0% | 29 → 18 | `G1RebuildRSAndScrubTask::work` | `<unknown>` |
| removed |    -4 |   12.1% → 0.0% |   4 → 0 | `G1ClearBitMapTask::work`       | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| -77.8% |   -14 | 100.0% |  18 → 4 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -37.9% |   -11 | 100.0% | 29 → 18 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------- | ----------- |
| -31.8% |    -7 | 78.6% → 88.2% | 22 → 15 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`  | `<unknown>` |
| -66.7% |    -4 | 21.4% → 11.8% |   6 → 2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Caller              | Location    |
| -----: | ----: | -----: | ------: | ------------------- | ----------- |
| -37.9% |   -11 | 100.0% | 29 → 18 | `WorkerThread::run` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                   | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| -47.6% |   -10 | 100.0% | 21 → 11 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` | `<unknown>` |

##### `G1CodeBlobClosure::do_code_blob` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1ScanAndCountCodeBlobClosure::do_code_blob` | `<unknown>` |

##### `G1CodeRootSet::nmethods_do` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1ScanCodeRootsClosure::do_heap_region` | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1RemSet::scan_collection_set_code_roots` | `<unknown>` |

##### `G1RemSet::scan_collection_set_code_roots` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |

##### `G1ScanAndCountCodeBlobClosure::do_code_blob` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>` | `<unknown>` |

##### `G1ScanCodeRootsClosure::do_heap_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1CollectedHeap::par_iterate_regions_array` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                            | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -7 | 87.5% → 0.0% |   7 → 0 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |

##### `G1CollectedHeap::do_collection_pause_at_safepoint_helper` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                         | Location    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------- | ----------- |
| removed |    -6 | 85.7% → 0.0% |   6 → 0 | `G1CollectedHeap::do_collection_pause_at_safepoint`            | `<unknown>` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `G1CollectedHeap::start_concurrent_gc_for_metadata_allocation` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                          | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
|  -54.5% |    -6 | 91.7% → 100.0% |  11 → 5 | `G1ParScanThreadState::trim_queue_to_threshold` | `<unknown>` |
| removed |    -1 |    8.3% → 0.0% |   1 → 0 | `G1ParScanThreadState::steal_and_trim_queue`    | `<unknown>` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                        |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `<init>` | `java.io.ByteArrayOutputStream` |

##### `I2C/C2I adapters(0x)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller   | Location                                                        |
| ------: | ----: | ------------: | ------: | -------- | --------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>` | `org.jetbrains.kotlin.metadata.ProtoBuf$ValueParameter$Builder` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Matcher::match` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------- | ----------- |
|  +53.6% |   +15 | 71.8% → 78.2% | 28 → 43 | `Matcher::xform`       | `<unknown>` |
|  +33.3% |    +2 | 15.4% → 14.5% |   6 → 8 | `Matcher::find_shared` | `<unknown>` |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `DecodeNNode::Opcode`  | `<unknown>` |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `IfTrueNode::Opcode`   | `<unknown>` |
| removed |    -1 |   2.6% → 0.0% |   1 → 0 | `RegionNode::Opcode`   | `<unknown>` |

##### `Compile::optimize_loops` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                     | Location    |
| ------: | ----: | -------------: | ------: | -------------------------- | ----------- |
|  +34.8% |   +16 | 97.9% → 100.0% | 46 → 62 | `PhaseIdealLoop::optimize` | `<unknown>` |
| removed |    -1 |    2.1% → 0.0% |   1 → 0 | `Compile::print_method`    | `<unknown>` |

##### `Matcher::xform` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| +200.0% |    +6 | 10.7% → 20.9% |   3 → 9 | `Arena::contains`                     | `<unknown>` |
|     new |    +4 |   0.0% → 9.3% |   0 → 4 | `Matcher::match_sfpt`                 | `<unknown>` |
|  +22.2% |    +4 | 64.3% → 51.2% | 18 → 22 | `Matcher::match_tree`                 | `<unknown>` |
| removed |    -2 |   7.1% → 0.0% |   2 → 0 | `Node::clone`                         | `<unknown>` |
| removed |    -1 |   3.6% → 0.0% |   1 → 0 | `CallRuntimeNode::calling_convention` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|  +87.5% |    +7 |  8.2% → 14.3% |  8 → 15 | `PhaseIdealLoop::build_loop_early`     | `<unknown>` |
|  +14.3% |    +4 | 28.9% → 30.5% | 28 → 32 | `PhaseIdealLoop::build_loop_late`      | `<unknown>` |
|  +22.2% |    +2 |  9.3% → 10.5% |  9 → 11 | `PhaseIdealLoop::build_loop_tree`      | `<unknown>` |
|  -10.0% |    -2 | 20.6% → 17.1% | 20 → 18 | `PhaseIdealLoop::split_if_with_blocks` | `<unknown>` |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `Compile::print_method`                | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------- | ----------- |
|     new |    +5 | 0.0% → 20.8% |   0 → 5 | `PhaseIdealLoop::compute_lca_of_uses`   | `<unknown>` |
| removed |    -1 |  6.3% → 0.0% |   1 → 0 | `Node_Array::grow`                      | `<unknown>` |
|     new |    +1 |  0.0% → 4.2% |   0 → 1 | `PhiNode::Opcode`                       | `<unknown>` |
|     new |    +1 |  0.0% → 4.2% |   0 → 1 | `ProjNode::is_uncommon_trap_if_pattern` | `<unknown>` |
|     new |    +1 |  0.0% → 4.2% |   0 → 1 | `ProjNode::is_uncommon_trap_proj`       | `<unknown>` |

##### `nmethod::nmethod` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|     new |    +4 |  0.0% → 23.5% |   0 → 4 | `G1CollectedHeap::register_nmethod` | `<unknown>` |
| +200.0% |    +2 | 11.1% → 17.6% |   1 → 3 | `CodeBuffer::copy_code_to`          | `<unknown>` |
|  +25.0% |    +1 | 44.4% → 29.4% |   4 → 5 | `CompiledMethod::CompiledMethod`    | `<unknown>` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `nmethod::copy_scopes_pcs`          | `<unknown>` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `nmethod::copy_values`              | `<unknown>` |

##### `LIR_Assembler::process_debug_info` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                           | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ | ----------- |
| +350.0% |    +7 | 66.7% → 90.0% |   2 → 9 | `LIR_Assembler::record_non_safepoint_debug_info` | `<unknown>` |

##### `LIR_Assembler::record_non_safepoint_debug_info` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| +125.0% |    +5 | 80.0% → 75.0% |   4 → 9 | `DebugInformationRecorder::describe_scope`    | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `DebugInformationRecorder::add_non_safepoint` | `<unknown>` |

##### `Matcher::Label_Root` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| +200.0% |    +6 | 42.9% → 64.3% |   3 → 9 | `State::DFA`              | `<unknown>` |
|  +80.0% |    +4 | 71.4% → 64.3% |   5 → 9 | `Matcher::Label_Root`     | `<unknown>` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `Arena::grow`             | `<unknown>` |
|     new |    +1 |   0.0% → 7.1% |   0 → 1 | `TypeInstPtr::add_offset` | `<unknown>` |

##### `Matcher::match_tree` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| +100.0% |    +7 | 38.9% → 56.0% |  7 → 14 | `Matcher::Label_Root`          | `<unknown>` |
|  -75.0% |    -3 |  22.2% → 4.0% |   4 → 1 | `Chunk::next_chop`             | `<unknown>` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `Matcher::ReduceInst_Interior` | `<unknown>` |
|     new |    +1 |   0.0% → 4.0% |   0 → 1 | `Node::match_edge`             | `<unknown>` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `_platform_memset`             | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`<unknown>`)

|  Change | Delta |              % |  Samples | Callee                               | Location    |
| ------: | ----: | -------------: | -------: | ------------------------------------ | ----------- |
|   +8.2% |    +8 | 99.0% → 100.0% | 97 → 105 | `PhaseIdealLoop::build_and_optimize` | `<unknown>` |
| removed |    -1 |    1.0% → 0.0% |    1 → 0 | `_platform_bzero`                    | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early` (`<unknown>`)

| Change | Delta |            % | Samples | Callee             | Location    |
| -----: | ----: | -----------: | ------: | ------------------ | ----------- |
|    new |    +2 | 0.0% → 13.3% |   0 → 2 | `Node::pinned`     | `<unknown>` |
|    new |    +1 |  0.0% → 6.7% |   0 → 1 | `HaltNode::Opcode` | `<unknown>` |

##### `nmethod::new_nmethod` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                 | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|  +88.9% |    +8 | 64.3% → 81.0% |  9 → 17 | `nmethod::nmethod`                     | `<unknown>` |
| removed |    -3 |  21.4% → 0.0% |   3 → 0 | `InstanceKlass::add_dependent_nmethod` | `<unknown>` |
|     new |    +1 |   0.0% → 4.8% |   0 → 1 | `CodeBlob::allocation_size`            | `<unknown>` |
| +100.0% |    +1 |   7.1% → 9.5% |   1 → 2 | `CodeCache::allocate`                  | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                  | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 28.6% |   0 → 2 | `SharedRuntime::fixup_callers_callsite` | `<unknown>` |

##### `PhaseIdealLoop::optimize` (`<unknown>`)

| Change | Delta |             % |  Samples | Callee                           | Location    |
| -----: | ----: | ------------: | -------: | -------------------------------- | ----------- |
|  +7.1% |    +7 | 85.2% → 86.8% | 98 → 105 | `PhaseIdealLoop::PhaseIdealLoop` | `<unknown>` |
|  -6.3% |    -1 | 13.9% → 12.4% |  16 → 15 | `PhaseIterGVN::optimize`         | `<unknown>` |

##### `PhaseIterGVN::optimize` (`<unknown>`)

|  Change | Delta |           % | Samples | Callee                 | Location    |
| ------: | ----: | ----------: | ------: | ---------------------- | ----------- |
|     new |    +3 | 0.0% → 5.1% |   0 → 3 | `RegionNode::hash`     | `<unknown>` |
|     new |    +1 | 0.0% → 1.7% |   0 → 1 | `AddPNode::Value`      | `<unknown>` |
|     new |    +1 | 0.0% → 1.7% |   0 → 1 | `BoolNode::Ideal`      | `<unknown>` |
| removed |    -1 | 1.9% → 0.0% |   1 → 0 | `IfNode::Ideal`        | `<unknown>` |
|     new |    +1 | 0.0% → 1.7% |   0 → 1 | `IfProjNode::Identity` | `<unknown>` |

##### `State::DFA` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|    new |    +4 |  0.0% → 44.4% |   0 → 4 | `State::_sub_Op_ConI`               | `<unknown>` |
|    new |    +1 |  0.0% → 11.1% |   0 → 1 | `Matcher::scalable_vector_reg_size` | `<unknown>` |
|    new |    +1 |  0.0% → 11.1% |   0 → 1 | `State::_sub_Op_AddP`               | `<unknown>` |
| -50.0% |    -1 | 66.7% → 11.1% |   2 → 1 | `State::_sub_Op_ConL`               | `<unknown>` |
|    new |    +1 |  0.0% → 11.1% |   0 → 1 | `State::_sub_Op_ConP`               | `<unknown>` |

##### `accept` (`org.jetbrains.kotlin.ir.declarations.IrFile`)

|  Change | Delta |             % | Samples | Callee      | Location                                                    |
| ------: | ----: | ------------: | ------: | ----------- | ----------------------------------------------------------- |
|     new |    +3 |  0.0% → 25.0% |   0 → 3 | `visitFile` | `org.jetbrains.kotlin.ir.visitors.IrVisitor`                |
| +100.0% |    +1 |         16.7% |   1 → 2 | `visitFile` | `org.jetbrains.kotlin.ir.visitors.IrElementTransformerVoid` |
|  +50.0% |    +1 | 33.3% → 25.0% |   2 → 3 | `visitFile` | `org.jetbrains.kotlin.ir.visitors.IrTransformer`            |
|  +50.0% |    +1 | 33.3% → 25.0% |   2 → 3 | `visitFile` | `org.jetbrains.kotlin.ir.visitors.IrVisitorVoid`            |

##### `PhaseIdealLoop::compute_lca_of_uses` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                               | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------- | ----------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `PhaseIdealLoop::dom_lca_for_get_late_ctrl_internal` | `<unknown>` |

##### `ciEnv::register_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|  +50.0% |    +7 | 60.9% → 75.0% | 14 → 21 | `nmethod::new_nmethod`                | `<unknown>` |
|     new |    +2 |   0.0% → 7.1% |   0 → 2 | `Dependencies::encode_content_bytes`  | `<unknown>` |
|  -66.7% |    -2 |  13.0% → 3.6% |   3 → 1 | `Mutex::lock`                         | `<unknown>` |
| removed |    -1 |   4.3% → 0.0% |   1 → 0 | `CodeBuffer::finalize_oop_references` | `<unknown>` |
| removed |    -1 |   4.3% → 0.0% |   1 → 0 | `CodeCache::gc_on_allocation`         | `<unknown>` |

##### `ConnectionGraph::do_analysis` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                                          | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
| +37.5% |    +3 | 100.0% → 91.7% |  8 → 11 | `ConnectionGraph::compute_escape`               | `<unknown>` |
|    new |    +1 |    0.0% → 8.3% |   0 → 1 | `ConnectionGraph::add_node_to_connection_graph` | `<unknown>` |

##### `LinearScan::build_intervals` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|     new |    +2 |  0.0% → 20.0% |   0 → 2 | `LinearScan::add_def`            | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `Arena::grow`                    | `<unknown>` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `Instruction::as_Constant`       | `<unknown>` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `LIRGenerator::is_vreg_flag_set` | `<unknown>` |
| +100.0% |    +1 | 16.7% → 20.0% |   1 → 2 | `LIR_OpVisitState::visit`        | `<unknown>` |

##### `LinearScan::compute_debug_info_for_scope` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
| +400.0% |    +4 | 33.3% → 71.4% |   1 → 5 | `LinearScan::compute_debug_info_for_scope`   | `<unknown>` |
| +200.0% |    +2 | 33.3% → 42.9% |   1 → 3 | `LinearScan::append_scope_value`             | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `Instruction::as_Constant`                   | `<unknown>` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `LinearScan::append_scope_value_for_operand` | `<unknown>` |

##### `Matcher::match_sfpt` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                | Location    |
| -----: | ----: | -----------: | ------: | --------------------- | ----------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `Matcher::match_tree` | `<unknown>` |

##### `MethodData::initialize` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                        | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------- | ----------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `MethodData::post_initialize` | `<unknown>` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `MethodData::initialize_data` | `<unknown>` |

##### `Parse::build_exits` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                     | Location    |
| -----: | ----: | -----------: | ------: | -------------------------- | ----------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `GraphKit::clone_map`      | `<unknown>` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `GraphKit::set_all_memory` | `<unknown>` |

##### `State::_sub_Op_ConI` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                               | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `Assembler::operand_valid_for_logical_immediate`     | `<unknown>` |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `Assembler::operand_valid_for_sve_logical_immediate` | `<unknown>` |

##### `__vfprintf` (`<unknown>`)

| Change | Delta |            % | Samples | Callee    | Location    |
| -----: | ----: | -----------: | ------: | --------- | ----------- |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `__ultoa` | `<unknown>` |

##### `_vsnprintf` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee       | Location    |
| ------: | ----: | -----: | ------: | ------------ | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `__vfprintf` | `<unknown>` |

##### `klassVtable::initialize_vtable` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                 | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `klassVtable::fill_in_mirandas`        | `<unknown>` |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `klassVtable::update_inherited_vtable` | `<unknown>` |

##### `klassVtable::initialize_vtable_and_check_constraints` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `klassVtable::initialize_vtable` | `<unknown>` |

##### `os::vsnprintf` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee       | Location    |
| ------: | ----: | -----: | ------: | ------------ | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `_vsnprintf` | `<unknown>` |

##### `BarrierSetNMethod::nmethod_stub_entry_barrier` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                     | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------ | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `BarrierSetNMethod::guard_value`           | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `BarrierSetNMethod::nmethod_entry_barrier` | `<unknown>` |

##### `ClassVerifier::verify_field_instructions` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                             | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `SignatureStream::find_symbol`     | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `SignatureStream::SignatureStream` | `<unknown>` |

##### `GlobalValueNumbering::GlobalValueNumbering` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------- |
|  +33.3% |    +2 |        66.7% |   6 → 8 | `BlockBegin::iterate_preorder` | `<unknown>` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `Constant::hash`               | `<unknown>` |
|     new |    +1 |  0.0% → 8.3% |   0 → 1 | `Instruction::as_Phi`          | `<unknown>` |

##### `ImmutableOopMapBuilder::build` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
|     new |    +2 | 0.0% → 40.0% |   0 → 2 | `ImmutableOopMap::ImmutableOopMap`  | `<unknown>` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `ImmutableOopMapBuilder::heap_size` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `_platform_memcmp`                  | `<unknown>` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `_platform_memmove`                 | `<unknown>` |

##### `InterpreterRuntime::anewarray` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                 | Location    |
| -----: | ----: | -----------: | ------: | -------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `Klass::check_array_allocation_length` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `pthread_jit_write_protect_np`         | `<unknown>` |

##### `acceptChildren` (`org.jetbrains.kotlin.ir.declarations.IrClass`)

| Change | Delta |             % | Samples | Callee   | Location                                                |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `accept` | `org.jetbrains.kotlin.ir.declarations.IrSimpleFunction` |

##### `acceptChildren` (`org.jetbrains.kotlin.ir.declarations.IrPackageFragment`)

|  Change | Delta |      % | Samples | Callee   | Location                                       |
| ------: | ----: | -----: | ------: | -------- | ---------------------------------------------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `accept` | `org.jetbrains.kotlin.ir.declarations.IrClass` |

##### `accept` (`org.jetbrains.kotlin.fir.expressions.FirAnonymousFunctionExpression`)

|  Change | Delta |             % | Samples | Callee                             | Location                                                                          |
| ------: | ----: | ------------: | ------: | ---------------------------------- | --------------------------------------------------------------------------------- |
| +250.0% |    +5 | 66.7% → 87.5% |   2 → 7 | `visitAnonymousFunctionExpression` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `visitAnonymousFunctionExpression` | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                  |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `visitAnonymousFunctionExpression` | `org.jetbrains.kotlin.fir.visitors.FirVisitor`                                    |

##### `fixVariable` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |             % | Samples | Callee           | Location                                                                     |
| ------: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------------------------------------- |
| +300.0% |    +3 | 33.3% → 50.0% |   1 → 4 | `findResultType` | `org.jetbrains.kotlin.resolve.calls.inference.components.ResultTypeResolver` |
| +100.0% |    +2 | 66.7% → 50.0% |   2 → 4 | `fixVariable`    | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl` |

##### `fixVariableIfReady` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |      % | Samples | Callee        | Location                                                               |
| ------: | ----: | -----: | ------: | ------------- | ---------------------------------------------------------------------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `fixVariable` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `mapSignature` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

|  Change | Delta |             % | Samples | Callee                      | Location                                                         |
| ------: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------------------------------- |
|     new |    +5 |  0.0% → 62.5% |   0 → 5 | `writeParameter`            | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `makeJvmMethodSignature`    | `org.jetbrains.kotlin.codegen.signature.JvmSignatureWriter`      |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `mapFunctionName`           | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |
|  -50.0% |    -1 | 66.7% → 12.5% |   2 → 1 | `mapReturnType`             | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `writeFormalTypeParameters` | `org.jetbrains.kotlin.backend.jvm.mapping.IrTypeMapper`          |

##### `mapSignature$default` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

|  Change | Delta |      % | Samples | Callee         | Location                                                         |
| ------: | ----: | -----: | ------: | -------------- | ---------------------------------------------------------------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `mapSignature` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `visitAnonymousFunction` (`org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`)

|  Change | Delta |              % | Samples | Callee                | Location                                                                          |
| ------: | ----: | -------------: | ------: | --------------------- | --------------------------------------------------------------------------------- |
| +200.0% |    +4 | 100.0% → 85.7% |   2 → 6 | `visitNestedElements` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `access$checkElement` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `getContext`          | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `visitAnonymousFunctionExpression` (`org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`)

|  Change | Delta |      % | Samples | Callee                             | Location                                                                          |
| ------: | ----: | -----: | ------: | ---------------------------------- | --------------------------------------------------------------------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `visitAnonymousFunction`           | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
| +250.0% |    +5 | 100.0% |   2 → 7 | `visitAnonymousFunctionExpression` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `writeParameter` (`org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper`)

| Change | Delta |            % | Samples | Callee                  | Location                                                         |
| -----: | ----: | -----------: | ------: | ----------------------- | ---------------------------------------------------------------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `writeParameterType`    | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `writeParameterType`    | `org.jetbrains.kotlin.codegen.signature.BothSignatureWriter`     |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `writeParameterTypeEnd` | `org.jetbrains.kotlin.codegen.signature.JvmSignatureWriter`      |

##### `accept` (`org.jetbrains.kotlin.fir.declarations.FirValueParameter`)

|  Change | Delta |            % | Samples | Callee                | Location                                                                                        |
| ------: | ----: | -----------: | ------: | --------------------- | ----------------------------------------------------------------------------------------------- |
| +400.0% |    +4 |       100.0% |   1 → 5 | `visitValueParameter` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`               |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `visitValueParameter` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.DeclarationCheckersDiagnosticComponent` |

##### `accept` (`org.jetbrains.kotlin.fir.expressions.FirArgumentList`)

| Change | Delta |      % | Samples | Callee              | Location                                       |
| -----: | ----: | -----: | ------: | ------------------- | ---------------------------------------------- |
| +66.7% |    +4 | 100.0% |  6 → 10 | `visitArgumentList` | `org.jetbrains.kotlin.fir.visitors.FirVisitor` |

##### `accept` (`org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`)

|  Change | Delta |             % | Samples | Callee                 | Location                                                                          |
| ------: | ----: | ------------: | ------: | ---------------------- | --------------------------------------------------------------------------------- |
| +133.3% |    +4 | 60.0% → 77.8% |   3 → 7 | `visitResolvedTypeRef` | `org.jetbrains.kotlin.fir.analysis.checkers.type.TypeCheckersDiagnosticComponent` |
|  +80.0% |    +4 |        100.0% |   5 → 9 | `visitResolvedTypeRef` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `acceptChildren` (`org.jetbrains.kotlin.fir.expressions.impl.FirResolvedArgumentList`)

|  Change | Delta |             % | Samples | Callee   | Location                                                              |
| ------: | ----: | ------------: | ------: | -------- | --------------------------------------------------------------------- |
| +250.0% |    +5 | 33.3% → 70.0% |   2 → 7 | `accept` | `org.jetbrains.kotlin.fir.expressions.FirAnonymousFunctionExpression` |
|  -50.0% |    -1 | 33.3% → 10.0% |   2 → 1 | `accept` | `org.jetbrains.kotlin.fir.expressions.FirFunctionCall`                |

##### `addDeclarationProto` (`org.jetbrains.kotlin.fir.serialization.FirElementSerializer`)

| Change | Delta |             % | Samples | Callee          | Location                                                      |
| -----: | ----: | ------------: | ------: | --------------- | ------------------------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `functionProto` | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer` |

##### `compileInlineFunction` (`org.jetbrains.kotlin.backend.jvm.codegen.IrSourceCompilerForInline`)

|  Change | Delta |              % | Samples | Callee               | Location                                                |
| ------: | ----: | -------------: | ------: | -------------------- | ------------------------------------------------------- |
| +166.7% |    +5 | 75.0% → 100.0% |   3 → 8 | `generateMethodNode` | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen` |

##### `functionProto` (`org.jetbrains.kotlin.fir.serialization.FirElementSerializer`)

| Change | Delta |            % | Samples | Callee                | Location                                                      |
| -----: | ----: | -----------: | ------: | --------------------- | ------------------------------------------------------------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `normalizeVisibility` | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `typeParameterProto`  | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `valueParameterProto` | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer` |

##### `packagePartProto` (`org.jetbrains.kotlin.fir.serialization.FirElementSerializer`)

| Change | Delta |             % | Samples | Callee                | Location                                                      |
| -----: | ----: | ------------: | ------: | --------------------- | ------------------------------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `addDeclarationProto` | `org.jetbrains.kotlin.fir.serialization.FirElementSerializer` |

##### `processConstraints` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |      % | Samples | Callee                                | Location                                                                     |
| -----: | ----: | -----: | ------: | ------------------------------------- | ---------------------------------------------------------------------------- |
| +50.0% |    +4 | 100.0% |  8 → 12 | `processConstraintsIgnoringForksData` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `linkToTargetMethod` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |            % | Samples | Callee             | Location                                     |
| -----: | ----: | -----------: | ------: | ------------------ | -------------------------------------------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `newInvokeSpecial` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `newInvokeSpecial` (`java.lang.invoke.DirectMethodHandle$Holder`)

| Change | Delta |            % | Samples | Callee             | Location                                                                            |
| -----: | ----: | -----------: | ------: | ------------------ | ----------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 50.0% |   0 → 2 | `allocateInstance` | `java.lang.invoke.DirectMethodHandle`                                               |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `<init>`           | `org.jetbrains.kotlin.fir.builder.AbstractRawFirBuilder$$Lambda.0x000000700153fcf8` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `invokeBasic`      | `java.lang.invoke.MethodHandle`                                                     |

##### `<init>` (`java.util.ArrayList`)

| Change | Delta |            % | Samples | Callee    | Location                                |
| -----: | ----: | -----------: | ------: | --------- | --------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `toArray` | `kotlin.collections.AbstractCollection` |

##### `addMethod` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |            % | Samples | Callee             | Location                                    |
| -----: | ----: | -----------: | ------: | ------------------ | ------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `emitStaticInvoke` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `append` (`java.lang.StringBuilder`)

| Change | Delta |            % | Samples | Callee                     | Location                          |
| -----: | ----: | -----------: | ------: | -------------------------- | --------------------------------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `append`                   | `java.lang.AbstractStringBuilder` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `resolve_opt_virtual_call` | `<unknown>`                       |

##### `asType` (`java.lang.invoke.MethodHandle`)

| Change | Delta |             % | Samples | Callee           | Location                        |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `asTypeUncached` | `java.lang.invoke.MethodHandle` |

##### `asTypeUncached` (`java.lang.invoke.MethodHandle`)

| Change | Delta |             % | Samples | Callee                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------- | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `makePairwiseConvert` | `java.lang.invoke.MethodHandleImpl` |

##### `collectionSizeOrDefault` (`kotlin.collections.CollectionsKt__IterablesKt`)

| Change | Delta |            % | Samples | Callee | Location                                 |
| -----: | ----: | -----------: | ------: | ------ | ---------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `size` | `kotlin.collections.AbstractMutableList` |

##### `compileToBytecode` (`java.lang.invoke.LambdaForm`)

| Change | Delta |              % | Samples | Callee                   | Location                                    |
| -----: | ----: | -------------: | ------: | ------------------------ | ------------------------------------------- |
| +50.0% |    +1 | 100.0% → 75.0% |   2 → 3 | `generateCustomizedCode` | `java.lang.invoke.InvokerBytecodeGenerator` |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `methodType`             | `java.lang.invoke.LambdaForm`               |

##### `emitStaticInvoke` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |            % | Samples | Callee              | Location                                      |
| -----: | ----: | -----------: | ------: | ------------------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `emitPushArguments` | `java.lang.invoke.InvokerBytecodeGenerator`   |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `visitMethodInsn`   | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `generateCustomizedCodeBytes` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |      % | Samples | Callee      | Location                                    |
| ------: | ----: | -----: | ------: | ----------- | ------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `addMethod` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `invokeStatic` (`java.lang.invoke.DirectMethodHandle$Holder`)

| Change | Delta |              % | Samples | Callee        | Location                                           |
| -----: | ----: | -------------: | ------: | ------------- | -------------------------------------------------- |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `make`        | `java.lang.invoke.BoundMethodHandle$Species_LLLLL` |
| +50.0% |    +1 | 100.0% → 75.0% |   2 → 3 | `metafactory` | `java.lang.invoke.LambdaMetafactory`               |

##### `makePairwiseConvert` (`java.lang.invoke.MethodHandleImpl`)

| Change | Delta |             % | Samples | Callee                        | Location                            |
| -----: | ----: | ------------: | ------: | ----------------------------- | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `makePairwiseConvert`         | `java.lang.invoke.MethodHandleImpl` |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `makePairwiseConvertByEditor` | `java.lang.invoke.MethodHandleImpl` |

##### `makePairwiseConvertByEditor` (`java.lang.invoke.MethodHandleImpl`)

| Change | Delta |            % | Samples | Callee                    | Location                                          |
| -----: | ----: | -----------: | ------: | ------------------------- | ------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `computeValueConversions` | `java.lang.invoke.MethodHandleImpl`               |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `copyWithExtendL`         | `java.lang.invoke.BoundMethodHandle$Species_LLLL` |

##### `parseAnnotation2` (`sun.reflect.annotation.AnnotationParser`)

|  Change | Delta |            % | Samples | Callee             | Location                                  |
| ------: | ----: | -----------: | ------: | ------------------ | ----------------------------------------- |
| +100.0% |    +1 |        50.0% |   1 → 2 | `getInstance`      | `sun.reflect.annotation.AnnotationType`   |
| +100.0% |    +1 |        50.0% |   1 → 2 | `parseMemberValue` | `sun.reflect.annotation.AnnotationParser` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `parseSig`         | `sun.reflect.annotation.AnnotationParser` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `skipAnnotation`   | `sun.reflect.annotation.AnnotationParser` |

##### `parseAnnotations` (`sun.reflect.annotation.AnnotationParser`)

|  Change | Delta |      % | Samples | Callee              | Location                                  |
| ------: | ----: | -----: | ------: | ------------------- | ----------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `parseAnnotations2` | `sun.reflect.annotation.AnnotationParser` |

##### `parseAnnotations2` (`sun.reflect.annotation.AnnotationParser`)

|  Change | Delta |      % | Samples | Callee             | Location                                  |
| ------: | ----: | -----: | ------: | ------------------ | ----------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `parseAnnotation2` | `sun.reflect.annotation.AnnotationParser` |

##### `toList` (`kotlin.sequences.SequencesKt___SequencesKt`)

| Change | Delta |            % | Samples | Callee         | Location                                        |
| -----: | ----: | -----------: | ------: | -------------- | ----------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `hasNext`      | `kotlin.sequences.FilteringSequence$iterator$1` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ic_miss_stub` | `<unknown>`                                     |

##### `toString` (`java.lang.Long`)

| Change | Delta |             % | Samples | Callee     | Location         |
| -----: | ----: | ------------: | ------: | ---------- | ---------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `toString` | `java.lang.Long` |
|    new |    +1 |  0.0% → 50.0% |   0 → 1 | `getChars` | `java.lang.Long` |

##### `G1CollectedHeap::register_nmethod` (`<unknown>`)

| Change | Delta |             % | Samples | Callee             | Location    |
| -----: | ----: | ------------: | ------: | ------------------ | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `nmethod::oops_do` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------- | ----------- |
| removed |    -3 |  30.0% → 0.0% |   3 → 0 | `G1CMObjArrayProcessor::process_slice`                                                         | `<unknown>` |
|  +60.0% |    +3 | 50.0% → 57.1% |   5 → 8 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|     new |    +1 |   0.0% → 7.1% |   0 → 1 | `ClassLoaderData::oops_do`                                                                     | `<unknown>` |
|     new |    +1 |   0.0% → 7.1% |   0 → 1 | `G1CMObjArrayProcessor::process_obj`                                                           | `<unknown>` |
| +100.0% |    +1 | 10.0% → 14.3% |   1 → 2 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1CMBitMap::iterate` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
| +100.0% |    +2 | 25.0% → 36.4% |   2 → 4 | `G1CMTask::drain_local_queue`                  | `<unknown>` |
|  +50.0% |    +2 | 50.0% → 54.5% |   4 → 6 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `G1CMTask::drain_global_stack`                 | `<unknown>` |

##### `G1CMTask::drain_local_queue` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | ----------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `void G1CMTask::process_grey_task_entry<true>` | `<unknown>` |

##### `G1CMConcurrentMarkingTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                      | Location    |
| -----: | ----: | -----: | ------: | --------------------------- | ----------- |
| +14.3% |    +2 | 100.0% | 14 → 16 | `G1CMTask::do_marking_step` | `<unknown>` |

##### `G1CMTask::do_marking_step` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                        | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------- | ----------- |
|  +37.5% |    +3 | 57.1% → 68.8% |  8 → 11 | `G1CMBitMap::iterate`                                                                                         | `<unknown>` |
| removed |    -2 |  14.3% → 0.0% |   2 → 0 | `TaskTerminator::offer_termination`                                                                           | `<unknown>` |
|  +33.3% |    +1 | 21.4% → 25.0% |   3 → 4 | `G1CMTask::drain_local_queue`                                                                                 | `<unknown>` |
|     new |    +1 |   0.0% → 6.3% |   0 → 1 | `GenericTaskQueueSet<GenericTaskQueue<G1TaskQueueEntry, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `<unknown>` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `void G1CMTask::process_grey_task_entry<true>`                                                                | `<unknown>` |

##### `G1CMObjArrayProcessor::process_obj` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                        | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1CardSetHashTable::grow` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ConcurrentHashTable<G1CardSetHashTableConfig, (MEMFLAGS)6>::internal_grow_range` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                                | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void OopOopIterateBoundedDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1RootProcessor::evacuate_roots` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------- | ----------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `G1RootProcessor::process_java_roots` | `<unknown>` |

##### `G1RootProcessor::process_java_roots` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                               | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `Threads::possibly_parallel_oops_do` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                          | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `G1CMTask::make_reference_grey` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |     % |     Samples | Callee                | Location    |
| -----: | ----: | ----: | ----------: | --------------------- | ----------- |
| -21.7% |  -240 | 99.9% | 1,107 → 867 | `thread_native_entry` | `<unknown>` |

##### `thread_native_entry` (`<unknown>`)

|  Change | Delta |              % |     Samples | Callee                                  | Location    |
| ------: | ----: | -------------: | ----------: | --------------------------------------- | ----------- |
|  -21.6% |  -239 | 99.9% → 100.0% | 1,106 → 867 | `Thread::call_run`                      | `<unknown>` |
| removed |    -1 |    0.1% → 0.0% |       1 → 0 | `Monitor::wait_without_safepoint_check` | `<unknown>` |

##### `thread_start` (`<unknown>`)

| Change | Delta |      % |     Samples | Callee           | Location    |
| -----: | ----: | -----: | ----------: | ---------------- | ----------- |
| -21.7% |  -240 | 100.0% | 1,108 → 868 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                          | Location    |
| ------: | ----: | ------------: | --------: | ------------------------------- | ----------- |
|  -15.9% |  -154 | 87.3% → 93.7% | 966 → 812 | `JavaThread::thread_main_inner` | `<unknown>` |
|  -54.4% |   -62 |  10.3% → 6.0% |  114 → 52 | `WorkerThread::run`             | `<unknown>` |
| removed |   -18 |   1.6% → 0.0% |    18 → 0 | `VMThread::run`                 | `<unknown>` |
|  -60.0% |    -3 |   0.5% → 0.2% |     5 → 2 | `WatcherThread::run`            | `<unknown>` |
|  -66.7% |    -2 |   0.3% → 0.1% |     3 → 1 | `ConcurrentGCThread::run`       | `<unknown>` |

##### `JavaThread::thread_main_inner` (`<unknown>`)

|  Change | Delta |              % |   Samples | Callee                                                   | Location    |
| ------: | ----: | -------------: | --------: | -------------------------------------------------------- | ----------- |
|  -15.3% |  -147 | 99.3% → 100.0% | 959 → 812 | `CompileBroker::compiler_thread_loop`                    | `<unknown>` |
| removed |    -6 |    0.6% → 0.0% |     6 → 0 | `ServiceThread::service_thread_entry`                    | `<unknown>` |
| removed |    -1 |    0.1% → 0.0% |     1 → 0 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                     | Location    |
| ------: | ----: | ------------: | --------: | ------------------------------------------ | ----------- |
|  -12.8% |  -117 | 95.5% → 98.4% | 916 → 799 | `CompileBroker::invoke_compiler_on_method` | `<unknown>` |
|  -68.3% |   -28 |   4.3% → 1.6% |   41 → 13 | `CompileQueue::get`                        | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `CompileBroker::init_compiler_runtime`     | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `CompileTaskWrapper::~CompileTaskWrapper`  | `<unknown>` |

##### `main` (`org.jetbrains.kotlin.preloading.Preloader`)

| Change | Delta |      % |   Samples | Callee | Location                                    |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------- |
| -22.8% |  -125 | 100.0% | 548 → 423 | `run`  | `org.jetbrains.kotlin.preloading.Preloader` |

##### `run` (`org.jetbrains.kotlin.preloading.Preloader`)

|  Change | Delta |             % |   Samples | Callee                            | Location                                               |
| ------: | ----: | ------------: | --------: | --------------------------------- | ------------------------------------------------------ |
|  -16.3% |   -68 | 75.9% → 82.3% | 416 → 348 | `invoke`                          | `java.lang.reflect.Method`                             |
|  -43.1% |   -56 | 23.7% → 17.5% |  130 → 74 | `preloadClasses`                  | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `InterpreterRuntime::resolve_ldc` | `<unknown>`                                            |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `joining`                         | `java.util.stream.Collectors`                          |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `stream`                          | `java.util.Collection`                                 |

##### `CompileBroker::invoke_compiler_on_method` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                          | Location    |
| -----: | ----: | ------------: | --------: | ------------------------------- | ----------- |
| -10.6% |   -66 | 68.1% → 69.8% | 624 → 558 | `C2Compiler::compile_method`    | `<unknown>` |
| -15.1% |   -41 | 29.7% → 28.9% | 272 → 231 | `Compiler::compile_method`      | `<unknown>` |
| -50.0% |    -3 |   0.7% → 0.4% |     6 → 3 | `CompilationLog::log_compile`   | `<unknown>` |
| -40.0% |    -2 |   0.5% → 0.4% |     5 → 3 | `ciEnv::ciEnv`                  | `<unknown>` |
| -50.0% |    -2 |   0.4% → 0.3% |     4 → 2 | `ciEnv::get_method_from_handle` | `<unknown>` |

##### `invoke` (`java.lang.reflect.Method`)

| Change | Delta |           % |   Samples | Callee                  | Location                                          |
| -----: | ----: | ----------: | --------: | ----------------------- | ------------------------------------------------- |
| -16.5% |   -69 |      100.0% | 417 → 348 | `invoke`                | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|    new |    +1 | 0.0% → 0.3% |     0 → 1 | `acquireMethodAccessor` | `java.lang.reflect.Method`                        |

##### `invoke` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Callee       | Location                                          |
| -----: | ----: | -----: | --------: | ------------ | ------------------------------------------------- |
| -16.5% |   -69 | 100.0% | 417 → 348 | `invokeImpl` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeImpl` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|  Change | Delta |              % |   Samples | Callee           | Location                               |
| ------: | ----: | -------------: | --------: | ---------------- | -------------------------------------- |
|  -16.3% |   -68 | 99.8% → 100.0% | 416 → 348 | `invokeExact_MT` | `java.lang.invoke.Invokers$Holder`     |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `linkMethod`     | `java.lang.invoke.MethodHandleNatives` |

##### `doMain` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|  Change | Delta |              % |   Samples | Callee                 | Location                                                   |
| ------: | ----: | -------------: | --------: | ---------------------- | ---------------------------------------------------------- |
|  -16.2% |   -67 | 99.8% → 100.0% | 414 → 347 | `doMainNoExit$default` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`    |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `getValue`             | `org.jetbrains.kotlin.cli.common.CompilerSystemProperties` |

##### `invoke` (`java.lang.invoke.LambdaForm$MH.0x0000007001009800`)

| Change | Delta |      % |   Samples | Callee         | Location                          |
| -----: | ----: | -----: | --------: | -------------- | --------------------------------- |
| -16.3% |   -68 | 100.0% | 416 → 348 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH` |

##### `invokeExact_MT` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |           % |   Samples | Callee         | Location                                            |
| -----: | ----: | ----------: | --------: | -------------- | --------------------------------------------------- |
| -16.3% |   -68 |      100.0% | 416 → 348 | `invoke`       | `java.lang.invoke.LambdaForm$MH.0x0000007001009800` |
| -42.9% |    -3 | 1.7% → 1.1% |     7 → 4 | `invokeStatic` | `java.lang.invoke.LambdaForm$DMH`                   |
| +50.0% |    +1 | 0.5% → 0.9% |     2 → 3 | `invokeStatic` | `java.lang.invoke.DirectMethodHandle$Holder`        |

##### `invokeStatic` (`java.lang.invoke.LambdaForm$DMH`)

| Change | Delta |           % |   Samples | Callee        | Location                                     |
| -----: | ----: | ----------: | --------: | ------------- | -------------------------------------------- |
| -16.3% |   -68 |      100.0% | 416 → 348 | `main`        | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |
| -42.9% |    -3 | 1.7% → 1.1% |     7 → 4 | `metafactory` | `java.lang.invoke.LambdaMetafactory`         |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Callee | Location                                               |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------------------ |
| -16.3% |   -68 | 100.0% | 416 → 348 | `main` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `main` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

| Change | Delta |             % |   Samples | Callee   | Location                                                |
| -----: | ----: | ------------: | --------: | -------- | ------------------------------------------------------- |
| -16.4% |   -68 | 99.8% → 99.7% | 415 → 347 | `doMain` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Callee | Location                                      |
| -----: | ----: | -----: | --------: | ------ | --------------------------------------------- |
| -16.2% |   -67 | 100.0% | 413 → 346 | `exec` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doMainNoExit$default` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |             % |   Samples | Callee         | Location                                                |
| -----: | ----: | ------------: | --------: | -------------- | ------------------------------------------------------- |
| -16.2% |   -67 | 99.8% → 99.7% | 413 → 346 | `doMainNoExit` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `C2Compiler::compile_method` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee              | Location    |
| ------: | ----: | ------------: | --------: | ------------------- | ----------- |
|  -10.3% |   -64 | 99.4% → 99.6% | 620 → 556 | `Compile::Compile`  | `<unknown>` |
| removed |    -2 |   0.3% → 0.0% |     2 → 0 | `Compile::~Compile` | `<unknown>` |

##### `Compile::Compile` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                                   | Location    |
| -----: | ----: | ------------: | --------: | ---------------------------------------- | ----------- |
| -10.5% |   -33 |         50.4% | 313 → 280 | `Compile::Code_Gen`                      | `<unknown>` |
| -32.1% |   -27 | 13.5% → 10.3% |   84 → 57 | `ParseGenerator::generate`               | `<unknown>` |
| -38.5% |    -5 |   2.1% → 1.4% |    13 → 8 | `PhaseRemoveUseless::PhaseRemoveUseless` | `<unknown>` |
| -50.0% |    -1 |   0.3% → 0.2% |     2 → 1 | `CallGenerator::for_inline`              | `<unknown>` |
|  +0.5% |    +1 | 32.9% → 36.9% | 204 → 205 | `Compile::Optimize`                      | `<unknown>` |

##### `Compilation::compile_java_method` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                         | Location    |
| ------: | ----: | ------------: | -------: | ------------------------------ | ----------- |
|  -22.5% |   -23 | 40.8% → 38.7% | 102 → 79 | `Compilation::build_hir`       | `<unknown>` |
|  -16.0% |   -16 | 40.0% → 41.2% | 100 → 84 | `Compilation::emit_lir`        | `<unknown>` |
|  -13.6% |    -6 | 17.6% → 18.6% |  44 → 38 | `Compilation::emit_code_body`  | `<unknown>` |
|     new |    +1 |   0.0% → 0.5% |    0 → 1 | `FrameMap::FrameMap`           | `<unknown>` |
| removed |    -1 |   0.4% → 0.0% |    1 → 0 | `LIR_Assembler::LIR_Assembler` | `<unknown>` |

##### `Compilation::Compilation` (`<unknown>`)

|  Change | Delta |              % |   Samples | Callee                            | Location    |
| ------: | ----: | -------------: | --------: | --------------------------------- | ----------- |
|  -14.8% |   -40 | 99.6% → 100.0% | 270 → 230 | `Compilation::compile_method`     | `<unknown>` |
| removed |    -1 |    0.4% → 0.0% |     1 → 0 | `ciMethodData::set_would_profile` | `<unknown>` |

##### `Compilation::compile_method` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                               | Location    |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------- | ----------- |
|  -18.4% |   -46 | 92.6% → 88.7% | 250 → 204 | `Compilation::compile_java_method`                   | `<unknown>` |
|  +41.2% |    +7 |  6.3% → 10.4% |   17 → 24 | `ciEnv::register_method`                             | `<unknown>` |
| removed |    -1 |   0.4% → 0.0% |     1 → 0 | `DebugInformationRecorder::DebugInformationRecorder` | `<unknown>` |
|  -50.0% |    -1 |   0.7% → 0.4% |     2 → 1 | `Dependencies::assert_common_1`                      | `<unknown>` |
|     new |    +1 |   0.0% → 0.4% |     0 → 1 | `tlv_get_addr`                                       | `<unknown>` |

##### `Compile::Code_Gen` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                            | Location    |
| ------: | ----: | ------------: | --------: | --------------------------------- | ----------- |
|  +41.0% |   +16 | 12.5% → 19.6% |   39 → 55 | `Matcher::match`                  | `<unknown>` |
|  -29.2% |   -14 | 15.3% → 12.1% |   48 → 34 | `PhaseCFG::do_global_code_motion` | `<unknown>` |
|  -29.8% |   -14 | 15.0% → 11.8% |   47 → 33 | `PhaseOutput::Output`             | `<unknown>` |
|   -6.1% |   -10 | 52.4% → 55.0% | 164 → 154 | `PhaseChaitin::Register_Allocate` | `<unknown>` |
| removed |    -5 |   1.6% → 0.0% |     5 → 0 | `PhaseCFG::PhaseCFG`              | `<unknown>` |

##### `CompileQueue::get` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
|  -72.5% |   -29 | 97.6% → 84.6% | 40 → 11 | `Monitor::wait`                  | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `CompilationPolicy::select_task` | `<unknown>` |
| removed |    -1 |   2.4% → 0.0% |   1 → 0 | `Mutex::lock`                    | `<unknown>` |
|     new |    +1 |   0.0% → 7.7% |   0 → 1 | `tlv_get_addr`                   | `<unknown>` |

##### `Compilation::build_hir` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
| -28.8% |   -23 | 78.4% → 72.2% | 80 → 57 | `IR::IR`                                     | `<unknown>` |
| +33.3% |    +3 |  8.8% → 15.2% |  9 → 12 | `GlobalValueNumbering::GlobalValueNumbering` | `<unknown>` |
| -66.7% |    -2 |   2.9% → 1.3% |   3 → 1 | `IR::compute_code`                           | `<unknown>` |
| -50.0% |    -2 |   3.9% → 2.5% |   4 → 2 | `IR::compute_use_counts`                     | `<unknown>` |
| +66.7% |    +2 |   2.9% → 6.3% |   3 → 5 | `IR::eliminate_null_checks`                  | `<unknown>` |

##### `GraphBuilder::GraphBuilder` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                               | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
| -26.7% |   -20 | 93.8% → 96.5% | 75 → 55 | `GraphBuilder::iterate_all_blocks`   | `<unknown>` |
| -66.7% |    -2 |   3.8% → 1.8% |   3 → 1 | `BlockBegin::iterate_preorder`       | `<unknown>` |
| -50.0% |    -1 |   2.5% → 1.8% |   2 → 1 | `BlockListBuilder::BlockListBuilder` | `<unknown>` |

##### `CompilationPolicy::event` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                               | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
|  -83.3% |   -20 | 88.9% → 66.7% |  24 → 4 | `CompileBroker::compile_method`                      | `<unknown>` |
| removed |    -1 |   3.7% → 0.0% |   1 → 0 | `CompLevel CompilationPolicy::common<CallPredicate>` | `<unknown>` |
| removed |    -1 |   3.7% → 0.0% |   1 → 0 | `CompilationPolicy::call_event`                      | `<unknown>` |
| +100.0% |    +1 |  3.7% → 33.3% |   1 → 2 | `CompilationPolicy::create_mdo`                      | `<unknown>` |

##### `CompileBroker::compile_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
|  -83.3% |   -20 |        100.0% |  24 → 4 | `CompileBroker::compile_method`               | `<unknown>` |
|  -85.7% |   -18 | 87.5% → 75.0% |  21 → 3 | `CompileBroker::compile_method_base`          | `<unknown>` |
| removed |    -2 |   8.3% → 0.0% |   2 → 0 | `ConstantPool::resolve_string_constants_impl` | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `Method::load_signature_classes`              | `<unknown>` |
| removed |    -1 |   4.2% → 0.0% |   1 → 0 | `Mutex::lock`                                 | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                      | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|  -26.0% |   -19 | 97.3% → 98.2% | 73 → 54 | `GraphBuilder::iterate_bytecodes_for_block` | `<unknown>` |
| removed |    -2 |   2.7% → 0.0% |   2 → 0 | `ValueMap::kill_all`                        | `<unknown>` |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `ValueStack::ValueStack`                    | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|  -19.7% |   -12 | 83.6% → 90.7% | 61 → 49 | `GraphBuilder::invoke`       | `<unknown>` |
| removed |    -3 |   4.1% → 0.0% |   3 → 0 | `BlockBegin::try_merge`      | `<unknown>` |
|  -16.7% |    -2 | 16.4% → 18.5% | 12 → 10 | `GraphBuilder::access_field` | `<unknown>` |
|     new |    +2 |   0.0% → 3.7% |   0 → 2 | `GraphBuilder::new_instance` | `<unknown>` |
| removed |    -1 |   1.4% → 0.0% |   1 → 0 | `Goto::Goto`                 | `<unknown>` |

##### `CompileBroker::compile_method_base` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|  -93.8% |   -15 | 76.2% → 33.3% |  16 → 1 | `Mutex::lock`                         | `<unknown>` |
|  -50.0% |    -2 | 19.0% → 66.7% |   4 → 2 | `CompileBroker::create_compile_task`  | `<unknown>` |
| removed |    -1 |   4.8% → 0.0% |   1 → 0 | `_pthread_mutex_firstfit_unlock_slow` | `<unknown>` |

##### `IntervalWalker::walk_to` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ----------- |
|  -43.8% |   -14 | 74.4% → 72.0% | 32 → 18 | `LinearScanWalker::activate_current` | `<unknown>` |
|  -44.4% |    -4 | 20.9% → 20.0% |   9 → 5 | `IntervalWalker::walk_to`            | `<unknown>` |
| removed |    -1 |   2.3% → 0.0% |   1 → 0 | `MoveResolver::add_mapping`          | `<unknown>` |

##### `ciBytecodeStream::get_method` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                           | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ | ----------- |
|  -46.7% |    -7 | 40.5% → 42.1% |  15 → 8 | `ciObjectFactory::get_metadata`                  | `<unknown>` |
|  -37.5% |    -6 | 43.2% → 52.6% | 16 → 10 | `ciEnv::get_method_by_index_impl`                | `<unknown>` |
| removed |    -2 |   5.4% → 0.0% |   2 → 0 | `ciObjectFactory::get_unloaded_method`           | `<unknown>` |
| removed |    -1 |   2.7% → 0.0% |   1 → 0 | `ConstantPool::has_local_signature_at_if_loaded` | `<unknown>` |
| removed |    -1 |   2.7% → 0.0% |   1 → 0 | `SafepointMechanism::process`                    | `<unknown>` |

##### `Compilation::emit_lir` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| -56.3% |    -9 |  16.0% → 8.3% |  16 → 7 | `BlockList::iterate_forward` | `<unknown>` |
| -10.8% |    -9 | 83.0% → 88.1% | 83 → 74 | `LinearScan::do_linear_scan` | `<unknown>` |
|    new |    +1 |   0.0% → 1.2% |   0 → 1 | `LIRGenerator::LIRGenerator` | `<unknown>` |
|    new |    +1 |   0.0% → 1.2% |   0 → 1 | `LinearScan::assign_reg_num` | `<unknown>` |

##### `LinearScan::allocate_registers` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                               | Location    |
| -----: | ----: | -------------: | ------: | ------------------------------------ | ----------- |
| -40.0% |   -16 | 100.0% → 96.0% | 40 → 24 | `IntervalWalker::walk_to`            | `<unknown>` |
|    new |    +1 |    0.0% → 4.0% |   0 → 1 | `LinearScanWalker::LinearScanWalker` | `<unknown>` |

##### `_pthread_mutex_firstfit_lock_slow` (`<unknown>`)

| Change | Delta |      % | Samples | Callee               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -83.1% |   -64 | 100.0% | 77 → 13 | `__psynch_mutexwait` | `<unknown>` |

##### `WorkerThread::run` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
|  -72.2% |   -39 | 47.4% → 28.8% | 54 → 15 | `G1EvacuateRegionsBaseTask::work` | `<unknown>` |
|  -37.9% |   -11 | 25.4% → 34.6% | 29 → 18 | `G1RebuildRSAndScrubTask::work`   | `<unknown>` |
|  -66.7% |    -6 |   7.9% → 5.8% |   9 → 3 | `semaphore_wait_trap`             | `<unknown>` |
| removed |    -4 |   3.5% → 0.0% |   4 → 0 | `G1ClearBitMapTask::work`         | `<unknown>` |
| removed |    -3 |   2.6% → 0.0% |   3 → 0 | `G1CMRootRegionScanTask::work`    | `<unknown>` |

##### `PlatformMonitor::wait` (`<unknown>`)

| Change | Delta |             % | Samples | Callee               | Location    |
| -----: | ----: | ------------: | ------: | -------------------- | ----------- |
| -80.6% |   -50 | 86.1% → 85.7% | 62 → 12 | `__psynch_cvwait`    | `<unknown>` |
| -88.9% |    -8 |  12.5% → 7.1% |   9 → 1 | `_pthread_cond_wait` | `<unknown>` |

##### `Compiler::compile_method` (`<unknown>`)

|  Change | Delta |           % |   Samples | Callee                      | Location    |
| ------: | ----: | ----------: | --------: | --------------------------- | ----------- |
|  -15.1% |   -41 |       99.6% | 271 → 230 | `Compilation::Compilation`  | `<unknown>` |
|     new |    +1 | 0.0% → 0.4% |     0 → 1 | `Chunk::next_chop`          | `<unknown>` |
| removed |    -1 | 0.4% → 0.0% |     1 → 0 | `Compilation::~Compilation` | `<unknown>` |

##### `Mutex::lock` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                              | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
| -85.7% |   -30 | 97.2% → 100.0% |  35 → 5 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `Monitor::wait` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                  | Location    |
| -----: | ----: | -----: | ------: | ----------------------- | ----------- |
| -73.2% |   -30 | 100.0% | 41 → 11 | `PlatformMonitor::wait` | `<unknown>` |

##### `Parse::do_all_blocks` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                           | Location    |
| ------: | ----: | -------------: | ------: | -------------------------------- | ----------- |
|  -34.9% |   -29 | 98.8% → 100.0% | 83 → 54 | `Parse::do_one_block`            | `<unknown>` |
|  -66.7% |    -2 |    3.6% → 1.9% |   3 → 1 | `Parse::merge_common`            | `<unknown>` |
| removed |    -1 |    1.2% → 0.0% |   1 → 0 | `GraphKit::add_parse_predicates` | `<unknown>` |
| removed |    -1 |    1.2% → 0.0% |   1 → 0 | `JVMState::clone_shallow`        | `<unknown>` |

##### `Parse::Parse` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|  -35.7% |   -30 | 97.7% → 94.7% | 84 → 54 | `Parse::do_all_blocks`          | `<unknown>` |
|     new |    +4 |   0.0% → 7.0% |   0 → 4 | `Parse::build_exits`            | `<unknown>` |
| removed |    -4 |   4.7% → 0.0% |   4 → 0 | `Parse::do_exits`               | `<unknown>` |
| removed |    -1 |   1.2% → 0.0% |   1 → 0 | `Dependencies::assert_common_1` | `<unknown>` |
|     new |    +1 |   0.0% → 1.8% |   0 → 1 | `GraphKit::reset_memory`        | `<unknown>` |

##### `Parse::do_one_block` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------- |
| -30.4% |   -21 | 83.1% → 88.9% | 69 → 48 | `Parse::do_call`         | `<unknown>` |
| -77.8% |    -7 |  10.8% → 3.7% |   9 → 2 | `Parse::do_if`           | `<unknown>` |
| -57.1% |    -4 |   8.4% → 5.6% |   7 → 3 | `Parse::do_one_bytecode` | `<unknown>` |
| -50.0% |    -2 |   4.8% → 3.7% |   4 → 2 | `Parse::array_load`      | `<unknown>` |
|    new |    +2 |   0.0% → 3.7% |   0 → 2 | `Parse::return_current`  | `<unknown>` |

##### `ParseGenerator::generate` (`<unknown>`)

| Change | Delta |      % | Samples | Callee         | Location    |
| -----: | ----: | -----: | ------: | -------------- | ----------- |
| -33.7% |   -29 | 100.0% | 86 → 57 | `Parse::Parse` | `<unknown>` |

##### `Monitor::wait_without_safepoint_check` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                  | Location    |
| -----: | ----: | -------------: | ------: | ----------------------- | ----------- |
| -90.3% |   -28 | 100.0% → 75.0% |  31 → 3 | `PlatformMonitor::wait` | `<unknown>` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| -32.9% |   -23 | 76.1% → 69.1% | 70 → 47 | `inflate_fast`                      | `<unknown>` |
|  -5.6% |    -1 | 19.6% → 25.0% | 18 → 17 | `inflate`                           | `<unknown>` |
| +50.0% |    +1 |   2.2% → 4.4% |   2 → 3 | `jni_GetPrimitiveArrayCritical`     | `<unknown>` |
| -50.0% |    -1 |   2.2% → 1.5% |   2 → 1 | `jni_ReleasePrimitiveArrayCritical` | `<unknown>` |

##### `ThreadCritical::ThreadCritical` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                              | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
|  -76.9% |   -20 | 86.7% → 100.0% |  26 → 6 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |
| removed |    -1 |    3.3% → 0.0% |   1 → 0 | `pthread_mutex_lock`                | `<unknown>` |
| removed |    -1 |    3.3% → 0.0% |   1 → 0 | `pthread_self`                      | `<unknown>` |
| removed |    -1 |    3.3% → 0.0% |   1 → 0 | `stub:pthread_self`                 | `<unknown>` |

##### `exec` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|  Change | Delta |             % |   Samples | Callee            | Location                                                 |
| ------: | ----: | ------------: | --------: | ----------------- | -------------------------------------------------------- |
|  -16.2% |   -67 |        100.0% | 413 → 346 | `exec`            | `org.jetbrains.kotlin.cli.common.CLICompiler`            |
|  -15.7% |   -62 | 95.4% → 96.0% | 394 → 332 | `execImpl`        | `org.jetbrains.kotlin.cli.common.CLICompiler`            |
|  -38.5% |    -5 |   3.1% → 2.3% |    13 → 8 | `<clinit>`        | `org.jetbrains.kotlin.cli.common.ArgumentsKt`            |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `createArguments` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`             |
|     new |    +1 |   0.0% → 0.3% |     0 → 1 | `loadClass`       | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `runPhasedPipeline` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|  Change | Delta |             % |   Samples | Callee                     | Location                                                                    |
| ------: | ----: | ------------: | --------: | -------------------------- | --------------------------------------------------------------------------- |
|  -15.5% |   -60 | 99.0% → 99.7% | 388 → 328 | `invokeToplevel`           | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`                        |
| removed |    -2 |   0.5% → 0.0% |     2 → 0 | `createCompoundPhase`      | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmCliPipeline`                      |
|  -50.0% |    -1 |   0.5% → 0.3% |     2 → 1 | `reportToMessageCollector` | `org.jetbrains.kotlin.cli.common.fir.FirDiagnosticsCompilerResultsReporter` |

##### `doExecutePhased` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |             % |   Samples | Callee                         | Location                                                |
| -----: | ----: | ------------: | --------: | ------------------------------ | ------------------------------------------------------- |
| -15.7% |   -62 |        100.0% | 394 → 332 | `doExecutePhased`              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
| -15.6% |   -61 | 99.5% → 99.7% | 392 → 331 | `execute`                      | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
| -50.0% |    -1 |   0.5% → 0.3% |     2 → 1 | `getDefaultPerformanceManager` | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `execImpl` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Callee            | Location                                     |
| -----: | ----: | -----: | --------: | ----------------- | -------------------------------------------- |
| -15.7% |   -62 | 100.0% | 394 → 332 | `doExecutePhased` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execute` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Callee                                     | Location                                                |
| -----: | ----: | -----: | --------: | ------------------------------------------ | ------------------------------------------------------- |
| -15.6% |   -61 | 100.0% | 392 → 331 | `executeAndReturnPipeLineArtifact$default` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |              % |   Samples | Callee                     | Location                                                |
| -----: | ----: | -------------: | --------: | -------------------------- | ------------------------------------------------------- |
| -16.1% |   -63 | 100.0% → 99.4% | 392 → 329 | `runPhasedPipeline`        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|    new |    +1 |    0.0% → 0.3% |     0 → 1 | `<clinit>`                 | `com.intellij.openapi.util.Disposer`                    |
|    new |    +1 |    0.0% → 0.3% |     0 → 1 | `disposeRootInWriteAction` | `org.jetbrains.kotlin.cli.common.UtilsKt`               |

##### `executeAndReturnPipeLineArtifact$default` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Callee                             | Location                                                |
| -----: | ----: | -----: | --------: | ---------------------------------- | ------------------------------------------------------- |
| -15.6% |   -61 | 100.0% | 392 → 331 | `executeAndReturnPipeLineArtifact` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

| Change | Delta |      % |   Samples | Callee   | Location                                                |
| -----: | ----: | -----: | --------: | -------- | ------------------------------------------------------- |
| -15.5% |   -60 | 100.0% | 388 → 328 | `invoke` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|  Change | Delta |           % |   Samples | Callee          | Location                                                         |
| ------: | ----: | ----------: | --------: | --------------- | ---------------------------------------------------------------- |
|  -15.5% |   -60 |      100.0% | 388 → 328 | `phaseBody`     | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
|  -11.1% |    -2 | 4.6% → 4.9% |   18 → 16 | `phaseBody`     | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|  -20.0% |    -1 | 1.3% → 1.2% |     5 → 4 | `phaseBody`     | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |
| removed |    -1 | 0.3% → 0.0% |     1 → 0 | `runBefore`     | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`          |
|     new |    +1 | 0.0% → 0.3% |     0 → 1 | `setPhaseCount` | `org.jetbrains.kotlin.config.phaser.PhaserState`                 |

##### `invokeToplevel` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

| Change | Delta |      % |   Samples | Callee   | Location                                                    |
| -----: | ----: | -----: | --------: | -------- | ----------------------------------------------------------- |
| -15.5% |   -60 | 100.0% | 388 → 328 | `invoke` | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |

##### `phaseBody` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

| Change | Delta |             % |   Samples | Callee         | Location                                                                           |
| -----: | ----: | ------------: | --------: | -------------- | ---------------------------------------------------------------------------------- |
| -15.5% |   -60 |        100.0% | 388 → 328 | `phaseBody`    | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                                  |
| -19.7% |   -54 | 70.6% → 67.1% | 274 → 220 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`                   |
|  -5.0% |    -4 | 20.6% → 23.2% |   80 → 76 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase`                    |
|  -7.1% |    -2 |   7.2% → 7.9% |   28 → 26 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFir2IrPipelinePhase`                     |
|    new |    +1 |   0.0% → 0.3% |     0 → 1 | `executePhase` | `org.jetbrains.kotlin.cli.pipeline.FrontendFilesForPluginsGenerationPipelinePhase` |

##### `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`)

|  Change | Delta |             % | Samples | Callee         | Location                        |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------- |
|  -28.9% |   -28 | 74.6% → 93.2% | 97 → 69 | `read`         | `java.io.FilterInputStream`     |
| removed |    -7 |   5.4% → 0.0% |   7 → 0 | `<init>`       | `java.io.ByteArrayOutputStream` |
| removed |    -6 |   4.6% → 0.0% |   6 → 0 | `get`          | `java.util.HashMap`             |
|  -75.0% |    -6 |   6.2% → 2.7% |   8 → 2 | `toByteArray`  | `java.io.ByteArrayOutputStream` |
| removed |    -4 |   3.1% → 0.0% |   4 → 0 | `getNextEntry` | `java.util.zip.ZipInputStream`  |

##### `preloadClasses` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`)

| Change | Delta |            % |  Samples | Callee                   | Location                                               |
| -----: | ----: | -----------: | -------: | ------------------------ | ------------------------------------------------------ |
| -43.1% |   -56 |       100.0% | 130 → 74 | `loadAllClassesFromJars` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
| -50.0% |    -7 | 10.8% → 9.5% |   14 → 7 | `preloadClasses`         | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `read` (`java.io.FilterInputStream`)

| Change | Delta |           % | Samples | Callee | Location                       |
| -----: | ----: | ----------: | ------: | ------ | ------------------------------ |
| -28.9% |   -28 |      100.0% | 97 → 69 | `read` | `java.util.zip.ZipInputStream` |
| -66.7% |    -2 | 3.1% → 1.4% |   3 → 1 | `read` | `java.io.BufferedInputStream`  |

##### `read` (`java.util.zip.ZipInputStream`)

|  Change | Delta |              % | Samples | Callee   | Location                            |
| ------: | ----: | -------------: | ------: | -------- | ----------------------------------- |
|  -26.6% |   -25 | 96.9% → 100.0% | 94 → 69 | `read`   | `java.util.zip.InflaterInputStream` |
| removed |    -3 |    3.1% → 0.0% |   3 → 0 | `update` | `java.util.zip.CRC32`               |

##### `read` (`java.util.zip.InflaterInputStream`)

|  Change | Delta |             % | Samples | Callee       | Location                                           |
| ------: | ----: | ------------: | ------: | ------------ | -------------------------------------------------- |
|  -25.3% |   -23 | 93.8% → 97.1% | 91 → 68 | `inflate`    | `java.util.zip.Inflater`                           |
|  -75.0% |    -3 |   4.1% → 1.4% |   4 → 1 | `fill`       | `java.util.zip.InflaterInputStream`                |
| removed |    -1 |   1.0% → 0.0% |   1 → 0 | `fill`       | `java.util.zip.ZipFile$ZipFileInflaterInputStream` |
|     new |    +1 |   0.0% → 1.4% |   0 → 1 | `needsInput` | `java.util.zip.Inflater`                           |

##### `inflate` (`java.util.zip.Inflater`)

| Change | Delta |              % | Samples | Callee              | Location                 |
| -----: | ----: | -------------: | ------: | ------------------- | ------------------------ |
| -25.8% |   -24 | 97.9% → 100.0% | 93 → 69 | `inflateBytesBytes` | `java.util.zip.Inflater` |
| -75.0% |    -3 |    4.2% → 1.4% |   4 → 1 | `inflate`           | `java.util.zip.Inflater` |

##### `loadClass` (`java.lang.ClassLoader`)

|  Change | Delta |             % | Samples | Callee                     | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------- | -------------------------------------------------------- |
|  -24.4% |   -19 | 89.7% → 95.2% | 78 → 59 | `findClass`                | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
| removed |    -3 |   3.4% → 0.0% |   3 → 0 | `loadClass`                | `jdk.internal.jrtfs.JrtFileSystemProvider$JrtFsLoader`   |
| removed |    -2 |   2.3% → 0.0% |   2 → 0 | `loadClass`                | `jdk.internal.loader.ClassLoaders$AppClassLoader`        |
|  -33.3% |    -1 |   3.4% → 3.2% |   3 → 2 | `findBootstrapClassOrNull` | `java.lang.ClassLoader`                                  |
| removed |    -1 |   1.1% → 0.0% |   1 → 0 | `findLoadedClass`          | `java.lang.ClassLoader`                                  |

##### `inflateBytesBytes` (`java.util.zip.Inflater`)

|  Change | Delta |             % | Samples | Callee                                           | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ | ----------- |
|  -26.1% |   -24 | 98.9% → 98.6% | 92 → 68 | `Java_java_util_zip_Inflater_inflateBytesBytes`  | `<unknown>` |
| removed |    -1 |   1.1% → 0.0% |   1 → 0 | `InterpreterRuntime::frequency_counter_overflow` | `<unknown>` |

##### `defineClass` (`java.lang.ClassLoader`)

|  Change | Delta |              % | Samples | Callee            | Location                |
| ------: | ----: | -------------: | ------: | ----------------- | ----------------------- |
|  -23.4% |   -18 |         100.0% | 77 → 59 | `defineClass`     | `java.lang.ClassLoader` |
|  -21.3% |   -16 | 97.4% → 100.0% | 75 → 59 | `defineClass1`    | `java.lang.ClassLoader` |
|  -50.0% |    -1 |    2.6% → 1.7% |   2 → 1 | `postDefineClass` | `java.lang.ClassLoader` |
| removed |    -1 |    1.3% → 0.0% |   1 → 0 | `preDefineClass`  | `java.lang.ClassLoader` |

##### `defineClass1` (`java.lang.ClassLoader`)

| Change | Delta |             % | Samples | Callee                                    | Location                                                 |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | -------------------------------------------------------- |
| -20.5% |   -15 | 97.3% → 98.3% | 73 → 58 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>`                                              |
| +18.2% |    +2 | 14.7% → 22.0% | 11 → 13 | `loadClass`                               | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `getValue` (`kotlin.SynchronizedLazyImpl`)

|  Change | Delta |             % | Samples | Callee   | Location                                                                             |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------------------------------------ |
|  -66.7% |    -4 | 23.1% → 13.3% |   6 → 2 | `invoke` | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass$$Lambda`                    |
|  -50.0% |    -2 | 15.4% → 13.3% |   4 → 2 | `invoke` | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile$$Lambda.0x0000007001388ad0` |
| removed |    -1 |   3.8% → 0.0% |   1 → 0 | `invoke` | `org.jetbrains.kotlin.backend.jvm.JvmIrCodegenFactory$$Lambda`                       |
|  -33.3% |    -1 | 11.5% → 13.3% |   3 → 2 | `invoke` | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$$Lambda.0x0000007001758000`           |
|  -50.0% |    -1 |   7.7% → 6.7% |   2 → 1 | `invoke` | `org.jetbrains.kotlin.cli.common.CLICompiler$$Lambda.0x0000007001006f30`             |

##### `<init>` (`java.io.ByteArrayOutputStream`)

|  Change | Delta |            % | Samples | Callee                         | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------- |
| removed |    -5 | 71.4% → 0.0% |   5 → 0 | `zero_blocks`                  | `<unknown>` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `_new_array_Java`              | `<unknown>` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `new_type_array Runtime1 stub` | `<unknown>` |

##### `get` (`java.util.HashMap`)

|  Change | Delta |              % | Samples | Callee                     | Location            |
| ------: | ----: | -------------: | ------: | -------------------------- | ------------------- |
|  -83.3% |    -5 | 85.7% → 100.0% |   6 → 1 | `getNode`                  | `java.util.HashMap` |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `resolve_opt_virtual_call` | `<unknown>`         |

##### `getValue` (`kotlin.UnsafeLazyImpl`)

|  Change | Delta |            % | Samples | Callee   | Location                                                                                               |
| ------: | ----: | -----------: | ------: | -------- | ------------------------------------------------------------------------------------------------------ |
| removed |    -2 | 11.8% → 0.0% |   2 → 0 | `invoke` | `org.jetbrains.kotlin.fir.analysis.cfa.util.PropertyInitializationInfoData$$Lambda.0x000000e001718c88` |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `invoke` | `org.jetbrains.kotlin.fir.java.enhancement.FirSignatureEnhancement$$Lambda.0x000000e001611fa8`         |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `invoke` | `org.jetbrains.kotlin.fir.lightTree.fir.ValueParameter$$Lambda.0x000000e00152ba98`                     |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.Candidate$$Lambda.0x000000e0016704a0`                |
| +100.0% |    +1 | 5.9% → 18.2% |   1 → 2 | `invoke` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName$$Lambda.0x0000007001667c98`     |

##### `toByteArray` (`java.io.ByteArrayOutputStream`)

|  Change | Delta |              % | Samples | Callee                             | Location           |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ------------------ |
|  -71.4% |    -5 | 87.5% → 100.0% |   7 → 2 | `copyOf`                           | `java.util.Arrays` |
| removed |    -1 |   12.5% → 0.0% |   1 → 0 | `arrayof_jlong_disjoint_arraycopy` | `<unknown>`        |

##### `G1EvacuateRegionsBaseTask::work` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                         | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | ----------- |
|  -76.3% |   -29 | 70.4% → 60.0% |  38 → 9 | `G1EvacuateRegionsTask::evacuate_live_objects` | `<unknown>` |
| removed |    -9 |  16.7% → 0.0% |   9 → 0 | `G1RemSet::scan_collection_set_code_roots`     | `<unknown>` |
|  -14.3% |    -1 | 13.0% → 40.0% |   7 → 6 | `G1EvacuateRegionsTask::scan_roots`            | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| -76.3% |   -29 | 100.0% |  38 → 9 | `G1ParEvacuateFollowersClosure::do_void` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                             | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| -88.2% |   -15 | 44.7% → 22.2% |  17 → 2 | `G1ParEvacuateFollowersClosure::offer_termination` | `<unknown>` |
| -77.8% |   -14 | 47.4% → 44.4% |  18 → 4 | `G1ParScanThreadState::steal_and_trim_queue`       | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -88.2% |   -15 | 100.0% |  17 → 2 | `TaskTerminator::offer_termination` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -54.5% |    -6 | 44.0% → 50.0% |  11 → 5 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `<unknown>` |
|  -57.1% |    -4 | 28.0% → 30.0% |   7 → 3 | `fwd_copy_again`                                                                                                             | `<unknown>` |
| removed |    -1 |   4.0% → 0.0% |   1 → 0 | `_Copy_disjoint_words`                                                                                                       | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `_platform_memset`                                                                                                           | `<unknown>` |
| removed |    -1 |   4.0% → 0.0% |   1 → 0 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

##### `HeapRegionManager::par_iterate` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                             | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------------------------------------------------------------- | ----------- |
|  -37.9% |   -11 | 87.9% → 100.0% | 29 → 18 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `<unknown>` |
| removed |    -4 |   12.1% → 0.0% |   4 → 0 | `G1ClearBitMapTask::G1ClearBitmapHRClosure::do_heap_region`                        | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
|  -82.4% |   -14 | 94.4% → 75.0% |  17 → 3 | `G1ParScanThreadState::trim_queue_to_threshold`   | `<unknown>` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_copy_to_survivor_space` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------- | ----------- |
| -30.4% |    -7 | 79.3% → 88.9% | 23 → 16 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `<unknown>` |
| -66.7% |    -4 | 20.7% → 11.1% |   6 → 2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                 | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------ | ----------- |
| -47.6% |   -10 | 75.0% → 64.7% | 21 → 11 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `<unknown>` |
|    new |    +1 |   0.0% → 5.9% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object`                         | `<unknown>` |
|    new |    +1 |   0.0% → 5.9% |   0 → 1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------- | ----------- |
| -37.9% |   -11 | 100.0% | 29 → 18 | `HeapRegionManager::par_iterate` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
| -46.2% |    -6 | 61.9% → 63.6% |  13 → 7 | `G1CardSet::add_card` | `<unknown>` |
|    new |    +1 |   0.0% → 9.1% |   0 → 1 | `tlv_get_addr`        | `<unknown>` |

##### `G1CodeBlobClosure::do_code_blob` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `nmethod::oops_do_process_weak` | `<unknown>` |

##### `G1CodeRootSet::nmethods_do` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                                                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>` | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1ScanCodeRootsClosure::do_heap_region` | `<unknown>` |

##### `G1RemSet::scan_collection_set_code_roots` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1CollectedHeap::par_iterate_regions_array` | `<unknown>` |

##### `G1ScanAndCountCodeBlobClosure::do_code_blob` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1CodeBlobClosure::do_code_blob` | `<unknown>` |

##### `G1ScanCodeRootsClosure::do_heap_region` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------- |
| removed |    -9 | 100.0% → 0.0% |   9 → 0 | `G1CodeRootSet::nmethods_do` | `<unknown>` |

##### `G1CollectedHeap::do_collection_pause_at_safepoint_helper` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------- |
| removed |    -7 | 100.0% → 0.0% |   7 → 0 | `G1YoungCollector::collect` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                                                       | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -7 | 58.3% → 0.0% |   7 → 0 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +200.0% |    +6 | 0.2% → 0.7% |   3 → 9 | `Arena::contains` ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                                                           |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `DebugInformationRecorder::describe_scope` ← `LIR_Assembler::record_non_safepoint_debug_info` ← `LIR_Assembler::process_debug_info` ← `LIR_Assembler::emit_lir_list` ← `LIR_Assembler::emit_code` ← `Compilation::emit_code_body` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method`                                                                                                                                                            |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `PhaseCFG::schedule_pinned_nodes` ← `PhaseCFG::global_code_motion` ← `PhaseCFG::do_global_code_motion` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                            |
|  +36.4% |    +4 | 0.7% → 1.1% | 11 → 15 | `PhaseChaitin::gather_lrg_masks` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                                              |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `PhaseIdealLoop::split_if_with_blocks` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                         |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `Scheduling::ComputeUseCount` ← `Scheduling::DoScheduling` ← `PhaseOutput::Output` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                                |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `Compile::disconnect_useless_nodes` ← `PhaseCCP::transform` ← `PhaseCCP::do_transform` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                            |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` ← `DebugInformationRecorder::describe_scope` ← `LIR_Assembler::record_non_safepoint_debug_info` ← `LIR_Assembler::process_debug_info` ← `LIR_Assembler::emit_lir_list` ← `LIR_Assembler::emit_code` ← `Compilation::emit_code_body` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `LinearScan::eliminate_spill_moves` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method`                                                                                                                                                                                                                                                                                                 |
|  +75.0% |    +3 | 0.2% → 0.5% |   4 → 7 | `Matcher::find_shared` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                                                                         |
| +100.0% |    +3 | 0.2% → 0.5% |   3 → 6 | `Matcher::match_tree` ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                                                       |
| +100.0% |    +3 | 0.2% → 0.5% |   3 → 6 | `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                                                                               |
| +150.0% |    +3 | 0.1% → 0.4% |   2 → 5 | `PhaseAggressiveCoalesce::insert_copies` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                                      |
|  +60.0% |    +3 | 0.3% → 0.6% |   5 → 8 | `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseIFG::SquareUp` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                                                          |
| +150.0% |    +3 | 0.1% → 0.4% |   2 → 5 | `PhaseIdealLoop::Dominators` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                   |
| +100.0% |    +3 | 0.2% → 0.5% |   3 → 6 | `PhaseIdealLoop::build_loop_early` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                         |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseIdealLoop::build_loop_tree` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                              |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `tlv_get_addr` ← `PhaseChaitin::build_ifg_physical` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method`                                                                                                                                                                                                                                                                                                                                                           |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `CodeHeap::search_freelist` ← `CodeHeap::allocate` ← `CodeCache::allocate` ← `nmethod::new_nmethod` ← `ciEnv::register_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method`                                                                                                                                                                                                                                                                                                    |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -72.7% |   -24 | 2.0% → 0.7% |  33 → 9 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -29.5% |   -18 | 3.6% → 3.3% | 61 → 43 | `inflate_fast` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes` (`java.util.zip.Inflater`) ← `inflate` ← `read` (`java.util.zip.InflaterInputStream`) ← `read` (`java.util.zip.ZipInputStream`) ← `read` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -76.9% |   -10 | 0.8% → 0.2% |  13 → 3 | `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -6 | 0.4% → 0.0% |   6 → 0 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait_without_safepoint_check` ← `ServiceThread::service_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -85.7% |    -6 | 0.4% → 0.1% |   7 → 1 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait_without_safepoint_check` ← `TaskTerminator::offer_termination` ← `G1ParEvacuateFollowersClosure::offer_termination` ← `G1ParEvacuateFollowersClosure::do_void` ← `G1EvacuateRegionsTask::evacuate_live_objects` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -6 | 0.4% → 0.0% |   6 → 0 | `getNode` (`java.util.HashMap`) ← `get` ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -66.7% |    -6 | 0.5% → 0.2% |   9 → 3 | `semaphore_wait_trap` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -31.3% |    -5 | 1.0% → 0.8% | 16 → 11 | `PhaseChaitin::build_ifg_physical` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -33.3% |    -5 | 0.9% → 0.8% | 15 → 10 | `PhaseChaitin::elide_copy` ← `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait_without_safepoint_check` ← `VMThread::wait_for_operation` ← `VMThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -83.3% |    -5 | 0.4% → 0.1% |   6 → 1 | `__psynch_mutexwait` ← `_pthread_mutex_firstfit_lock_slow` ← `_pthread_cond_wait` ← `PlatformMonitor::wait` ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `_platform_memset` ← `MemAllocator::allocate` ← `CollectedHeap::array_allocate` ← `JVM_Clone` ← `clone` (`java.lang.Object`) ← `copyOf` (`java.util.Arrays`) ← `toByteArray` (`java.io.ByteArrayOutputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `swtch_pri` ← `bool ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::internal_insert_get<G1CodeRootSetHashTable::HashTableLookUp, bool ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::insert<G1CodeRootSetHashTable::HashTableLookUp>(Thread*, G1CodeRootSetHashTable::HashTableLookUp&, nmethod* const&, bool*, bool*)::NOP>` ← `G1CodeRootSetHashTable::insert` ← `nmethod::oops_do` ← `G1NmethodProcessor::do_regular_processing` ← `nmethod::oops_do_process_weak` ← `G1CodeBlobClosure::do_code_blob` ← `G1ScanAndCountCodeBlobClosure::do_code_blob` ← `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>` ← `G1CodeRootSet::nmethods_do` ← `G1ScanCodeRootsClosure::do_heap_region` ← `G1CollectedHeap::par_iterate_regions_array` ← `G1RemSet::scan_collection_set_code_roots` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start` |
| removed |    -5 | 0.3% → 0.0% |   5 → 0 | `zero_blocks` ← `<init>` (`java.io.ByteArrayOutputStream`) ← `loadAllClassesFromJars` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses` ← `run` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -66.7% |    -4 | 0.4% → 0.2% |   6 → 2 | `Compile::disconnect_useless_nodes` ← `PhaseRemoveUseless::PhaseRemoveUseless` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `G1ParScanThreadState::do_copy_to_survivor_space` ← `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ParScanThreadState::steal_and_trim_queue` ← `G1ParEvacuateFollowersClosure::do_void` ← `G1EvacuateRegionsTask::evacuate_live_objects` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -57.1% |    -4 | 0.4% → 0.2% |   7 → 3 | `LinearScanWalker::free_collect_inactive_fixed` ← `LinearScanWalker::alloc_free_reg` ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `PhaseChaitin::Simplify` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -4 | 0.2% → 0.0% |   4 → 0 | `RegMask::is_misaligned_pair` ← `PhaseChaitin::gather_lrg_masks` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -80.0% |    -4 | 0.3% → 0.1% |   5 → 1 | `__psynch_cvwait` ← `PlatformMonitor::wait` ← `Monitor::wait_without_safepoint_check` ← `WatcherThread::sleep` ← `WatcherThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
