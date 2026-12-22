# Wall clock sample profile diff

Collected 2,791 → 2,835 samples (+44 samples, +1.6%) in a 4.81s → 4.89s recording.

| Category          |  Change | Delta |             % | Wall clock samples |
| ----------------- | ------: | ----: | ------------: | -----------------: |
| Native            |   +2.6% |   +68 | 93.0% → 93.9% |      2,595 → 2,663 |
| Compiler          |   -4.7% |    -6 |   4.6% → 4.3% |          129 → 123 |
| Ours              |   +6.9% |    +2 |   1.0% → 1.1% |            29 → 31 |
| Standard library  |  -35.7% |    -5 |   0.5% → 0.3% |             14 → 9 |
| Unknown           | removed |   -13 |   0.5% → 0.0% |             13 → 0 |
| Garbage collector |  -22.2% |    -2 |   0.3% → 0.2% |              9 → 7 |
| JIT               |    0.0% |     0 |          0.1% |                  2 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 2,302 → 2,349 samples (82.5% → 82.9%) thread_start at libsystem_pthread.dylib
│   └── 2,302 → 2,349 samples (82.5% → 82.9%) _pthread_start
│       ├── 2,205 → 2,250 samples (79.0% → 79.4%) thread_native_entry at libjvm.dylib
│       │   └── 2,205 → 2,250 samples (79.0% → 79.4%) Thread::call_run
│       │       ├── 911 → 930 samples (32.6% → 32.8%) WorkerThread::run
│       │       │   └── 898 → 920 samples (32.2% → 32.5%, self 36.0% → 36.2% globally) semaphore_wait_trap at libsystem_kernel.dylib
│       │       ├── 820 → 830 samples (29.4% → 29.3%) JavaThread::thread_main_inner
│       │       │   ├── 341 samples (12.2% → 12.0%) CompileBroker::compiler_thread_loop
│       │       │   │   ├── … 166 → 177 samples (5.9% → 6.2%) PlatformMonitor::wait at libjvm.dylib
│       │       │   │   │   ├── 166 → 173 samples (5.9% → 6.1%, self 46.8% → 47.4% globally) __psynch_cvwait at libsystem_kernel.dylib
│       │       │   │   │   └── … 0 → 4 samples (0.0% → 0.1%) __psynch_mutexwait at libsystem_kernel.dylib
│       │       │   │   └── 174 → 163 samples (6.2% → 5.7%) CompileBroker::invoke_compiler_on_method
│       │       │   │       ├── 125 → 112 samples (4.5% → 4.0%) C2Compiler::compile_method
│       │       │   │       │   └── 125 → 112 samples (4.5% → 4.0%) Compile::Compile
│       │       │   │       │       ├── 72 → 59 samples (2.6% → 2.1%) Compile::Code_Gen
│       │       │   │       │       │   ├── 35 → 36 samples (1.3%) PhaseChaitin::Register_Allocate
│       │       │   │       │       │   │   ├── 5 → 6 samples (0.2%) PhaseChaitin::post_allocate_copy_removal
│       │       │   │       │       │   │   │   └── 2 → 5 samples (0.1% → 0.2%) PhaseChaitin::elide_copy
│       │       │   │       │       │   │   ├── 5 → 4 samples (0.2% → 0.1%) PhaseLive::compute
│       │       │   │       │       │   │   │   └── 2 → 0 samples (0.1% → 0.0%) IndexSet::initialize
│       │       │   │       │       │   │   └── 25 → 26 samples (0.9%) 17 more callees, led by (0.3% → 0.2%) PhaseChaitin::build_ifg_physical
│       │       │   │       │       │   └── 37 → 23 samples (1.3% → 0.8%) 6 more callees, led by (0.5% → 0.3%) Matcher::match
│       │       │   │       │       ├── 35 → 39 samples (1.3% → 1.4%) Compile::Optimize
│       │       │   │       │       │   ├── … 3 → 0 samples (0.1% → 0.0%) PhaseIdealLoop::build_loop_early at libjvm.dylib
│       │       │   │       │       │   └── 22 → 29 samples (0.8% → 1.0%) 8 more callees, led by (0.3% → 0.4%) PhaseIdealLoop::optimize
│       │       │   │       │       └── 18 → 14 samples (0.6% → 0.5%) 5 more callees, led by (0.5% → 0.4%) ParseGenerator::generate
│       │       │   │       └── … 41 → 46 samples (1.5% → 1.6%) Compilation::compile_java_method at libjvm.dylib
│       │       │   │           ├── … 0 → 2 samples (0.0% → 0.1%) DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)> at libjvm.dylib
│       │       │   │           └── 33 → 35 samples (1.2%) 2 more callees, led by (0.6% → 0.7%) Compilation::emit_lir
│       │       │   └── 479 → 489 samples (17.2%) 5 more callees, led by (3.4% → 3.5%) JvmtiAgentThread::start_function_wrapper
│       │       ├── 282 → 294 samples (10.1% → 10.4%) ConcurrentGCThread::run
│       │       │   └── 282 → 294 samples (10.1% → 10.4%) 3 more callees, led by (3.4% → 3.5%) G1ConcurrentMarkThread::run_service
│       │       └── 192 → 196 samples (6.9%) 2 more callees, led by (3.4% → 3.5%) VMThread::run
│       └── … 96 → 98 samples (3.4% → 3.5%) __ulock_wait at libsystem_kernel.dylib
├── 90 → 95 samples (3.2% → 3.4%) main(String[]) at org.jetbrains.kotlin.preloading.Preloader
│   └── 90 → 95 samples (3.2% → 3.4%) run(String[])
│       ├── 75 → 80 samples (2.7% → 2.8%) invoke(Object, Object[]) at java.lang.reflect.Method …
│       └── … 7 → 10 samples (0.3% → 0.4%) inflate_fast at libzip.dylib
├── 13 → 0 samples (0.5% → 0.0%) (no call stack)
└── 386 → 391 samples (13.8%) 5 more root frames, led by (3.4% → 3.5%) run() at java.lang.ref.Finalizer$FinalizerThread
```

## Hottest functions

### Self wall clock samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % | Wall clock samples | Function                                                                                                                                                 | Location                 |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
|   +3.1% |   +40 | 46.8% → 47.4% |      1,305 → 1,345 | `__psynch_cvwait`                                                                                                                                        | `libsystem_kernel.dylib` |
|   +2.2% |   +22 | 36.0% → 36.2% |      1,004 → 1,026 | `semaphore_wait_trap`                                                                                                                                    | `libsystem_kernel.dylib` |
| +200.0% |    +8 |   0.1% → 0.4% |             4 → 12 | `__psynch_mutexwait`                                                                                                                                     | `libsystem_kernel.dylib` |
| +500.0% |    +5 |  <0.1% → 0.2% |              1 → 6 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`           |
| +400.0% |    +4 |  <0.1% → 0.2% |              1 → 5 | `IndexSetIterator::advance_and_next`                                                                                                                     | `libjvm.dylib`           |
| +150.0% |    +3 |   0.1% → 0.2% |              2 → 5 | `PhaseChaitin::elide_copy`                                                                                                                               | `libjvm.dylib`           |
|  +42.9% |    +3 |   0.3% → 0.4% |             7 → 10 | `inflate_fast`                                                                                                                                           | `libzip.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `ClassVerifier::verify_method`                                                                                                                           | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `CodeCache::make_marked_nmethods_deoptimized`                                                                                                            | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `Dict::doubhash`                                                                                                                                         | `libjvm.dylib`           |
| +200.0% |    +2 |  <0.1% → 0.1% |              1 → 3 | `IntervalWalker::walk_to`                                                                                                                                | `libjvm.dylib`           |
| +200.0% |    +2 |  <0.1% → 0.1% |              1 → 3 | `LinearScanWalker::alloc_free_reg`                                                                                                                       | `libjvm.dylib`           |
| +200.0% |    +2 |  <0.1% → 0.1% |              1 → 3 | `PhaseAggressiveCoalesce::insert_copies`                                                                                                                 | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `PhaseCFG::partial_latency_of_defs`                                                                                                                      | `libjvm.dylib`           |
| +200.0% |    +2 |  <0.1% → 0.1% |              1 → 3 | `PhaseIdealLoop::build_loop_late`                                                                                                                        | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `PhaseIterGVN::optimize`                                                                                                                                 | `libjvm.dylib`           |
| +200.0% |    +2 |  <0.1% → 0.1% |              1 → 3 | `PhaseLive::compute`                                                                                                                                     | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `RegMask::is_UP`                                                                                                                                         | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `SymbolTable::lookup_only`                                                                                                                               | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `ValueStack::values_do`                                                                                                                                  | `libjvm.dylib`           |

##### Native

|  Change | Delta |             % | Wall clock samples | Function                                                                                                                                                 | Location                 |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
|   +3.1% |   +40 | 46.8% → 47.4% |      1,305 → 1,345 | `__psynch_cvwait`                                                                                                                                        | `libsystem_kernel.dylib` |
|   +2.2% |   +22 | 36.0% → 36.2% |      1,004 → 1,026 | `semaphore_wait_trap`                                                                                                                                    | `libsystem_kernel.dylib` |
| +200.0% |    +8 |   0.1% → 0.4% |             4 → 12 | `__psynch_mutexwait`                                                                                                                                     | `libsystem_kernel.dylib` |
| +500.0% |    +5 |  <0.1% → 0.2% |              1 → 6 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`           |
|  +42.9% |    +3 |   0.3% → 0.4% |             7 → 10 | `inflate_fast`                                                                                                                                           | `libzip.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `ClassVerifier::verify_method`                                                                                                                           | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `CodeCache::make_marked_nmethods_deoptimized`                                                                                                            | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `Dict::doubhash`                                                                                                                                         | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `SymbolTable::lookup_only`                                                                                                                               | `libjvm.dylib`           |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `__psynch_cvbroad`                                                                                                                                       | `libsystem_kernel.dylib` |
|   +2.1% |    +2 |   3.4% → 3.5% |            96 → 98 | `__ulock_wait`                                                                                                                                           | `libsystem_kernel.dylib` |
|   +2.1% |    +2 |   3.4% → 3.5% |            96 → 98 | `mach_msg2_trap`                                                                                                                                         | `libsystem_kernel.dylib` |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `C2EntryBarrierStub::emit`                                                                                                                               | `libjvm.dylib`           |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `ClassFileParser::parse_constant_pool_entries`                                                                                                           | `libjvm.dylib`           |
| +100.0% |    +1 |  <0.1% → 0.1% |              1 → 2 | `ClassFileParser::skip_over_field_signature`                                                                                                             | `libjvm.dylib`           |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `ClassFileParser::verify_legal_class_name`                                                                                                               | `libjvm.dylib`           |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `ClassVerifier::generate_code_data`                                                                                                                      | `libjvm.dylib`           |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `ClassVerifier::verify_invoke_instructions`                                                                                                              | `libjvm.dylib`           |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `ConstMethod::localvariable_table_start`                                                                                                                 | `libjvm.dylib`           |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `DataLayout::cell_count`                                                                                                                                 | `libjvm.dylib`           |

##### Compiler

|  Change | Delta |            % | Wall clock samples | Function                                         | Location       |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------ | -------------- |
| +400.0% |    +4 | <0.1% → 0.2% |              1 → 5 | `IndexSetIterator::advance_and_next`             | `libjvm.dylib` |
| +150.0% |    +3 |  0.1% → 0.2% |              2 → 5 | `PhaseChaitin::elide_copy`                       | `libjvm.dylib` |
| +200.0% |    +2 | <0.1% → 0.1% |              1 → 3 | `IntervalWalker::walk_to`                        | `libjvm.dylib` |
| +200.0% |    +2 | <0.1% → 0.1% |              1 → 3 | `LinearScanWalker::alloc_free_reg`               | `libjvm.dylib` |
| +200.0% |    +2 | <0.1% → 0.1% |              1 → 3 | `PhaseAggressiveCoalesce::insert_copies`         | `libjvm.dylib` |
|     new |    +2 |  0.0% → 0.1% |              0 → 2 | `PhaseCFG::partial_latency_of_defs`              | `libjvm.dylib` |
| +200.0% |    +2 | <0.1% → 0.1% |              1 → 3 | `PhaseIdealLoop::build_loop_late`                | `libjvm.dylib` |
|     new |    +2 |  0.0% → 0.1% |              0 → 2 | `PhaseIterGVN::optimize`                         | `libjvm.dylib` |
| +200.0% |    +2 | <0.1% → 0.1% |              1 → 3 | `PhaseLive::compute`                             | `libjvm.dylib` |
|     new |    +2 |  0.0% → 0.1% |              0 → 2 | `RegMask::is_UP`                                 | `libjvm.dylib` |
|     new |    +2 |  0.0% → 0.1% |              0 → 2 | `ValueStack::values_do`                          | `libjvm.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `Assembler::operand_valid_for_add_sub_immediate` | `libjvm.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `Assembler::operand_valid_for_logical_immediate` | `libjvm.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `BlockListBuilder::set_leaders`                  | `libjvm.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `CmpPNode::Opcode`                               | `libjvm.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `Compile::disconnect_useless_nodes`              | `libjvm.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `ConINode::Opcode`                               | `libjvm.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `ConnectionGraph::add_base`                      | `libjvm.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `ConnectionGraph::add_edge`                      | `libjvm.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `ConnectionGraph::add_node_to_connection_graph`  | `libjvm.dylib` |

##### Ours

| Change | Delta |            % | Wall clock samples | Function                                                                                                                    | Location                                                                                                |
| -----: | ----: | -----------: | -----------------: | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `<init>(ClassId)`                                                                                                           | `org.jetbrains.kotlin.fir.symbols.impl.ConeClassLikeLookupTagImpl`                                      |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `<init>(ControlFlowGraph, int, DefaultConstructorMarker)`                                                                   | `org.jetbrains.kotlin.fir.resolve.dfa.cfg.CFGNode`                                                      |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `IrSimpleTypeImpl(IrClassifierSymbol, SimpleTypeNullability, List, List, KotlinType)`                                       | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt`                                                 |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `access$2702(ProtoBuf$Annotation$Argument$Value, int)`                                                                      | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`                                      |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `check(CheckerContext, DiagnosticReporter, FirDeclaration)`                                                                 | `org.jetbrains.kotlin.fir.analysis.jvm.checkers.declaration.FirJvmInvalidAndDangerousCharactersChecker` |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `check(CheckerContext, DiagnosticReporter, FirResolvedQualifier)`                                                           | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker`                   |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `compareTo(TowerGroup)`                                                                                                     | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`                                               |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `findClass(JavaClassFinder$Request, GlobalSearchScope)`                                                                     | `org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade$CliFinder`                                        |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `fullyExpandedType(SessionHolder, ConeKotlinType)`                                                                          | `org.jetbrains.kotlin.fir.resolve.TypeExpansionUtilsKt`                                                 |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `getBoundsNullability(TypeParameterMarker)`                                                                                 | `org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts`                                 |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `getCallableId()`                                                                                                           | `org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`                                               |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `getFirstClassifierOrNull(FirScope, CallInfo, ConstructorFilter, FirSession, BodyResolveComponents)`                        | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`                                        |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `getLanguageSettingsComponent(FirSession)`                                                                                  | `org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt`                                               |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `getSession()`                                                                                                              | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CallInfo`                                             |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `getTypeAdjustmentForALoadInstructions(AbstractInsnNode[], MethodNode)`                                                     | `org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer`              |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `isExcluded(FirResolvedImport, Name)`                                                                                       | `org.jetbrains.kotlin.fir.scopes.impl.FirAbstractStarImportingScope`                                    |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `markObsoleteInstruction(InsnList, Frame[])`                                                                                | `org.jetbrains.kotlin.codegen.inline.MethodInliner`                                                     |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `processConstraintsIgnoringForksData(ConstraintInjector$Context, ConstraintInjector$TypeCheckerStateForConstraintInjector)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`                            |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `requiresEmptyStackOnEntry(MethodNode)`                                                                                     | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion`                                    |
|    new |    +1 | 0.0% → <0.1% |              0 → 1 | `resolveType(FirTypeRef, TypeResolutionConfiguration, boolean, boolean, boolean, SupertypeSupplier, boolean)`               | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeResolverImpl`                                   |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Wall clock samples | Function                                      | Location                   |
| ------: | ----: | -----------: | -----------------: | --------------------------------------------- | -------------------------- |
| removed |   -13 |  0.5% → 0.0% |             13 → 0 | `(no call stack)`                             | `<unknown>`                |
| removed |    -4 |  0.1% → 0.0% |              4 → 0 | `PhaseIdealLoop::build_loop_early`            | `libjvm.dylib`             |
|  -80.0% |    -4 | 0.2% → <0.1% |              5 → 1 | `tlv_get_addr`                                | `libdyld.dylib`            |
| removed |    -3 |  0.1% → 0.0% |              3 → 0 | `IndexSet::initialize`                        | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `CProjNode::is_block_proj`                    | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `CodeBuffer::finalize_oop_references`         | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `G1CardSet::add_to_howl`                      | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `LinearScan::build_intervals`                 | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `Matcher::find_shared`                        | `libjvm.dylib`             |
|  -40.0% |    -2 |  0.2% → 0.1% |              5 → 3 | `PhaseChaitin::Split`                         | `libjvm.dylib`             |
|  -66.7% |    -2 | 0.1% → <0.1% |              3 → 1 | `PhaseChaitin::post_allocate_copy_removal`    | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `PhaseIdealLoop::build_loop_late_post_work`   | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `PhaseRemoveUseless::PhaseRemoveUseless`      | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `PhiNode::Ideal`                              | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `RegionNode::is_CFG`                          | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `Scheduling::ComputeRegisterAntidependencies` | `libjvm.dylib`             |
|  -28.6% |    -2 |  0.3% → 0.2% |              7 → 5 | `SymbolTable::do_lookup`                      | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `Unique_Node_List::remove`                    | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `_platform_memcmp`                            | `libsystem_platform.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `forward_copy_longs`                          | `<unknown>`                |

##### Native

|  Change | Delta |            % | Wall clock samples | Function                                                                           | Location                   |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------- | -------------------------- |
|  -80.0% |    -4 | 0.2% → <0.1% |              5 → 1 | `tlv_get_addr`                                                                     | `libdyld.dylib`            |
|  -28.6% |    -2 |  0.3% → 0.2% |              7 → 5 | `SymbolTable::do_lookup`                                                           | `libjvm.dylib`             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `_platform_memcmp`                                                                 | `libsystem_platform.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `forward_copy_longs`                                                               | `<unknown>`                |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `os::malloc`                                                                       | `libjvm.dylib`             |
|  -66.7% |    -2 | 0.1% → <0.1% |              3 → 1 | `pthread_jit_write_protect_np`                                                     | `libsystem_pthread.dylib`  |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `BranchData::cell_count`                                                           | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `Bytecode_member_ref::signature`                                                   | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `ClassFileParser::parse_constant_pool`                                             | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `ComputeLinearScanOrder::compute_order`                                            | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `Dependencies::DepStream::check_call_site_dependency`                              | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `GlobalValueNumbering::GlobalValueNumbering`                                       | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `GrowableArrayWithAllocator<Instruction*, GrowableArray<Instruction*>>::expand_to` | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `GrowableArrayWithAllocator<Symbol*, GrowableArray<Symbol*>>::expand_to`           | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `IdealLoopTree::is_member`                                                         | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `IntConstant::is_constant`                                                         | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `InterpreterRuntime::build_method_counters`                                        | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `JavaCalls::call_helper`                                                           | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `Klass::is_klass`                                                                  | `libjvm.dylib`             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `Method::highest_comp_level`                                                       | `libjvm.dylib`             |

##### Compiler

|  Change | Delta |            % | Wall clock samples | Function                                      | Location       |
| ------: | ----: | -----------: | -----------------: | --------------------------------------------- | -------------- |
| removed |    -4 |  0.1% → 0.0% |              4 → 0 | `PhaseIdealLoop::build_loop_early`            | `libjvm.dylib` |
| removed |    -3 |  0.1% → 0.0% |              3 → 0 | `IndexSet::initialize`                        | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `CProjNode::is_block_proj`                    | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `CodeBuffer::finalize_oop_references`         | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `LinearScan::build_intervals`                 | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `Matcher::find_shared`                        | `libjvm.dylib` |
|  -40.0% |    -2 |  0.2% → 0.1% |              5 → 3 | `PhaseChaitin::Split`                         | `libjvm.dylib` |
|  -66.7% |    -2 | 0.1% → <0.1% |              3 → 1 | `PhaseChaitin::post_allocate_copy_removal`    | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `PhaseIdealLoop::build_loop_late_post_work`   | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `PhaseRemoveUseless::PhaseRemoveUseless`      | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `PhiNode::Ideal`                              | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `RegionNode::is_CFG`                          | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `Scheduling::ComputeRegisterAntidependencies` | `libjvm.dylib` |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `Unique_Node_List::remove`                    | `libjvm.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `AdapterHandlerLibrary::get_adapter`          | `libjvm.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `AddINode::Opcode`                            | `libjvm.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `ConnectionGraph::add_fields_to_worklist`     | `libjvm.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `DebugInformationRecorder::describe_scope`    | `libjvm.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `GraphBuilder::try_inline`                    | `libjvm.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `GraphKit::uncommon_trap`                     | `libjvm.dylib` |

##### Ours

|  Change | Delta |            % | Wall clock samples | Function                                                                                                                                                                             | Location                                                                                             |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>()`                                                                                                                                                                           | `org.jetbrains.kotlin.KtSourceElement`                                                               |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>(FirModuleData, FirDeclarationOrigin, KtSourceElement, List, FirTypeRef, boolean, FirPropertySymbol, FirDeclarationStatus, FirResolvePhase, int, DefaultConstructorMarker)`   | `org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyBackingField`                          |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirReceiverParameterSymbol, FirTypeRef, FirBasedSymbol, List)`              | `org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl`                                |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>(MethodNode, Parameters, InliningContext, FieldRemapper, boolean, Function0, SourceMapCopier, InlineCallSiteInfo, boolean, boolean, int, int, int, DefaultConstructorMarker)` | `org.jetbrains.kotlin.codegen.inline.MethodInliner`                                                  |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `buildSubstitutorForOverridesCheck(FirCallableDeclaration, FirCallableDeclaration, FirSession)`                                                                                      | `org.jetbrains.kotlin.fir.scopes.impl.FirAbstractOverrideCheckerKt`                                  |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `checkAllRepeatedAnnotations(CheckerContext, DiagnosticReporter, FirTypeRef)`                                                                                                        | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirAnnotationChecker`                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `collectConflictingLocalFunctionsFrom(CheckerContext, FirBlock)`                                                                                                                     | `org.jetbrains.kotlin.fir.analysis.checkers.FirConflictsHelpersKt`                                   |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `convertToIrAnnotation(FirAnnotation)`                                                                                                                                               | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`                              |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `enterScope(IrSymbol)`                                                                                                                                                               | `org.jetbrains.kotlin.fir.backend.Fir2IrDeclarationStorage`                                          |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `eraseIfTypeParameter(IrType)`                                                                                                                                                       | `org.jetbrains.kotlin.ir.util.IrTypeErasureUtilsKt`                                                  |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `genValueAndPut(IrValueParameter, IrExpression, Type, ExpressionCodegen, BlockInfo)`                                                                                                 | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen`                                           |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `get(FirDeclarationStatusImpl$Modifier)`                                                                                                                                             | `org.jetbrains.kotlin.fir.declarations.impl.FirDeclarationStatusImpl`                                |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `getBoolean(CompilerConfigurationKey)`                                                                                                                                               | `org.jetbrains.kotlin.config.CompilerConfiguration`                                                  |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `getNew(LabelNode)`                                                                                                                                                                  | `org.jetbrains.kotlin.codegen.optimization.LabelNormalizationMethodTransformer$TransformerForMethod` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `hasSupertypePathToParameter$toNextTypeParameter(ConeKotlinType)`                                                                                                                    | `org.jetbrains.kotlin.fir.resolve.transformers.FirTypeResolveTransformer`                            |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `hashCode()`                                                                                                                                                                         | `org.jetbrains.kotlin.fir.types.ConeLookupTagBasedType`                                              |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `invoke(Object, Object, Object)`                                                                                                                                                     | `org.jetbrains.kotlin.fir.symbols.FirLazyDeclarationResolverKt$lazyResolveToPhase$1`                 |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `isLower()`                                                                                                                                                                          | `org.jetbrains.kotlin.resolve.calls.inference.model.ConstraintKind`                                  |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `isProperConstraint(ResultTypeResolver$Context, Constraint)`                                                                                                                         | `org.jetbrains.kotlin.resolve.calls.inference.components.ResultTypeResolver`                         |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `isSubtypeOfForSingleClassifierType(TypeCheckerState, TypeSystemContext, RigidTypeMarker, RigidTypeMarker)`                                                                          | `org.jetbrains.kotlin.types.AbstractTypeChecker`                                                     |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `<init>(ClassId)` (`org.jetbrains.kotlin.fir.symbols.impl.ConeClassLikeLookupTagImpl`)

| Change | Delta |             % | Wall clock samples | Location                                                              |
| -----: | ----: | ------------: | -----------------: | --------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.symbols.impl.ConeClassLikeLookupTagImpl:17` |

##### `IrSimpleTypeImpl(IrClassifierSymbol, SimpleTypeNullability, List, List, KotlinType)` (`org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt`)

| Change | Delta |             % | Wall clock samples | Location                                                   |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt:97` |

##### `access$2702(ProtoBuf$Annotation$Argument$Value, int)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`)

| Change | Delta |             % | Wall clock samples | Location                                                                |
| -----: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value:2332` |

##### `check(CheckerContext, DiagnosticReporter, FirDeclaration)` (`org.jetbrains.kotlin.fir.analysis.jvm.checkers.declaration.FirJvmInvalidAndDangerousCharactersChecker`)

| Change | Delta |             % | Wall clock samples | Location                                                                                                   |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.analysis.jvm.checkers.declaration.FirJvmInvalidAndDangerousCharactersChecker:25` |

##### `check(CheckerContext, DiagnosticReporter, FirResolvedQualifier)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker`)

| Change | Delta |             % | Wall clock samples | Location                                                                                 |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker:28` |

##### `compareTo(TowerGroup)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`)

| Change | Delta |             % | Wall clock samples | Location                                                      |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup:302` |

##### `findClass(JavaClassFinder$Request, GlobalSearchScope)` (`org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade$CliFinder`)

| Change | Delta |             % | Wall clock samples | Location                                                             |
| -----: | ----: | ------------: | -----------------: | -------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade$CliFinder:538` |

##### `fullyExpandedType(SessionHolder, ConeKotlinType)` (`org.jetbrains.kotlin.fir.resolve.TypeExpansionUtilsKt`)

| Change | Delta |             % | Wall clock samples | Location                                                   |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.resolve.TypeExpansionUtilsKt:98` |

##### `getBoundsNullability(TypeParameterMarker)` (`org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts`)

| Change | Delta |             % | Wall clock samples | Location                                                                    |
| -----: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts:315` |

##### `getCallableId()` (`org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`)

| Change | Delta |             % | Wall clock samples | Location                                                     |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol:30` |

##### `getFirstClassifierOrNull(FirScope, CallInfo, ConstructorFilter, FirSession, BodyResolveComponents)` (`org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`)

| Change | Delta |             % | Wall clock samples | Location                                                            |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt:89` |

##### `getLanguageSettingsComponent(FirSession)` (`org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt`)

| Change | Delta |             % | Wall clock samples | Location                                                     |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt:16` |

##### `getSession()` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CallInfo`)

| Change | Delta |             % | Wall clock samples | Location                                                       |
| -----: | ----: | ------------: | -----------------: | -------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CallInfo:47` |

##### `getTypeAdjustmentForALoadInstructions(AbstractInsnNode[], MethodNode)` (`org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer`)

| Change | Delta |             % | Wall clock samples | Location                                                                                      |
| -----: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer:91` |

##### `isExcluded(FirResolvedImport, Name)` (`org.jetbrains.kotlin.fir.scopes.impl.FirAbstractStarImportingScope`)

| Change | Delta |             % | Wall clock samples | Location                                                                |
| -----: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.scopes.impl.FirAbstractStarImportingScope:32` |

##### `markObsoleteInstruction(InsnList, Frame[])` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`)

| Change | Delta |             % | Wall clock samples | Location                                                 |
| -----: | ----: | ------------: | -----------------: | -------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.codegen.inline.MethodInliner:1285` |

##### `processConstraintsIgnoringForksData(ConstraintInjector$Context, ConstraintInjector$TypeCheckerStateForConstraintInjector)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |             % | Wall clock samples | Location                                                                         |
| -----: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector:173` |

##### `requiresEmptyStackOnEntry(MethodNode)` (`org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion`)

| Change | Delta |             % | Wall clock samples | Location                                                                 |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion:468` |

##### `resolveType(FirTypeRef, TypeResolutionConfiguration, boolean, boolean, boolean, SupertypeSupplier, boolean)` (`org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeResolverImpl`)

| Change | Delta |             % | Wall clock samples | Location                                                                  |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeResolverImpl:534` |

##### `<init>()` (`org.jetbrains.kotlin.KtSourceElement`)

|  Change | Delta |             % | Wall clock samples | Location                                   |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.KtSourceElement:640` |

##### `<init>(FirModuleData, FirDeclarationOrigin, KtSourceElement, List, FirTypeRef, boolean, FirPropertySymbol, FirDeclarationStatus, FirResolvePhase, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyBackingField`)

|  Change | Delta |             % | Wall clock samples | Location                                                                       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyBackingField:22` |

##### `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirReceiverParameterSymbol, FirTypeRef, FirBasedSymbol, List)` (`org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl`)

|  Change | Delta |             % | Wall clock samples | Location                                                                 |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl:27` |

##### `<init>(MethodNode, Parameters, InliningContext, FieldRemapper, boolean, Function0, SourceMapCopier, InlineCallSiteInfo, boolean, boolean, int, int, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`)

|  Change | Delta |             % | Wall clock samples | Location                                               |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.codegen.inline.MethodInliner:41` |

##### `buildSubstitutorForOverridesCheck(FirCallableDeclaration, FirCallableDeclaration, FirSession)` (`org.jetbrains.kotlin.fir.scopes.impl.FirAbstractOverrideCheckerKt`)

|  Change | Delta |             % | Wall clock samples | Location                                                               |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.scopes.impl.FirAbstractOverrideCheckerKt:39` |

##### `checkAllRepeatedAnnotations(CheckerContext, DiagnosticReporter, FirTypeRef)` (`org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirAnnotationChecker`)

|  Change | Delta |             % | Wall clock samples | Location                                                                          |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirAnnotationChecker:497` |

##### `collectConflictingLocalFunctionsFrom(CheckerContext, FirBlock)` (`org.jetbrains.kotlin.fir.analysis.checkers.FirConflictsHelpersKt`)

|  Change | Delta |             % | Wall clock samples | Location                                                               |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.analysis.checkers.FirConflictsHelpersKt:643` |

##### `convertToIrAnnotation(FirAnnotation)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |             % | Wall clock samples | Location                                                                    |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator:963` |

##### `enterScope(IrSymbol)` (`org.jetbrains.kotlin.fir.backend.Fir2IrDeclarationStorage`)

|  Change | Delta |             % | Wall clock samples | Location                                                         |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.backend.Fir2IrDeclarationStorage:1305` |

##### `eraseIfTypeParameter(IrType)` (`org.jetbrains.kotlin.ir.util.IrTypeErasureUtilsKt`)

|  Change | Delta |             % | Wall clock samples | Location                                               |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.ir.util.IrTypeErasureUtilsKt:51` |

##### `genValueAndPut(IrValueParameter, IrExpression, Type, ExpressionCodegen, BlockInfo)` (`org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen`)

|  Change | Delta |             % | Wall clock samples | Location                                                       |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen:172` |

##### `get(FirDeclarationStatusImpl$Modifier)` (`org.jetbrains.kotlin.fir.declarations.impl.FirDeclarationStatusImpl`)

|  Change | Delta |             % | Wall clock samples | Location                                                                 |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.declarations.impl.FirDeclarationStatusImpl:31` |

##### `getBoolean(CompilerConfigurationKey)` (`org.jetbrains.kotlin.config.CompilerConfiguration`)

|  Change | Delta |             % | Wall clock samples | Location                                               |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.config.CompilerConfiguration:48` |

##### `getNew(LabelNode)` (`org.jetbrains.kotlin.codegen.optimization.LabelNormalizationMethodTransformer$TransformerForMethod`)

|  Change | Delta |             % | Wall clock samples | Location                                                                                                 |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.codegen.optimization.LabelNormalizationMethodTransformer$TransformerForMethod:148` |

##### `hasSupertypePathToParameter$toNextTypeParameter(ConeKotlinType)` (`org.jetbrains.kotlin.fir.resolve.transformers.FirTypeResolveTransformer`)

|  Change | Delta |             % | Wall clock samples | Location                                                                      |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.resolve.transformers.FirTypeResolveTransformer:355` |

##### `hashCode()` (`org.jetbrains.kotlin.fir.types.ConeLookupTagBasedType`)

|  Change | Delta |             % | Wall clock samples | Location                                                    |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.types.ConeLookupTagBasedType:126` |

##### `invoke(Object, Object, Object)` (`org.jetbrains.kotlin.fir.symbols.FirLazyDeclarationResolverKt$lazyResolveToPhase$1`)

|  Change | Delta |             % | Wall clock samples | Location                                                                                 |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.fir.symbols.FirLazyDeclarationResolverKt$lazyResolveToPhase$1:134` |

##### `isLower()` (`org.jetbrains.kotlin.resolve.calls.inference.model.ConstraintKind`)

|  Change | Delta |             % | Wall clock samples | Location                                                                |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.resolve.calls.inference.model.ConstraintKind:112` |

##### `isProperConstraint(ResultTypeResolver$Context, Constraint)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ResultTypeResolver`)

|  Change | Delta |             % | Wall clock samples | Location                                                                         |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.resolve.calls.inference.components.ResultTypeResolver:530` |

##### `isSubtypeOfForSingleClassifierType(TypeCheckerState, TypeSystemContext, RigidTypeMarker, RigidTypeMarker)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

|  Change | Delta |             % | Wall clock samples | Location                                             |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `org.jetbrains.kotlin.types.AbstractTypeChecker:434` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`libsystem_kernel.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                  | Location                 |
| -----: | ----: | ------------: | -----------------: | ----------------------- | ------------------------ |
|  +3.3% |   +34 | 78.0% → 78.2% |      1,018 → 1,052 | `PlatformMonitor::wait` | `libjvm.dylib`           |
|  +2.1% |    +2 |   7.3% → 7.2% |            95 → 97 | `Parker::park`          | `libjvm.dylib`           |
|  +2.1% |    +2 |   7.4% → 7.3% |            96 → 98 | `PlatformEvent::park`   | `libjvm.dylib`           |
|  +2.1% |    +2 |   7.4% → 7.3% |            96 → 98 | `Profiler::timerLoop`   | `libasyncProfiler.dylib` |

##### `semaphore_wait_trap` (`libsystem_kernel.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                    | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------- | -------------- |
|  +2.4% |   +22 | 89.4% → 89.7% |          898 → 920 | `WorkerThread::run`       | `libjvm.dylib` |
| -28.6% |    -2 |   0.7% → 0.5% |              7 → 5 | `WorkerThreads::run_task` | `libjvm.dylib` |
|  +2.1% |    +2 |          9.6% |            96 → 98 | `os::signal_wait`         | `libjvm.dylib` |

##### `__psynch_mutexwait` (`libsystem_kernel.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                              | Location                  |
| ------: | ----: | -----: | -----------------: | ----------------------------------- | ------------------------- |
| +200.0% |    +8 | 100.0% |             4 → 12 | `_pthread_mutex_firstfit_lock_slow` | `libsystem_pthread.dylib` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                                             | Location       |
| ------: | ----: | -------------: | -----------------: | -------------------------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% → 83.3% |              1 → 5 | `DebugInformationRecorder::describe_scope`         | `libjvm.dylib` |
|     new |    +1 |   0.0% → 16.7% |              0 → 1 | `DebugInformationRecorder::serialize_scope_values` | `libjvm.dylib` |

##### `IndexSetIterator::advance_and_next` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                             | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------ | -------------- |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `PhaseChaitin::Simplify`                                           | `libjvm.dylib` |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `PhaseChaitin::build_ifg_physical`                                 | `libjvm.dylib` |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` | `libjvm.dylib` |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `PhaseIFG::SquareUp`                                               | `libjvm.dylib` |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `PhaseIFG::re_insert`                                              | `libjvm.dylib` |

##### `PhaseChaitin::elide_copy` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                                     | Location       |
| ------: | ----: | -----: | -----------------: | ------------------------------------------ | -------------- |
| +150.0% |    +3 | 100.0% |              2 → 5 | `PhaseChaitin::post_allocate_copy_removal` | `libjvm.dylib` |

##### `inflate_fast` (`libzip.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                          | Location       |
| -----: | ----: | -----: | -----------------: | ----------------------------------------------- | -------------- |
| +42.9% |    +3 | 100.0% |             7 → 10 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `libzip.dylib` |

##### `ClassVerifier::verify_method` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                        | Location       |
| -----: | ----: | ------------: | -----------------: | ----------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `ClassVerifier::verify_class` | `libjvm.dylib` |

##### `CodeCache::make_marked_nmethods_deoptimized` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                  | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `Deoptimization::deoptimize_all_marked` | `libjvm.dylib` |

##### `Dict::doubhash` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller         | Location       |
| -----: | ----: | ------------: | -----------------: | -------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `Dict::Insert` | `libjvm.dylib` |

##### `IntervalWalker::walk_to` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                        | Location       |
| ------: | ----: | -------------: | -----------------: | ----------------------------- | -------------- |
| +100.0% |    +1 | 100.0% → 66.7% |              1 → 2 | `IntervalWalker::walk_to`     | `libjvm.dylib` |
|     new |    +1 |   0.0% → 33.3% |              0 → 1 | `LinearScan::compute_oop_map` | `libjvm.dylib` |

##### `LinearScanWalker::alloc_free_reg` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                               | Location       |
| ------: | ----: | -----: | -----------------: | ------------------------------------ | -------------- |
| +200.0% |    +2 | 100.0% |              1 → 3 | `LinearScanWalker::activate_current` | `libjvm.dylib` |

##### `PhaseAggressiveCoalesce::insert_copies` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                            | Location       |
| ------: | ----: | -----: | -----------------: | --------------------------------- | -------------- |
| +200.0% |    +2 | 100.0% |              1 → 3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseCFG::partial_latency_of_defs` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                         | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------ | -------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `PhaseCFG::global_code_motion` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                               | Location       |
| ------: | ----: | -----: | -----------------: | ------------------------------------ | -------------- |
| +200.0% |    +2 | 100.0% |              1 → 3 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

| Change | Delta |            % | Wall clock samples | Caller                                 | Location       |
| -----: | ----: | -----------: | -----------------: | -------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `Compile::Optimize`                    | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `PhaseMacroExpand::expand_macro_nodes` | `libjvm.dylib` |

##### `PhaseLive::compute` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                            | Location       |
| ------: | ----: | -----: | -----------------: | --------------------------------- | -------------- |
| +200.0% |    +2 | 100.0% |              1 → 3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `RegMask::is_UP` (`libjvm.dylib`)

| Change | Delta |            % | Wall clock samples | Caller                             | Location       |
| -----: | ----: | -----------: | -----------------: | ---------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `PhaseChaitin::build_ifg_physical` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `PhaseChaitin::raise_pressure`     | `libjvm.dylib` |

##### `SymbolTable::lookup_only` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                         | Location       |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |

##### `ValueStack::values_do` (`libjvm.dylib`)

| Change | Delta |            % | Wall clock samples | Caller                           | Location       |
| -----: | ----: | -----------: | -----------------: | -------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `SubstitutionResolver::block_do` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `UseCountComputer::block_do`     | `libjvm.dylib` |

##### `__psynch_cvbroad` (`libsystem_kernel.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                               | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------ | -------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `CompileBroker::create_compile_task` | `libjvm.dylib` |

##### `__ulock_wait` (`libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                    | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------- | -------------- |
|  +2.1% |    +2 | 100.0% |            96 → 98 | `CallJavaMainInNewThread` | `libjli.dylib` |

##### `mach_msg2_trap` (`libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Caller               | Location                 |
| -----: | ----: | -----: | -----------------: | -------------------- | ------------------------ |
|  +2.1% |    +2 | 100.0% |            96 → 98 | `mach_msg_overwrite` | `libsystem_kernel.dylib` |

##### `C2EntryBarrierStub::emit` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                     | Location       |
| -----: | ----: | ------------: | -----------------: | -------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `PhaseOutput::fill_buffer` | `libjvm.dylib` |

##### `ClassFileParser::parse_constant_pool_entries` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                 | Location       |
| -----: | ----: | ------------: | -----------------: | -------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ClassFileParser::parse_constant_pool` | `libjvm.dylib` |

##### `ClassFileParser::skip_over_field_signature` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                                       | Location       |
| ------: | ----: | -----: | -----------------: | -------------------------------------------- | -------------- |
| +100.0% |    +1 | 100.0% |              1 → 2 | `ClassFileParser::parse_localvariable_table` | `libjvm.dylib` |

##### `ClassFileParser::verify_legal_class_name` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                 | Location       |
| -----: | ----: | ------------: | -----------------: | -------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ClassFileParser::parse_constant_pool` | `libjvm.dylib` |

##### `ClassVerifier::generate_code_data` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                         | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------ | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ClassVerifier::verify_method` | `libjvm.dylib` |

##### `ClassVerifier::verify_invoke_instructions` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                         | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------ | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ClassVerifier::verify_method` | `libjvm.dylib` |

##### `ConstMethod::localvariable_table_start` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                      | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ClassFileParser::copy_localvariable_table` | `libjvm.dylib` |

##### `DataLayout::cell_count` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                  | Location       |
| -----: | ----: | ------------: | -----------------: | ----------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `MethodData::bci_to_dp` | `libjvm.dylib` |

##### `Assembler::operand_valid_for_add_sub_immediate` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `State::_sub_Op_ConL` | `libjvm.dylib` |

##### `Assembler::operand_valid_for_logical_immediate` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                            | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `MacroAssembler::mov_immediate64` | `libjvm.dylib` |

##### `BlockListBuilder::set_leaders` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                               | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------ | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `BlockListBuilder::BlockListBuilder` | `libjvm.dylib` |

##### `CmpPNode::Opcode` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                            | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ConnectionGraph::compute_escape` | `libjvm.dylib` |

##### `Compile::disconnect_useless_nodes` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `PhaseCCP::transform` | `libjvm.dylib` |

##### `ConINode::Opcode` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `Compile::final_graph_reshaping_walk` | `libjvm.dylib` |

##### `ConnectionGraph::add_base` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                   | Location       |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ConnectionGraph::add_java_object_edges` | `libjvm.dylib` |

##### `ConnectionGraph::add_edge` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                   | Location       |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ConnectionGraph::add_java_object_edges` | `libjvm.dylib` |

##### `ConnectionGraph::add_node_to_connection_graph` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                         | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------ | -------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `ConnectionGraph::do_analysis` | `libjvm.dylib` |

##### `<init>(ClassId)` (`org.jetbrains.kotlin.fir.symbols.impl.ConeClassLikeLookupTagImpl`)

| Change | Delta |             % | Wall clock samples | Caller                 | Location                                                 |
| -----: | ----: | ------------: | -----------------: | ---------------------- | -------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `toLookupTag(ClassId)` | `org.jetbrains.kotlin.fir.types.TypeConstructionUtilsKt` |

##### `<init>(ControlFlowGraph, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.fir.resolve.dfa.cfg.CFGNode`)

| Change | Delta |             % | Wall clock samples | Caller                                           | Location                                                        |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------ | --------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `<init>(ControlFlowGraph, FirFunctionCall, int)` | `org.jetbrains.kotlin.fir.resolve.dfa.cfg.FunctionCallExitNode` |

##### `IrSimpleTypeImpl(IrClassifierSymbol, SimpleTypeNullability, List, List, KotlinType)` (`org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                                     | Location                                                |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `IrSimpleTypeImpl$default(IrClassifierSymbol, SimpleTypeNullability, List, List, KotlinType, int, Object)` | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt` |

##### `access$2702(ProtoBuf$Annotation$Argument$Value, int)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`)

| Change | Delta |             % | Wall clock samples | Caller           | Location                                                                   |
| -----: | ----: | ------------: | -----------------: | ---------------- | -------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `buildPartial()` | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value$Builder` |

##### `check(CheckerContext, DiagnosticReporter, FirDeclaration)` (`org.jetbrains.kotlin.fir.analysis.jvm.checkers.declaration.FirJvmInvalidAndDangerousCharactersChecker`)

| Change | Delta |             % | Wall clock samples | Caller                                                 | Location                                                                                        |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `visitTypeParameter(FirTypeParameter, CheckerContext)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.DeclarationCheckersDiagnosticComponent` |

##### `check(CheckerContext, DiagnosticReporter, FirResolvedQualifier)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker`)

| Change | Delta |             % | Wall clock samples | Caller                                                    | Location                                                                              |
| -----: | ----: | ------------: | -----------------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `check(CheckerContext, DiagnosticReporter, FirStatement)` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker` |

##### `compareTo(TowerGroup)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`)

| Change | Delta |             % | Wall clock samples | Caller                                                 | Location                                                                                 |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `compareTo(TowerResolveManager$SuspendedResolverTask)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager$SuspendedResolverTask` |

##### `findClass(JavaClassFinder$Request, GlobalSearchScope)` (`org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade$CliFinder`)

| Change | Delta |             % | Wall clock samples | Caller                                                  | Location                                               |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `findClass(JavaClassFinder$Request, GlobalSearchScope)` | `org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade` |

##### `fullyExpandedType(SessionHolder, ConeKotlinType)` (`org.jetbrains.kotlin.fir.resolve.TypeExpansionUtilsKt`)

| Change | Delta |             % | Wall clock samples | Caller                                                          | Location                                                                                          |
| -----: | ----: | ------------: | -----------------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `check(CheckerContext, DiagnosticReporter, FirResolvedTypeRef)` | `org.jetbrains.kotlin.fir.analysis.checkers.type.FirMissingDependencyClassInTypeAliasTypeChecker` |

##### `getBoundsNullability(TypeParameterMarker)` (`org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                                     | Location                                                                |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `extractQualifiersFromAnnotations(AbstractSignatureParts$TypeAndDefaultQualifiers, JavaDefaultQualifiers)` | `org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts` |

##### `getCallableId()` (`org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`)

| Change | Delta |             % | Wall clock samples | Caller                                                       | Location                                                                                |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `check(CheckerContext, DiagnosticReporter, FirFunctionCall)` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirTrimMarginBlankPrefixChecker` |

##### `getFirstClassifierOrNull(FirScope, CallInfo, ConstructorFilter, FirSession, BodyResolveComponents)` (`org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                               | Location                                                         |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `processConstructorsByName(FirScope, CallInfo, BodyResolveComponents, ConstructorFilter, Function1)` | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt` |

##### `getLanguageSettingsComponent(FirSession)` (`org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt`)

| Change | Delta |             % | Wall clock samples | Caller                                   | Location                                                  |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `getLanguageVersionSettings(FirSession)` | `org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt` |

##### `getSession()` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CallInfo`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                    | Location                                                   |
| -----: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `isVisible(FirVisibilityChecker, FirMemberDeclaration, CallInfo, FirExpression, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.VisibilityUtilsKt` |

##### `getTypeAdjustmentForALoadInstructions(AbstractInsnNode[], MethodNode)` (`org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer`)

| Change | Delta |             % | Wall clock samples | Caller                          | Location                                                                                   |
| -----: | ----: | ------------: | -----------------: | ------------------------------- | ------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `transform(String, MethodNode)` | `org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer` |

##### `isExcluded(FirResolvedImport, Name)` (`org.jetbrains.kotlin.fir.scopes.impl.FirAbstractStarImportingScope`)

| Change | Delta |             % | Wall clock samples | Caller                                     | Location                                                                       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------ | ------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `processPropertiesByName(Name, Function1)` | `org.jetbrains.kotlin.fir.scopes.impl.FirSingleLevelDefaultStarImportingScope` |

##### `markObsoleteInstruction(InsnList, Frame[])` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`)

| Change | Delta |             % | Wall clock samples | Caller                                                        | Location                                            |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `markPlacesForInlineAndRemoveInlinable(MethodNode, Map, int)` | `org.jetbrains.kotlin.codegen.inline.MethodInliner` |

##### `processConstraintsIgnoringForksData(ConstraintInjector$Context, ConstraintInjector$TypeCheckerStateForConstraintInjector)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                                     | Location                                                                     |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `processConstraints(ConstraintInjector$Context, ConstraintInjector$TypeCheckerStateForConstraintInjector)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `requiresEmptyStackOnEntry(MethodNode)` (`org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion`)

| Change | Delta |             % | Wall clock samples | Caller                                                                    | Location                                                             |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------- | -------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `access$requiresEmptyStackOnEntry(IrInlineCodegen$Companion, MethodNode)` | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion` |

##### `resolveType(FirTypeRef, TypeResolutionConfiguration, boolean, boolean, boolean, SupertypeSupplier, boolean)` (`org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeResolverImpl`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                              | Location                                                                           |
| -----: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `resolveType(FirSpecificTypeResolverTransformer, FirTypeRef, TypeResolutionConfiguration, boolean)` | `org.jetbrains.kotlin.fir.resolve.transformers.FirSpecificTypeResolverTransformer` |

##### `PhaseIdealLoop::build_loop_early` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                               | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------ | -------------- |
| removed |    -4 | 100.0% → 0.0% |              4 → 0 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `tlv_get_addr` (`libdyld.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                           | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------ | -------------- |
| removed |    -1 |  20.0% → 0.0% |              1 → 0 | `Parse::catch_inline_exceptions`                 | `libjvm.dylib` |
|     new |    +1 | 0.0% → 100.0% |              0 → 1 | `Parse::do_one_bytecode`                         | `libjvm.dylib` |
| removed |    -1 |  20.0% → 0.0% |              1 → 0 | `PhaseAggressiveCoalesce::insert_copies`         | `libjvm.dylib` |
| removed |    -1 |  20.0% → 0.0% |              1 → 0 | `PhaseChaitin::Register_Allocate`                | `libjvm.dylib` |
| removed |    -1 |  20.0% → 0.0% |              1 → 0 | `PhaseChaitin::stretch_base_pointer_live_ranges` | `libjvm.dylib` |

##### `IndexSet::initialize` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller               | Location       |
| ------: | ----: | -----------: | -----------------: | -------------------- | -------------- |
| removed |    -2 | 66.7% → 0.0% |              2 → 0 | `PhaseLive::compute` | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `PhaseIFG::init`     | `libjvm.dylib` |

##### `CProjNode::is_block_proj` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                         | Location       |
| ------: | ----: | -----------: | -----------------: | ------------------------------ | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `PhaseCFG::global_code_motion` | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `PhaseChaitin::Split`          | `libjvm.dylib` |

##### `CodeBuffer::finalize_oop_references` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                 | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `nmethod::new_nmethod` | `libjvm.dylib` |

##### `G1CardSet::add_to_howl` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                | Location       |
| ------: | ----: | ------------: | -----------------: | --------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `G1CardSet::add_card` | `libjvm.dylib` |

##### `LinearScan::build_intervals` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                       | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `Matcher::find_shared` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `Matcher::match` | `libjvm.dylib` |

##### `PhaseChaitin::Split` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                            | Location       |
| -----: | ----: | -----: | -----------------: | --------------------------------- | -------------- |
| -40.0% |    -2 | 100.0% |              5 → 3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseChaitin::post_allocate_copy_removal` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                            | Location       |
| -----: | ----: | -----: | -----------------: | --------------------------------- | -------------- |
| -66.7% |    -2 | 100.0% |              3 → 1 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                            | Location       |
| ------: | ----: | ------------: | -----------------: | --------------------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `PhaseIdealLoop::build_loop_late` | `libjvm.dylib` |

##### `PhaseRemoveUseless::PhaseRemoveUseless` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                 | Location       |
| ------: | ----: | ------------: | -----------------: | -------------------------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `PhaseRenumberLive::PhaseRenumberLive` | `libjvm.dylib` |

##### `PhiNode::Ideal` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                           | Location       |
| ------: | ----: | -----------: | -----------------: | -------------------------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `PhaseGVN::transform_no_reclaim` | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `PhaseIterGVN::transform_old`    | `libjvm.dylib` |

##### `RegionNode::is_CFG` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                            | Location       |
| ------: | ----: | ------------: | -----------------: | --------------------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `PhaseIdealLoop::build_loop_tree` | `libjvm.dylib` |

##### `Scheduling::ComputeRegisterAntidependencies` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                     | Location       |
| ------: | ----: | ------------: | -----------------: | -------------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `Scheduling::DoScheduling` | `libjvm.dylib` |

##### `SymbolTable::do_lookup` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                         | Location       |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------- | -------------- |
| -50.0% |    -3 | 85.7% → 60.0% |              6 → 3 | `SymbolTable::lookup_only`                     | `libjvm.dylib` |
|    new |    +1 |  0.0% → 20.0% |              0 → 1 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |

##### `Unique_Node_List::remove` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                    | Location       |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `PhaseIterGVN::remove_globally_dead_node` | `libjvm.dylib` |

##### `_platform_memcmp` (`libsystem_platform.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                     | Location       |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------ | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `DebugInformationRecorder::describe_scope` | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `ciInstanceKlass::is_in_package`           | `libjvm.dylib` |

##### `forward_copy_longs` (`<unknown>`)

|  Change | Delta |            % | Wall clock samples | Caller                             | Location    |
| ------: | ----: | -----------: | -----------------: | ---------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `arrayof_jlong_disjoint_arraycopy` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `jbyte_disjoint_arraycopy`         | `<unknown>` |

##### `os::malloc` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                                                                                                                                                                                   | Location       |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `AllocateHeap`                                                                                                                                                                                                                                           | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `bool ConcurrentHashTable<SymbolTableConfig, (MEMFLAGS)11>::internal_insert_get<SymbolTableLookup, bool ConcurrentHashTable<SymbolTableConfig, (MEMFLAGS)11>::insert<SymbolTableLookup>(Thread*, SymbolTableLookup&, Symbol const&, bool*, bool*)::NOP>` | `libjvm.dylib` |

##### `pthread_jit_write_protect_np` (`libsystem_pthread.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                      | Location           |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------- | ------------------ |
| removed |    -1 |  33.3% → 0.0% |              1 → 0 | `InterpreterRuntime::anewarray`             | `libjvm.dylib`     |
| removed |    -1 |  33.3% → 0.0% |              1 → 0 | `SharedRuntime::resolve_opt_virtual_call_C` | `libjvm.dylib`     |
|     new |    +1 | 0.0% → 100.0% |              0 → 1 | `arraycopy(Object, int, Object, int, int)`  | `java.lang.System` |
| removed |    -1 |  33.3% → 0.0% |              1 → 0 | `jni_GetPrimitiveArrayCritical`             | `libjvm.dylib`     |

##### `BranchData::cell_count` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ciMethodData::load_data` | `libjvm.dylib` |

##### `Bytecode_member_ref::signature` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                               | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------ | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `InterpreterRuntime::resolve_invoke` | `libjvm.dylib` |

##### `ClassFileParser::parse_constant_pool` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                          | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ClassFileParser::parse_stream` | `libjvm.dylib` |

##### `ComputeLinearScanOrder::compute_order` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                           | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------ | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ComputeLinearScanOrder::ComputeLinearScanOrder` | `libjvm.dylib` |

##### `Dependencies::DepStream::check_call_site_dependency` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                      | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ciEnv::validate_compile_task_dependencies` | `libjvm.dylib` |

##### `GlobalValueNumbering::GlobalValueNumbering` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                   | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------ | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `Compilation::build_hir` | `libjvm.dylib` |

##### `GrowableArrayWithAllocator<Instruction*, GrowableArray<Instruction*>>::expand_to` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                       | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `LIRGenerator::rlock_result` | `libjvm.dylib` |

##### `GrowableArrayWithAllocator<Symbol*, GrowableArray<Symbol*>>::expand_to` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                   | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ClassVerifier::create_temporary_symbol` | `libjvm.dylib` |

##### `IdealLoopTree::is_member` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                      | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `PhaseIdealLoop::remix_address_expressions` | `libjvm.dylib` |

##### `IntConstant::is_constant` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                          | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `GraphBuilder::append_with_bci` | `libjvm.dylib` |

##### `InterpreterRuntime::build_method_counters` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                        | Location                                                     |
| ------: | ----: | ------------: | -----------------: | ----------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `visitBlock(IrBlock, Object)` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen` |

##### `JavaCalls::call_helper` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `JavaCalls::call_virtual` | `libjvm.dylib` |

##### `Klass::is_klass` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                 | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `nmethod::new_nmethod` | `libjvm.dylib` |

##### `Method::highest_comp_level` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                               | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------ | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `CompilationPolicy::compare_methods` | `libjvm.dylib` |

##### `AdapterHandlerLibrary::get_adapter` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                | Location       |
| ------: | ----: | ------------: | -----------------: | --------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `Method::link_method` | `libjvm.dylib` |

##### `AddINode::Opcode` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `Matcher::match` | `libjvm.dylib` |

##### `ConnectionGraph::add_fields_to_worklist` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                        | Location       |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `ConnectionGraph::add_field_uses_to_worklist` | `libjvm.dylib` |

##### `DebugInformationRecorder::describe_scope` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `IRScopeDebugInfo::record_debug_info` | `libjvm.dylib` |

##### `GraphBuilder::try_inline` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                 | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `GraphBuilder::invoke` | `libjvm.dylib` |

##### `GraphKit::uncommon_trap` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                       | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `Parse::adjust_map_after_if` | `libjvm.dylib` |

##### `<init>()` (`org.jetbrains.kotlin.KtSourceElement`)

|  Change | Delta |             % | Wall clock samples | Caller                             | Location                               |
| ------: | ----: | ------------: | -----------------: | ---------------------------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `<init>(DefaultConstructorMarker)` | `org.jetbrains.kotlin.KtSourceElement` |

##### `<init>(FirModuleData, FirDeclarationOrigin, KtSourceElement, List, FirTypeRef, boolean, FirPropertySymbol, FirDeclarationStatus, FirResolvePhase, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyBackingField`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                            | Location                                                                         |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `convertBackingField(LighterASTNode, FirPropertySymbol, ModifierList, FirTypeRef, boolean, List, LighterASTNode)` | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder` |

##### `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirReceiverParameterSymbol, FirTypeRef, FirBasedSymbol, List)` (`org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                                                                                            | Location                                                              |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirReceiverParameterSymbol, FirTypeRef, FirBasedSymbol, List, DefaultConstructorMarker)` | `org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl` |

##### `<init>(MethodNode, Parameters, InliningContext, FieldRemapper, boolean, Function0, SourceMapCopier, InlineCallSiteInfo, boolean, boolean, int, int, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`)

|  Change | Delta |             % | Wall clock samples | Caller                                                  | Location                                                                     |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------- | ---------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `visitMethodInsn(int, String, String, String, boolean)` | `org.jetbrains.kotlin.codegen.inline.MethodInliner$doInline$lambdaInliner$1` |

##### `buildSubstitutorForOverridesCheck(FirCallableDeclaration, FirCallableDeclaration, FirSession)` (`org.jetbrains.kotlin.fir.scopes.impl.FirAbstractOverrideCheckerKt`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                | Location                                                          |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `buildTypeParametersSubstitutorIfCompatible(FirCallableDeclaration, FirCallableDeclaration, boolean)` | `org.jetbrains.kotlin.fir.scopes.impl.FirStandardOverrideChecker` |

##### `checkAllRepeatedAnnotations(CheckerContext, DiagnosticReporter, FirTypeRef)` (`org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirAnnotationChecker`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                 | Location                                                                      |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `checkAnnotationContainer(CheckerContext, DiagnosticReporter, FirAnnotationContainer)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirAnnotationChecker` |

##### `collectConflictingLocalFunctionsFrom(CheckerContext, FirBlock)` (`org.jetbrains.kotlin.fir.analysis.checkers.FirConflictsHelpersKt`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                            | Location                                                                              |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `checkForLocalConflictingFunctions(CheckerContext, DiagnosticReporter, FirBlock)` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirConflictsExpressionChecker` |

##### `convertToIrAnnotation(FirAnnotation)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                     | Location                                               |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `toIrType(ConeKotlinType, ConversionTypeOrigin, List, boolean, boolean, boolean, boolean)` | `org.jetbrains.kotlin.fir.backend.Fir2IrTypeConverter` |

##### `enterScope(IrSymbol)` (`org.jetbrains.kotlin.fir.backend.Fir2IrDeclarationStorage`)

|  Change | Delta |             % | Wall clock samples | Caller              | Location    |
| ------: | ----: | ------------: | -----------------: | ------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `break_stack_range` | `<unknown>` |

##### `eraseIfTypeParameter(IrType)` (`org.jetbrains.kotlin.ir.util.IrTypeErasureUtilsKt`)

|  Change | Delta |             % | Wall clock samples | Caller                                 | Location                                                 |
| ------: | ----: | ------------: | -----------------: | -------------------------------------- | -------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `materializeAt(Type, IrType, boolean)` | `org.jetbrains.kotlin.backend.jvm.codegen.PromisedValue` |

##### `genValueAndPut(IrValueParameter, IrExpression, Type, ExpressionCodegen, BlockInfo)` (`org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                           | Location                                                     |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `visitCall$handleParameter(IrCallGenerator, ExpressionCodegen, BlockInfo, IrValueParameter, IrExpression, Type)` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen` |

##### `get(FirDeclarationStatusImpl$Modifier)` (`org.jetbrains.kotlin.fir.declarations.impl.FirDeclarationStatusImpl`)

|  Change | Delta |             % | Wall clock samples | Caller       | Location                                                              |
| ------: | ----: | ------------: | -----------------: | ------------ | --------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `isInline()` | `org.jetbrains.kotlin.fir.declarations.impl.FirDeclarationStatusImpl` |

##### `getBoolean(CompilerConfigurationKey)` (`org.jetbrains.kotlin.config.CompilerConfiguration`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                            | Location                                                     |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `<init>(IrFunction, JvmMethodSignature, IrFrameMap, InstructionAdapter, ClassCodegen, SourceMapper, ReifiedTypeParametersUsages)` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen` |

##### `getNew(LabelNode)` (`org.jetbrains.kotlin.codegen.optimization.LabelNormalizationMethodTransformer$TransformerForMethod`)

|  Change | Delta |             % | Wall clock samples | Caller               | Location                                                                                             |
| ------: | ----: | ------------: | -----------------: | -------------------- | ---------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `rewriteLocalVars()` | `org.jetbrains.kotlin.codegen.optimization.LabelNormalizationMethodTransformer$TransformerForMethod` |

##### `hasSupertypePathToParameter$toNextTypeParameter(ConeKotlinType)` (`org.jetbrains.kotlin.fir.resolve.transformers.FirTypeResolveTransformer`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                 | Location                                                                  |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `hasSupertypePathToParameter(FirTypeParameter, FirTypeParameter, Set)` | `org.jetbrains.kotlin.fir.resolve.transformers.FirTypeResolveTransformer` |

##### `hashCode()` (`org.jetbrains.kotlin.fir.types.ConeLookupTagBasedType`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                                                                  | Location                                                        |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `<init>(ConstraintKind, KotlinTypeMarker, IncorporationConstraintPosition, int, Set, boolean, boolean, OnlyInputTypeConstraintPosition, int, DefaultConstructorMarker)` | `org.jetbrains.kotlin.resolve.calls.inference.model.Constraint` |

##### `invoke(Object, Object, Object)` (`org.jetbrains.kotlin.fir.symbols.FirLazyDeclarationResolverKt$lazyResolveToPhase$1`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                             | Location                                                        |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `invokeLazyResolveToPhase(FirElementWithResolveState, FirResolvePhase, Function3)` | `org.jetbrains.kotlin.fir.symbols.FirLazyDeclarationResolverKt` |

##### `isLower()` (`org.jetbrains.kotlin.resolve.calls.inference.model.ConstraintKind`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                   | Location                                                             |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `hasRequiredKind(Constraint, CalculatorForNestedCall$FixationDirection)` | `org.jetbrains.kotlin.fir.resolve.inference.CalculatorForNestedCall` |

##### `isProperConstraint(ResultTypeResolver$Context, Constraint)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ResultTypeResolver`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                              | Location                                                                     |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `findResultIfThereIsEqualsConstraint(ResultTypeResolver$Context, VariableWithConstraints, boolean)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ResultTypeResolver` |

##### `isSubtypeOfForSingleClassifierType(TypeCheckerState, TypeSystemContext, RigidTypeMarker, RigidTypeMarker)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                  | Location                                         |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

### Total wall clock samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % | Wall clock samples | Function                                                      | Location                      |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------- | ----------------------------- |
|   +2.0% |   +47 | 82.5% → 82.9% |      2,302 → 2,349 | `_pthread_start`                                              | `libsystem_pthread.dylib`     |
|   +2.0% |   +47 | 82.5% → 82.9% |      2,302 → 2,349 | `thread_start`                                                | `libsystem_pthread.dylib`     |
|   +2.0% |   +45 | 79.0% → 79.4% |      2,205 → 2,250 | `Thread::call_run`                                            | `libjvm.dylib`                |
|   +2.0% |   +45 | 79.0% → 79.4% |      2,205 → 2,250 | `thread_native_entry`                                         | `libjvm.dylib`                |
|   +3.1% |   +40 | 46.8% → 47.4% |      1,305 → 1,345 | `__psynch_cvwait`                                             | `libsystem_kernel.dylib`      |
|   +3.7% |   +38 | 36.5% → 37.2% |      1,018 → 1,056 | `PlatformMonitor::wait`                                       | `libjvm.dylib`                |
|   +3.2% |   +24 | 27.0% → 27.4% |          753 → 777 | `Monitor::wait_without_safepoint_check`                       | `libjvm.dylib`                |
|   +2.2% |   +22 | 36.0% → 36.2% |      1,004 → 1,026 | `semaphore_wait_trap`                                         | `libsystem_kernel.dylib`      |
|   +2.1% |   +19 | 32.6% → 32.8% |          911 → 930 | `WorkerThread::run`                                           | `libjvm.dylib`                |
|   +5.3% |   +14 |   9.5% → 9.8% |          265 → 279 | `Monitor::wait`                                               | `libjvm.dylib`                |
|   +4.3% |   +12 | 10.1% → 10.4% |          282 → 294 | `ConcurrentGCThread::run`                                     | `libjvm.dylib`                |
|   +6.6% |   +11 |   6.0% → 6.3% |          167 → 178 | `CompileQueue::get`                                           | `libjvm.dylib`                |
|   +1.2% |   +10 | 29.4% → 29.3% |          820 → 830 | `JavaThread::thread_main_inner`                               | `libjvm.dylib`                |
|   +8.9% |    +8 |   3.2% → 3.5% |            90 → 98 | `G1ConcurrentRefineThread::run_service`                       | `libjvm.dylib`                |
| +200.0% |    +8 |   0.1% → 0.4% |             4 → 12 | `__psynch_mutexwait`                                          | `libsystem_kernel.dylib`      |
| +200.0% |    +8 |   0.1% → 0.4% |             4 → 12 | `_pthread_mutex_firstfit_lock_slow`                           | `libsystem_pthread.dylib`     |
|   +7.8% |    +7 |   3.2% → 3.4% |            90 → 97 | `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` | `libjvm.dylib`                |
|     new |    +6 |   0.0% → 0.2% |              0 → 6 | `getValue()`                                                  | `kotlin.SynchronizedLazyImpl` |
|  +12.2% |    +5 |   1.5% → 1.6% |            41 → 46 | `Compilation::compile_java_method`                            | `libjvm.dylib`                |
| +166.7% |    +5 |   0.1% → 0.3% |              3 → 8 | `PhaseIdealLoop::build_loop_late`                             | `libjvm.dylib`                |

##### Native

|  Change | Delta |             % | Wall clock samples | Function                                                                                                                                                 | Location                  |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
|   +2.0% |   +47 | 82.5% → 82.9% |      2,302 → 2,349 | `_pthread_start`                                                                                                                                         | `libsystem_pthread.dylib` |
|   +2.0% |   +47 | 82.5% → 82.9% |      2,302 → 2,349 | `thread_start`                                                                                                                                           | `libsystem_pthread.dylib` |
|   +2.0% |   +45 | 79.0% → 79.4% |      2,205 → 2,250 | `Thread::call_run`                                                                                                                                       | `libjvm.dylib`            |
|   +2.0% |   +45 | 79.0% → 79.4% |      2,205 → 2,250 | `thread_native_entry`                                                                                                                                    | `libjvm.dylib`            |
|   +3.1% |   +40 | 46.8% → 47.4% |      1,305 → 1,345 | `__psynch_cvwait`                                                                                                                                        | `libsystem_kernel.dylib`  |
|   +3.7% |   +38 | 36.5% → 37.2% |      1,018 → 1,056 | `PlatformMonitor::wait`                                                                                                                                  | `libjvm.dylib`            |
|   +3.2% |   +24 | 27.0% → 27.4% |          753 → 777 | `Monitor::wait_without_safepoint_check`                                                                                                                  | `libjvm.dylib`            |
|   +2.2% |   +22 | 36.0% → 36.2% |      1,004 → 1,026 | `semaphore_wait_trap`                                                                                                                                    | `libsystem_kernel.dylib`  |
|   +2.1% |   +19 | 32.6% → 32.8% |          911 → 930 | `WorkerThread::run`                                                                                                                                      | `libjvm.dylib`            |
|   +5.3% |   +14 |   9.5% → 9.8% |          265 → 279 | `Monitor::wait`                                                                                                                                          | `libjvm.dylib`            |
|   +4.3% |   +12 | 10.1% → 10.4% |          282 → 294 | `ConcurrentGCThread::run`                                                                                                                                | `libjvm.dylib`            |
|   +1.2% |   +10 | 29.4% → 29.3% |          820 → 830 | `JavaThread::thread_main_inner`                                                                                                                          | `libjvm.dylib`            |
| +200.0% |    +8 |   0.1% → 0.4% |             4 → 12 | `__psynch_mutexwait`                                                                                                                                     | `libsystem_kernel.dylib`  |
| +200.0% |    +8 |   0.1% → 0.4% |             4 → 12 | `_pthread_mutex_firstfit_lock_slow`                                                                                                                      | `libsystem_pthread.dylib` |
|     new |    +4 |   0.0% → 0.1% |              0 → 4 | `Chunk::chop`                                                                                                                                            | `libjvm.dylib`            |
| +200.0% |    +4 |   0.1% → 0.2% |              2 → 6 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`            |
|   +2.1% |    +4 |          6.9% |          192 → 196 | `JLI_Launch`                                                                                                                                             | `libjli.dylib`            |
| +400.0% |    +4 |  <0.1% → 0.2% |              1 → 5 | `SharedRuntime::resolve_helper`                                                                                                                          | `libjvm.dylib`            |
| +400.0% |    +4 |  <0.1% → 0.2% |              1 → 5 | `SharedRuntime::resolve_sub_helper`                                                                                                                      | `libjvm.dylib`            |
|     new |    +4 |   0.0% → 0.1% |              0 → 4 | `_pthread_cond_wait`                                                                                                                                     | `libsystem_pthread.dylib` |

##### Compiler

|  Change | Delta |            % | Wall clock samples | Function                             | Location       |
| ------: | ----: | -----------: | -----------------: | ------------------------------------ | -------------- |
|   +6.6% |   +11 |  6.0% → 6.3% |          167 → 178 | `CompileQueue::get`                  | `libjvm.dylib` |
|  +12.2% |    +5 |  1.5% → 1.6% |            41 → 46 | `Compilation::compile_java_method`   | `libjvm.dylib` |
| +166.7% |    +5 |  0.1% → 0.3% |              3 → 8 | `PhaseIdealLoop::build_loop_late`    | `libjvm.dylib` |
|  +71.4% |    +5 |  0.3% → 0.4% |             7 → 12 | `PhaseIterGVN::optimize`             | `libjvm.dylib` |
|  +23.5% |    +4 |  0.6% → 0.7% |            17 → 21 | `Compilation::emit_lir`              | `libjvm.dylib` |
|  +11.4% |    +4 |  1.3% → 1.4% |            35 → 39 | `Compile::Optimize`                  | `libjvm.dylib` |
| +400.0% |    +4 | <0.1% → 0.2% |              1 → 5 | `IndexSetIterator::advance_and_next` | `libjvm.dylib` |
|  +66.7% |    +4 |  0.2% → 0.4% |             6 → 10 | `IntervalWalker::walk_to`            | `libjvm.dylib` |
|     new |    +3 |  0.0% → 0.1% |              0 → 3 | `BlockList::iterate_backward`        | `libjvm.dylib` |
|  +37.5% |    +3 |  0.3% → 0.4% |             8 → 11 | `Compilation::emit_code_body`        | `libjvm.dylib` |
| +300.0% |    +3 | <0.1% → 0.1% |              1 → 4 | `ConnectionGraph::do_analysis`       | `libjvm.dylib` |
|     new |    +3 |  0.0% → 0.1% |              0 → 3 | `LIRGenerator::do_ProfileInvoke`     | `libjvm.dylib` |
|  +50.0% |    +3 |  0.2% → 0.3% |              6 → 9 | `LinearScan::allocate_registers`     | `libjvm.dylib` |
|     new |    +3 |  0.0% → 0.1% |              0 → 3 | `PhaseChaitin::Simplify`             | `libjvm.dylib` |
| +150.0% |    +3 |  0.1% → 0.2% |              2 → 5 | `PhaseChaitin::elide_copy`           | `libjvm.dylib` |
| +300.0% |    +3 | <0.1% → 0.1% |              1 → 4 | `PhaseGVN::transform_no_reclaim`     | `libjvm.dylib` |
|  +42.9% |    +3 |  0.3% → 0.4% |             7 → 10 | `PhaseIterGVN::transform_old`        | `libjvm.dylib` |
| +300.0% |    +3 | <0.1% → 0.1% |              1 → 4 | `Type::hashcons`                     | `libjvm.dylib` |
|  +50.0% |    +2 |  0.1% → 0.2% |              4 → 6 | `BlockList::iterate_forward`         | `libjvm.dylib` |
|     new |    +2 |  0.0% → 0.1% |              0 → 2 | `CompileBroker::create_compile_task` | `libjvm.dylib` |

##### Ours

|  Change | Delta |            % | Wall clock samples | Function                                                                                                                                      | Location                                                               |
| ------: | ----: | -----------: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|  +83.3% |    +5 |  0.2% → 0.4% |             6 → 11 | `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)`                          | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |
|   +7.1% |    +5 |  2.5% → 2.6% |            70 → 75 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)`                                                                        | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                           |
|   +7.1% |    +5 |  2.5% → 2.6% |            70 → 75 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)`                                                                         | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                           |
|   +6.8% |    +5 |  2.7% → 2.8% |            74 → 79 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)`                                            | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`                |
|   +6.8% |    +5 |  2.6% → 2.8% |            73 → 78 | `doMainNoExit(CLICompiler, String[], MessageRenderer)`                                                                                        | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`                |
|   +6.9% |    +5 |  2.6% → 2.7% |            72 → 77 | `exec(MessageCollector, Services, CommonCompilerArguments)`                                                                                   | `org.jetbrains.kotlin.cli.common.CLICompiler`                          |
|   +6.8% |    +5 |  2.6% → 2.8% |            73 → 78 | `exec(PrintStream, MessageRenderer, String[])`                                                                                                | `org.jetbrains.kotlin.cli.common.CLICompiler`                          |
|   +6.8% |    +5 |  2.6% → 2.8% |            73 → 78 | `exec(PrintStream, Services, MessageRenderer, String[])`                                                                                      | `org.jetbrains.kotlin.cli.common.CLICompiler`                          |
|   +7.1% |    +5 |  2.5% → 2.6% |            70 → 75 | `execImpl(MessageCollector, Services, CommonCompilerArguments)`                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler`                          |
|   +5.6% |    +5 |  3.2% → 3.4% |            90 → 95 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.preloading.Preloader`                            |
|  +83.3% |    +5 |  0.2% → 0.4% |             6 → 11 | `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)`                                                          | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |
|   +5.6% |    +5 |  3.2% → 3.4% |            90 → 95 | `run(String[])`                                                                                                                               | `org.jetbrains.kotlin.preloading.Preloader`                            |
|  +57.1% |    +4 |  0.3% → 0.4% |             7 → 11 | `accept(FirVisitor, Object)`                                                                                                                  | `org.jetbrains.kotlin.fir.declarations.FirNamedFunction`               |
| +400.0% |    +4 | <0.1% → 0.2% |              1 → 5 | `accept(IrVisitor, Object)`                                                                                                                   | `org.jetbrains.kotlin.ir.declarations.IrClass`                         |
|   +5.3% |    +4 |  2.7% → 2.8% |            75 → 79 | `doMain(CLICompiler, String[])`                                                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`                |
|   +5.7% |    +4 |  2.5% → 2.6% |            70 → 74 | `execute(CommonCompilerArguments, Services, MessageCollector)`                                                                                | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`                |
|   +5.7% |    +4 |  2.5% → 2.6% |            70 → 74 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`                |
|   +5.7% |    +4 |  2.5% → 2.6% |            70 → 74 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)`                                           | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`                |
|   +5.7% |    +4 |  2.5% → 2.6% |            70 → 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`            |
|   +5.7% |    +4 |  2.5% → 2.6% |            70 → 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`                |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Wall clock samples | Function                                               | Location                                                      |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------ | ------------------------------------------------------------- |
| removed |   -13 |  0.5% → 0.0% |             13 → 0 | `(no call stack)`                                      | `<unknown>`                                                   |
|  -10.4% |   -13 |  4.5% → 4.0% |          125 → 112 | `C2Compiler::compile_method`                           | `libjvm.dylib`                                                |
|  -18.1% |   -13 |  2.6% → 2.1% |            72 → 59 | `Compile::Code_Gen`                                    | `libjvm.dylib`                                                |
|  -10.4% |   -13 |  4.5% → 4.0% |          125 → 112 | `Compile::Compile`                                     | `libjvm.dylib`                                                |
|   -6.3% |   -11 |  6.2% → 5.7% |          174 → 163 | `CompileBroker::invoke_compiler_on_method`             | `libjvm.dylib`                                                |
|  -46.7% |    -7 |  0.5% → 0.3% |             15 → 8 | `Matcher::match`                                       | `libjvm.dylib`                                                |
|  -70.0% |    -7 |  0.4% → 0.1% |             10 → 3 | `ciEnv::register_method`                               | `libjvm.dylib`                                                |
|  -66.7% |    -6 |  0.3% → 0.1% |              9 → 3 | `nmethod::new_nmethod`                                 | `libjvm.dylib`                                                |
|  -71.4% |    -5 |  0.3% → 0.1% |              7 → 2 | `Matcher::match_tree`                                  | `libjvm.dylib`                                                |
| removed |    -5 |  0.2% → 0.0% |              5 → 0 | `PhaseIdealLoop::build_loop_early`                     | `libjvm.dylib`                                                |
|  -41.7% |    -5 |  0.4% → 0.2% |             12 → 7 | `PredictedCallGenerator::generate`                     | `libjvm.dylib`                                                |
|  -50.0% |    -5 |  0.4% → 0.2% |             10 → 5 | `completeCall(FirExpression, ResolutionMode, boolean)` | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter` |
| removed |    -4 |  0.1% → 0.0% |              4 → 0 | `LinearScan::build_intervals`                          | `libjvm.dylib`                                                |
|  -80.0% |    -4 | 0.2% → <0.1% |              5 → 1 | `Matcher::find_shared`                                 | `libjvm.dylib`                                                |
|  -44.4% |    -4 |  0.3% → 0.2% |              9 → 5 | `Matcher::xform`                                       | `libjvm.dylib`                                                |
|  -30.8% |    -4 |  0.5% → 0.3% |             13 → 9 | `Parse::do_call`                                       | `libjvm.dylib`                                                |
|  -44.4% |    -4 |  0.3% → 0.2% |              9 → 5 | `PhaseCFG::global_code_motion`                         | `libjvm.dylib`                                                |
|  -19.0% |    -4 |  0.8% → 0.6% |            21 → 17 | `PhaseIdealLoop::PhaseIdealLoop`                       | `libjvm.dylib`                                                |
|  -19.0% |    -4 |  0.8% → 0.6% |            21 → 17 | `PhaseIdealLoop::build_and_optimize`                   | `libjvm.dylib`                                                |
|  -40.0% |    -4 |  0.4% → 0.2% |             10 → 6 | `PhaseOutput::Output`                                  | `libjvm.dylib`                                                |

##### Native

|  Change | Delta |            % | Wall clock samples | Function                                         | Location        |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------ | --------------- |
|  -66.7% |    -6 |  0.3% → 0.1% |              9 → 3 | `nmethod::new_nmethod`                           | `libjvm.dylib`  |
|  -41.7% |    -5 |  0.4% → 0.2% |             12 → 7 | `PredictedCallGenerator::generate`               | `libjvm.dylib`  |
|  -30.8% |    -4 |  0.5% → 0.3% |             13 → 9 | `Parse::do_call`                                 | `libjvm.dylib`  |
|  -80.0% |    -4 | 0.2% → <0.1% |              5 → 1 | `tlv_get_addr`                                   | `libdyld.dylib` |
|  -50.0% |    -3 |  0.2% → 0.1% |              6 → 3 | `InterpreterRuntime::resolve_from_cache`         | `libjvm.dylib`  |
|  -60.0% |    -3 |  0.2% → 0.1% |              5 → 2 | `InterpreterRuntime::resolve_invoke`             | `libjvm.dylib`  |
|  -20.0% |    -3 |  0.5% → 0.4% |            15 → 12 | `Parse::Parse`                                   | `libjvm.dylib`  |
|  -20.0% |    -3 |  0.5% → 0.4% |            15 → 12 | `Parse::do_all_blocks`                           | `libjvm.dylib`  |
|  -20.0% |    -3 |  0.5% → 0.4% |            15 → 12 | `Parse::do_one_block`                            | `libjvm.dylib`  |
|  -20.0% |    -3 |  0.5% → 0.4% |            15 → 12 | `ParseGenerator::generate`                       | `libjvm.dylib`  |
| removed |    -3 |  0.1% → 0.0% |              3 → 0 | `break_stack_range`                              | `<unknown>`     |
|  -75.0% |    -3 | 0.1% → <0.1% |              4 → 1 | `nmethod::nmethod`                               | `libjvm.dylib`  |
| removed |    -3 |  0.1% → 0.0% |              3 → 0 | `os::malloc`                                     | `libjvm.dylib`  |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `AllocateHeap`                                   | `libjvm.dylib`  |
|  -66.7% |    -2 | 0.1% → <0.1% |              3 → 1 | `CollectedHeap::array_allocate`                  | `libjvm.dylib`  |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `ComputeLinearScanOrder::ComputeLinearScanOrder` | `libjvm.dylib`  |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `ComputeLinearScanOrder::compute_order`          | `libjvm.dylib`  |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `ConstantPool::resolve_constant_at_impl`         | `libjvm.dylib`  |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `IR::compute_code`                               | `libjvm.dylib`  |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `LinkResolver::linktime_resolve_virtual_method`  | `libjvm.dylib`  |

##### Compiler

|  Change | Delta |            % | Wall clock samples | Function                                   | Location       |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------ | -------------- |
|  -10.4% |   -13 |  4.5% → 4.0% |          125 → 112 | `C2Compiler::compile_method`               | `libjvm.dylib` |
|  -18.1% |   -13 |  2.6% → 2.1% |            72 → 59 | `Compile::Code_Gen`                        | `libjvm.dylib` |
|  -10.4% |   -13 |  4.5% → 4.0% |          125 → 112 | `Compile::Compile`                         | `libjvm.dylib` |
|   -6.3% |   -11 |  6.2% → 5.7% |          174 → 163 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |
|  -46.7% |    -7 |  0.5% → 0.3% |             15 → 8 | `Matcher::match`                           | `libjvm.dylib` |
|  -70.0% |    -7 |  0.4% → 0.1% |             10 → 3 | `ciEnv::register_method`                   | `libjvm.dylib` |
|  -71.4% |    -5 |  0.3% → 0.1% |              7 → 2 | `Matcher::match_tree`                      | `libjvm.dylib` |
| removed |    -5 |  0.2% → 0.0% |              5 → 0 | `PhaseIdealLoop::build_loop_early`         | `libjvm.dylib` |
| removed |    -4 |  0.1% → 0.0% |              4 → 0 | `LinearScan::build_intervals`              | `libjvm.dylib` |
|  -80.0% |    -4 | 0.2% → <0.1% |              5 → 1 | `Matcher::find_shared`                     | `libjvm.dylib` |
|  -44.4% |    -4 |  0.3% → 0.2% |              9 → 5 | `Matcher::xform`                           | `libjvm.dylib` |
|  -44.4% |    -4 |  0.3% → 0.2% |              9 → 5 | `PhaseCFG::global_code_motion`             | `libjvm.dylib` |
|  -19.0% |    -4 |  0.8% → 0.6% |            21 → 17 | `PhaseIdealLoop::PhaseIdealLoop`           | `libjvm.dylib` |
|  -19.0% |    -4 |  0.8% → 0.6% |            21 → 17 | `PhaseIdealLoop::build_and_optimize`       | `libjvm.dylib` |
|  -40.0% |    -4 |  0.4% → 0.2% |             10 → 6 | `PhaseOutput::Output`                      | `libjvm.dylib` |
|  -23.1% |    -3 |  0.5% → 0.4% |            13 → 10 | `Compile::optimize_loops`                  | `libjvm.dylib` |
|  -37.5% |    -3 |  0.3% → 0.2% |              8 → 5 | `GraphBuilder::try_inline`                 | `libjvm.dylib` |
| removed |    -3 |  0.1% → 0.0% |              3 → 0 | `GraphKit::uncommon_trap`                  | `libjvm.dylib` |
| removed |    -3 |  0.1% → 0.0% |              3 → 0 | `IndexSet::initialize`                     | `libjvm.dylib` |
|  -75.0% |    -3 | 0.1% → <0.1% |              4 → 1 | `Matcher::Label_Root`                      | `libjvm.dylib` |

##### Ours

|  Change | Delta |            % | Wall clock samples | Function                                                                                                                                                                     | Location                                                                                                           |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
|  -50.0% |    -5 |  0.4% → 0.2% |             10 → 5 | `completeCall(FirExpression, ResolutionMode, boolean)`                                                                                                                       | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`                                                      |
|  -42.9% |    -3 |  0.3% → 0.1% |              7 → 4 | `complete(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)`      | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                                             |
|  -42.9% |    -3 |  0.3% → 0.1% |              7 → 4 | `runCompletion(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                                             |
|  -42.9% |    -3 |  0.3% → 0.1% |              7 → 4 | `runCompletionForCall(Candidate, ConstraintSystemCompletionMode, FirExpression, ConeKotlinType, PostponedArgumentsAnalyzer)`                                                 | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`                                                      |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `accept(FirVisitor, Object)`                                                                                                                                                 | `org.jetbrains.kotlin.fir.declarations.FirProperty`                                                                |
|  -50.0% |    -2 |         0.1% |              4 → 2 | `accept(FirVisitor, Object)`                                                                                                                                                 | `org.jetbrains.kotlin.fir.declarations.FirRegularClass`                                                            |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `accept(IrVisitor, Object)`                                                                                                                                                  | `org.jetbrains.kotlin.ir.expressions.IrTypeOperatorCall`                                                           |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `acceptChildrenVoid(IrElement, IrVisitorVoid)`                                                                                                                               | `org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`                                                                    |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `check(CheckerSink, ResolutionContext, Candidate, Continuation)`                                                                                                             | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckHiddenDeclaration`                                             |
|  -66.7% |    -2 | 0.1% → <0.1% |              3 → 1 | `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)`                                                                      | `org.jetbrains.kotlin.types.AbstractTypeChecker`                                                                   |
|  -22.2% |    -2 |  0.3% → 0.2% |              9 → 7 | `doGenerate(ReifiedTypeParametersUsages)`                                                                                                                                    | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`                                                         |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `fixVariable(ConstraintSystemCompletionContext, VariableWithConstraints)`                                                                                                    | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                                             |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)`                                                                          | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                                             |
|  -22.2% |    -2 |  0.3% → 0.2% |              9 → 7 | `generate$default(FunctionCodegen, ReifiedTypeParametersUsages, int, Object)`                                                                                                | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`                                                         |
|  -22.2% |    -2 |  0.3% → 0.2% |              9 → 7 | `generate(ReifiedTypeParametersUsages)`                                                                                                                                      | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`                                                         |
|  -18.2% |    -2 |  0.4% → 0.3% |             11 → 9 | `generateMethod(IrFunction, SourceMapper)`                                                                                                                                   | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen`                                                            |
|  -22.2% |    -2 |  0.3% → 0.2% |              9 → 7 | `generateMethodNode(IrFunction)`                                                                                                                                             | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen`                                                            |
|  -66.7% |    -2 | 0.1% → <0.1% |              3 → 1 | `isSubtypeOf(TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean)`                                                                                                 | `org.jetbrains.kotlin.types.AbstractTypeChecker`                                                                   |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `runIsSubtypeOf$default(ConstraintInjector$TypeCheckerStateForConstraintInjector, KotlinTypeMarker, KotlinTypeMarker, boolean, boolean, int, Object)`                        | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
|  -11.8% |    -2 |  0.6% → 0.5% |            17 → 15 | `transform(FirTransformer, Object)`                                                                                                                                          | `org.jetbrains.kotlin.fir.expressions.FirFunctionCall`                                                             |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`libsystem_pthread.dylib`)

| Change | Delta |      % | Wall clock samples | Caller         | Location                  |
| -----: | ----: | -----: | -----------------: | -------------- | ------------------------- |
|  +2.0% |   +47 | 100.0% |      2,302 → 2,349 | `thread_start` | `libsystem_pthread.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                | Location       |
| -----: | ----: | -----: | -----------------: | --------------------- | -------------- |
|  +2.0% |   +45 | 100.0% |      2,205 → 2,250 | `thread_native_entry` | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller           | Location                  |
| -----: | ----: | -----: | -----------------: | ---------------- | ------------------------- |
|  +2.0% |   +45 | 100.0% |      2,205 → 2,250 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `__psynch_cvwait` (`libsystem_kernel.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                  | Location                 |
| -----: | ----: | ------------: | -----------------: | ----------------------- | ------------------------ |
|  +3.3% |   +34 | 78.0% → 78.2% |      1,018 → 1,052 | `PlatformMonitor::wait` | `libjvm.dylib`           |
|  +2.1% |    +2 |   7.3% → 7.2% |            95 → 97 | `Parker::park`          | `libjvm.dylib`           |
|  +2.1% |    +2 |   7.4% → 7.3% |            96 → 98 | `PlatformEvent::park`   | `libjvm.dylib`           |
|  +2.1% |    +2 |   7.4% → 7.3% |            96 → 98 | `Profiler::timerLoop`   | `libasyncProfiler.dylib` |

##### `PlatformMonitor::wait` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                  | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------------------------- | -------------- |
|  +3.2% |   +24 | 74.0% → 73.6% |          753 → 777 | `Monitor::wait_without_safepoint_check` | `libjvm.dylib` |
|  +5.3% |   +14 | 26.0% → 26.4% |          265 → 279 | `Monitor::wait`                         | `libjvm.dylib` |

##### `Monitor::wait_without_safepoint_check` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                                        | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------- | -------------- |
|  +7.8% |    +7 | 12.0% → 12.5% |            90 → 97 | `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` | `libjvm.dylib` |
|  +5.5% |    +5 | 12.1% → 12.4% |            91 → 96 | `G1ConcurrentMarkThread::run_service`                         | `libjvm.dylib` |
|  +2.1% |    +2 | 12.7% → 12.6% |            96 → 98 | `G1ServiceThread::wait_for_task`                              | `libjvm.dylib` |
|  +2.1% |    +2 | 12.7% → 12.6% |            96 → 98 | `MonitorDeflationThread::monitor_deflation_thread_entry`      | `libjvm.dylib` |
|  +2.1% |    +2 | 12.6% → 12.5% |            95 → 97 | `NotificationThread::notification_thread_entry`               | `libjvm.dylib` |

##### `semaphore_wait_trap` (`libsystem_kernel.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                    | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------- | -------------- |
|  +2.4% |   +22 | 89.4% → 89.7% |          898 → 920 | `WorkerThread::run`       | `libjvm.dylib` |
| -28.6% |    -2 |   0.7% → 0.5% |              7 → 5 | `WorkerThreads::run_task` | `libjvm.dylib` |
|  +2.1% |    +2 |          9.6% |            96 → 98 | `os::signal_wait`         | `libjvm.dylib` |

##### `WorkerThread::run` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller             | Location       |
| -----: | ----: | -----: | -----------------: | ------------------ | -------------- |
|  +2.1% |   +19 | 100.0% |          911 → 930 | `Thread::call_run` | `libjvm.dylib` |

##### `Monitor::wait` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                            | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------------------- | -------------- |
|  +6.6% |   +11 | 62.6% → 63.4% |          166 → 177 | `CompileQueue::get`               | `libjvm.dylib` |
|  +2.1% |    +2 | 36.2% → 35.1% |            96 → 98 | `JVM_WaitForReferencePendingList` | `libjvm.dylib` |
| +33.3% |    +1 |   1.1% → 1.4% |              3 → 4 | `VMThread::wait_until_executed`   | `libjvm.dylib` |

##### `ConcurrentGCThread::run` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller             | Location       |
| -----: | ----: | -----: | -----------------: | ------------------ | -------------- |
|  +4.3% |   +12 | 100.0% |          282 → 294 | `Thread::call_run` | `libjvm.dylib` |

##### `CompileQueue::get` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------------------- | -------------- |
|  +6.6% |   +11 | 100.0% |          167 → 178 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller             | Location       |
| -----: | ----: | -----: | -----------------: | ------------------ | -------------- |
|  +1.2% |   +10 | 100.0% |          820 → 830 | `Thread::call_run` | `libjvm.dylib` |

##### `G1ConcurrentRefineThread::run_service` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                    | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------- | -------------- |
|  +8.9% |    +8 | 100.0% |            90 → 98 | `ConcurrentGCThread::run` | `libjvm.dylib` |

##### `__psynch_mutexwait` (`libsystem_kernel.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                              | Location                  |
| ------: | ----: | -----: | -----------------: | ----------------------------------- | ------------------------- |
| +200.0% |    +8 | 100.0% |             4 → 12 | `_pthread_mutex_firstfit_lock_slow` | `libsystem_pthread.dylib` |

##### `_pthread_mutex_firstfit_lock_slow` (`libsystem_pthread.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                           | Location                  |
| ------: | ----: | ------------: | -----------------: | -------------------------------- | ------------------------- |
|     new |    +4 |  0.0% → 33.3% |              0 → 4 | `_pthread_cond_wait`             | `libsystem_pthread.dylib` |
| +300.0% |    +3 | 25.0% → 33.3% |              1 → 4 | `ThreadCritical::ThreadCritical` | `libjvm.dylib`            |
|  +50.0% |    +1 | 50.0% → 25.0% |              2 → 3 | `Mutex::lock`                    | `libjvm.dylib`            |

##### `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                  | Location       |
| -----: | ----: | -----: | -----------------: | --------------------------------------- | -------------- |
|  +7.8% |    +7 | 100.0% |            90 → 97 | `G1ConcurrentRefineThread::run_service` | `libjvm.dylib` |

##### `getValue()` (`kotlin.SynchronizedLazyImpl`)

| Change | Delta |            % | Wall clock samples | Caller                           | Location                                                         |
| -----: | ----: | -----------: | -----------------: | -------------------------------- | ---------------------------------------------------------------- |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `getDefaultPerformanceManager()` | `org.jetbrains.kotlin.cli.common.CLICompiler`                    |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `getInstance()`                  | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$Companion`        |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `getMyCallableNames()`           | `org.jetbrains.kotlin.fir.scopes.jvm.JvmMappedScope`             |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `getSuperTypeRefs()`             | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass`        |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `getTopLevelFunctionNameIndex()` | `org.jetbrains.kotlin.fir.deserialization.PackagePartsCacheData` |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                        | Location       |
| -----: | ----: | -----: | -----------------: | ----------------------------- | -------------- |
| +12.2% |    +5 | 100.0% |            41 → 46 | `Compilation::compile_method` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                               | Location       |
| ------: | ----: | -----: | -----------------: | ------------------------------------ | -------------- |
| +166.7% |    +5 | 100.0% |              3 → 8 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `Chunk::chop` (`libjvm.dylib`)

| Change | Delta |            % | Wall clock samples | Caller                     | Location       |
| -----: | ----: | -----------: | -----------------: | -------------------------- | -------------- |
|    new |    +2 | 0.0% → 50.0% |              0 → 2 | `Arena::destruct_contents` | `libjvm.dylib` |
|    new |    +2 | 0.0% → 50.0% |              0 → 2 | `Chunk::next_chop`         | `libjvm.dylib` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                                             | Location       |
| ------: | ----: | -------------: | -----------------: | -------------------------------------------------- | -------------- |
| +150.0% |    +3 | 100.0% → 83.3% |              2 → 5 | `DebugInformationRecorder::describe_scope`         | `libjvm.dylib` |
|     new |    +1 |   0.0% → 16.7% |              0 → 1 | `DebugInformationRecorder::serialize_scope_values` | `libjvm.dylib` |

##### `JLI_Launch` (`libjli.dylib`)

| Change | Delta |      % | Wall clock samples | Caller | Location |
| -----: | ----: | -----: | -----------------: | ------ | -------- |
|  +2.1% |    +4 | 100.0% |          192 → 196 | `main` | `java`   |

##### `SharedRuntime::resolve_helper` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                                      | Location       |
| ------: | ----: | -------------: | -----------------: | ------------------------------------------- | -------------- |
|     new |    +3 |   0.0% → 60.0% |              0 → 3 | `SharedRuntime::resolve_virtual_call_C`     | `libjvm.dylib` |
| +100.0% |    +1 | 100.0% → 40.0% |              1 → 2 | `SharedRuntime::resolve_opt_virtual_call_C` | `libjvm.dylib` |

##### `SharedRuntime::resolve_sub_helper` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                          | Location       |
| ------: | ----: | -----: | -----------------: | ------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |              1 → 5 | `SharedRuntime::resolve_helper` | `libjvm.dylib` |

##### `_pthread_cond_wait` (`libsystem_pthread.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                  | Location       |
| -----: | ----: | ------------: | -----------------: | ----------------------- | -------------- |
|    new |    +4 | 0.0% → 100.0% |              0 → 4 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                     | Location       |
| ------: | ----: | ------------: | -----------------: | -------------------------- | -------------- |
| +300.0% |    +3 | 14.3% → 33.3% |              1 → 4 | `PhaseIdealLoop::optimize` | `libjvm.dylib` |
|  +40.0% |    +2 | 71.4% → 58.3% |              5 → 7 | `Compile::Optimize`        | `libjvm.dylib` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                             | Location       |
| -----: | ----: | -----: | -----------------: | ---------------------------------- | -------------- |
| +23.5% |    +4 | 100.0% |            17 → 21 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller             | Location       |
| -----: | ----: | -----: | -----------------: | ------------------ | -------------- |
| +11.4% |    +4 | 100.0% |            35 → 39 | `Compile::Compile` | `libjvm.dylib` |

##### `IndexSetIterator::advance_and_next` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                             | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------ | -------------- |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `PhaseChaitin::Simplify`                                           | `libjvm.dylib` |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `PhaseChaitin::build_ifg_physical`                                 | `libjvm.dylib` |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` | `libjvm.dylib` |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `PhaseIFG::SquareUp`                                               | `libjvm.dylib` |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `PhaseIFG::re_insert`                                              | `libjvm.dylib` |

##### `IntervalWalker::walk_to` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                           | Location       |
| ------: | ----: | -------------: | -----------------: | -------------------------------- | -------------- |
|  +50.0% |    +3 | 100.0% → 90.0% |              6 → 9 | `LinearScan::allocate_registers` | `libjvm.dylib` |
| +100.0% |    +1 |  16.7% → 20.0% |              1 → 2 | `IntervalWalker::walk_to`        | `libjvm.dylib` |
|     new |    +1 |   0.0% → 10.0% |              0 → 1 | `LinearScan::compute_oop_map`    | `libjvm.dylib` |

##### `BlockList::iterate_backward` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                   | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------ | -------------- |
|    new |    +3 | 0.0% → 100.0% |              0 → 3 | `IR::compute_use_counts` | `libjvm.dylib` |

##### `Compilation::emit_code_body` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                             | Location       |
| -----: | ----: | -----: | -----------------: | ---------------------------------- | -------------- |
| +37.5% |    +3 | 100.0% |             8 → 11 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `ConnectionGraph::do_analysis` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller              | Location       |
| ------: | ----: | -----: | -----------------: | ------------------- | -------------- |
| +300.0% |    +3 | 100.0% |              1 → 4 | `Compile::Optimize` | `libjvm.dylib` |

##### `LIRGenerator::do_ProfileInvoke` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                   | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------ | -------------- |
|    new |    +3 | 0.0% → 100.0% |              0 → 3 | `LIRGenerator::block_do` | `libjvm.dylib` |

##### `LinearScan::allocate_registers` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                       | Location       |
| -----: | ----: | -----: | -----------------: | ---------------------------- | -------------- |
| +50.0% |    +3 | 100.0% |              6 → 9 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `PhaseChaitin::Simplify` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                            | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------------------- | -------------- |
|    new |    +3 | 0.0% → 100.0% |              0 → 3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseChaitin::elide_copy` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                                     | Location       |
| ------: | ----: | -----: | -----------------: | ------------------------------------------ | -------------- |
| +150.0% |    +3 | 100.0% |              2 → 5 | `PhaseChaitin::post_allocate_copy_removal` | `libjvm.dylib` |

##### `PhaseGVN::transform_no_reclaim` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                             | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------------------- | -------------- |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `GraphKit::store_to_memory`        | `libjvm.dylib` |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `LibraryCallKit::inline_arraycopy` | `libjvm.dylib` |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `Parse::do_exits`                  | `libjvm.dylib` |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `Parse::do_one_bytecode`           | `libjvm.dylib` |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `PredictedCallGenerator::generate` | `libjvm.dylib` |

##### `PhaseIterGVN::transform_old` (`libjvm.dylib`)

| Change | Delta |            % | Wall clock samples | Caller                   | Location       |
| -----: | ----: | -----------: | -----------------: | ------------------------ | -------------- |
| +42.9% |    +3 |       100.0% |             7 → 10 | `PhaseIterGVN::optimize` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 10.0% |              0 → 1 | `split_if`               | `libjvm.dylib` |

##### `Type::hashcons` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                           | Location       |
| ------: | ----: | ------------: | -----------------: | -------------------------------- | -------------- |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `AddNode::add_of_identity`       | `libjvm.dylib` |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `ConvI2LNode::Value`             | `libjvm.dylib` |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `PhaseIterGVN::transform_old`    | `libjvm.dylib` |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `TypeFunc::make`                 | `libjvm.dylib` |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `TypeInstPtr::cast_to_exactness` | `libjvm.dylib` |

##### `BlockList::iterate_forward` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                  | Location       |
| -----: | ----: | -----: | -----------------: | ----------------------- | -------------- |
| +50.0% |    +2 | 100.0% |              4 → 6 | `Compilation::emit_lir` | `libjvm.dylib` |

##### `CompileBroker::create_compile_task` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                               | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------ | -------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `CompileBroker::compile_method_base` | `libjvm.dylib` |

##### `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                                 | Location                                                                              |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
|  +60.0% |    +3 | 83.3% → 72.7% |              5 → 8 | `invokeSuspend(Object)`                                                                                                                | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6` |
|     new |    +2 |  0.0% → 18.2% |              0 → 2 | `runResolverForNoReceiver(CallInfo, boolean, Continuation)`                                                                            | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                    |
|     new |    +1 |   0.0% → 9.1% |              0 → 1 | `processCandidatesWithGivenImplicitReceiverAsValue(ImplicitReceiverValue, CallInfo, TowerGroup, Set, Set, Set, boolean, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                    |
| removed |    -1 |  16.7% → 0.0% |              1 → 0 | `processQualifierScopes(CallInfo, QualifierReceiver, Continuation)`                                                                    | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                    |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % | Wall clock samples | Caller                                                          | Location                                      |
| -----: | ----: | -----: | -----------------: | --------------------------------------------------------------- | --------------------------------------------- |
|  +7.1% |    +5 | 100.0% |            70 → 75 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % | Wall clock samples | Caller                                                                 | Location                                     |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------------------------------- | -------------------------------------------- |
|  +7.1% |    +5 | 100.0% |            70 → 75 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % | Wall clock samples | Caller                          | Location                                                |
| -----: | ----: | -----: | -----------------: | ------------------------------- | ------------------------------------------------------- |
|  +6.8% |    +5 | 100.0% |            74 → 79 | `doMain(CLICompiler, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % | Wall clock samples | Caller                                                                                             | Location                                                |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +6.8% |    +5 | 100.0% |            73 → 78 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % | Wall clock samples | Caller                                                   | Location                                      |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------- | --------------------------------------------- |
|  +6.9% |    +5 | 100.0% |            72 → 77 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % | Wall clock samples | Caller                                                 | Location                                                |
| -----: | ----: | -----: | -----------------: | ------------------------------------------------------ | ------------------------------------------------------- |
|  +6.8% |    +5 | 100.0% |            73 → 78 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % | Wall clock samples | Caller                                         | Location                                      |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------- | --------------------------------------------- |
|  +6.8% |    +5 | 100.0% |            73 → 78 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % | Wall clock samples | Caller                                                      | Location                                      |
| -----: | ----: | -----: | -----------------: | ----------------------------------------------------------- | --------------------------------------------- |
|  +7.1% |    +5 | 100.0% |            70 → 75 | `exec(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

| Change | Delta |      % | Wall clock samples | Caller                                                                                                               | Location                                                               |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| +83.3% |    +5 | 100.0% |             6 → 11 | `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

| Change | Delta |      % | Wall clock samples | Caller           | Location                                    |
| -----: | ----: | -----: | -----------------: | ---------------- | ------------------------------------------- |
|  +5.6% |    +5 | 100.0% |            90 → 95 | `main(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.declarations.FirNamedFunction`)

| Change | Delta |              % | Wall clock samples | Caller                               | Location                                                                                |
| -----: | ----: | -------------: | -----------------: | ------------------------------------ | --------------------------------------------------------------------------------------- |
|    new |    +3 |   0.0% → 27.3% |              0 → 3 | `checkElement(FirElement)`           | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
|    new |    +2 |   0.0% → 18.2% |              0 → 2 | `toIrDeclaration(FirDeclaration)`    | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                        |
| +14.3% |    +1 | 100.0% → 72.7% |              7 → 8 | `acceptChildren(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.declarations.impl.FirFileImpl`                                |
|    new |    +1 |    0.0% → 9.1% |              0 → 1 | `acceptChildren(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.declarations.impl.FirRegularClassImpl`                        |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.declarations.IrClass`)

|  Change | Delta |             % | Wall clock samples | Caller                                                | Location                                                 |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------- | -------------------------------------------------------- |
|     new |    +2 |  0.0% → 40.0% |              0 → 2 | `runOnFilePostfix(BodyLoweringPass, IrFile, boolean)` | `org.jetbrains.kotlin.backend.common.LowerKt`            |
|     new |    +2 |  0.0% → 40.0% |              0 → 2 | `transform(IrTransformer, Object)`                    | `org.jetbrains.kotlin.ir.IrElementBase`                  |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `acceptChildren(IrVisitor, Object)`                   | `org.jetbrains.kotlin.ir.declarations.IrPackageFragment` |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `acceptVoid(IrElement, IrVisitorVoid)`                | `org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`          |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % | Wall clock samples | Caller           | Location                                               |
| -----: | ----: | -----: | -----------------: | ---------------- | ------------------------------------------------------ |
|  +5.3% |    +4 | 100.0% |            75 → 79 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % | Wall clock samples | Caller                                                                | Location                                     |
| -----: | ----: | -----: | -----------------: | --------------------------------------------------------------------- | -------------------------------------------- |
|  +5.7% |    +4 | 100.0% |            70 → 74 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % | Wall clock samples | Caller                                                         | Location                                                |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.7% |    +4 | 100.0% |            70 → 74 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % | Wall clock samples | Caller                                                                                                                                        | Location                                                |
| -----: | ----: | -----: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.7% |    +4 | 100.0% |            70 → 74 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

| Change | Delta |      % | Wall clock samples | Caller                                                               | Location                                             |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------------------- | ---------------------------------------------------- |
|  +5.7% |    +4 | 100.0% |            70 → 74 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

| Change | Delta |           % | Wall clock samples | Caller                                                                | Location                                                          |
| -----: | ----: | ----------: | -----------------: | --------------------------------------------------------------------- | ----------------------------------------------------------------- |
|  +5.7% |    +4 |      100.0% |            70 → 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`            | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
| +33.3% |    +1 | 4.3% → 5.4% |              3 → 4 | `invoke(PhaseConfig, PhaserState, LoweringContext, IrModuleFragment)` | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
| -50.0% |    -1 | 2.9% → 1.4% |              2 → 1 | `runPhase(NamedCompilerPhase, Object, boolean)`                       | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                     | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------------------------ | -------------- |
| -10.4% |   -13 | 100.0% |          125 → 112 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller             | Location       |
| -----: | ----: | -----: | -----------------: | ------------------ | -------------- |
| -18.1% |   -13 | 100.0% |            72 → 59 | `Compile::Compile` | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                       | Location       |
| -----: | ----: | -----: | -----------------: | ---------------------------- | -------------- |
| -10.4% |   -13 | 100.0% |          125 → 112 | `C2Compiler::compile_method` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------------------- | -------------- |
|  -6.3% |   -11 | 100.0% |          174 → 163 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `Matcher::match` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller              | Location       |
| -----: | ----: | -----: | -----------------: | ------------------- | -------------- |
| -46.7% |    -7 | 100.0% |             15 → 8 | `Compile::Code_Gen` | `libjvm.dylib` |

##### `ciEnv::register_method` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                        | Location       |
| -----: | ----: | ------------: | -----------------: | ----------------------------- | -------------- |
| -71.4% |    -5 | 70.0% → 66.7% |              7 → 2 | `Compilation::compile_method` | `libjvm.dylib` |
| -66.7% |    -2 | 30.0% → 33.3% |              3 → 1 | `PhaseOutput::install_code`   | `libjvm.dylib` |

##### `nmethod::new_nmethod` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                   | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------ | -------------- |
| -66.7% |    -6 | 100.0% |              9 → 3 | `ciEnv::register_method` | `libjvm.dylib` |

##### `Matcher::match_tree` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller           | Location       |
| -----: | ----: | -----: | -----------------: | ---------------- | -------------- |
| -71.4% |    -5 | 100.0% |              7 → 2 | `Matcher::xform` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_early` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                               | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------ | -------------- |
| removed |    -5 | 100.0% → 0.0% |              5 → 0 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PredictedCallGenerator::generate` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller           | Location       |
| -----: | ----: | -----: | -----------------: | ---------------- | -------------- |
| -41.7% |    -5 | 100.0% |             12 → 7 | `Parse::do_call` | `libjvm.dylib` |

##### `completeCall(FirExpression, ResolutionMode, boolean)` (`org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`)

| Change | Delta |      % | Wall clock samples | Caller                                                                                                                                             | Location                                                                                      |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| -50.0% |    -5 | 100.0% |             10 → 5 | `transformFunctionCallInternal$org_jetbrains_kotlin_resolve(FirFunctionCall, ResolutionMode, FirExpressionsResolveTransformer$CallResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `LinearScan::build_intervals` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                       | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | -------------- |
| removed |    -4 | 100.0% → 0.0% |              4 → 0 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `Matcher::find_shared` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller           | Location       |
| -----: | ----: | -----: | -----------------: | ---------------- | -------------- |
| -80.0% |    -4 | 100.0% |              5 → 1 | `Matcher::match` | `libjvm.dylib` |

##### `Matcher::xform` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller           | Location       |
| -----: | ----: | -----: | -----------------: | ---------------- | -------------- |
| -44.4% |    -4 | 100.0% |              9 → 5 | `Matcher::match` | `libjvm.dylib` |

##### `Parse::do_call` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                | Location       |
| -----: | ----: | -----: | -----------------: | --------------------- | -------------- |
| -30.8% |    -4 | 100.0% |             13 → 9 | `Parse::do_one_block` | `libjvm.dylib` |

##### `PhaseCFG::global_code_motion` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                            | Location       |
| -----: | ----: | -----: | -----------------: | --------------------------------- | -------------- |
| -44.4% |    -4 | 100.0% |              9 → 5 | `PhaseCFG::do_global_code_motion` | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                     | Location       |
| -----: | ----: | -----: | -----------------: | -------------------------- | -------------- |
| -19.0% |    -4 | 100.0% |            21 → 17 | `PhaseIdealLoop::optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                           | Location       |
| -----: | ----: | -----: | -----------------: | -------------------------------- | -------------- |
| -19.0% |    -4 | 100.0% |            21 → 17 | `PhaseIdealLoop::PhaseIdealLoop` | `libjvm.dylib` |

##### `PhaseOutput::Output` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller              | Location       |
| -----: | ----: | -----: | -----------------: | ------------------- | -------------- |
| -40.0% |    -4 | 100.0% |             10 → 6 | `Compile::Code_Gen` | `libjvm.dylib` |

##### `tlv_get_addr` (`libdyld.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                           | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------ | -------------- |
| removed |    -1 |  20.0% → 0.0% |              1 → 0 | `Parse::catch_inline_exceptions`                 | `libjvm.dylib` |
|     new |    +1 | 0.0% → 100.0% |              0 → 1 | `Parse::do_one_bytecode`                         | `libjvm.dylib` |
| removed |    -1 |  20.0% → 0.0% |              1 → 0 | `PhaseAggressiveCoalesce::insert_copies`         | `libjvm.dylib` |
| removed |    -1 |  20.0% → 0.0% |              1 → 0 | `PhaseChaitin::Register_Allocate`                | `libjvm.dylib` |
| removed |    -1 |  20.0% → 0.0% |              1 → 0 | `PhaseChaitin::stretch_base_pointer_live_ranges` | `libjvm.dylib` |

##### `InterpreterRuntime::resolve_from_cache` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                           | Location                                                                         |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| removed |    -1 | 16.7% → 0.0% |              1 → 0 | `<clinit>()`                                                                     | `com.intellij.openapi.application.ApplicationManager`                            |
| removed |    -1 | 16.7% → 0.0% |              1 → 0 | `add(CharSequence)`                                                              | `com.intellij.psi.impl.source.CharTableImpl$StringHashToCharSequencesMap`        |
|     new |    +1 | 0.0% → 33.3% |              0 → 1 | `createSubstitutionOverrideFunction(FirNamedFunctionSymbol)`                     | `org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope`                 |
| removed |    -1 | 16.7% → 0.0% |              1 → 0 | `findAndDeserializeTypeAlias(ClassId, FirNestedTypeAliasDeserializationContext)` | `org.jetbrains.kotlin.fir.deserialization.AbstractFirDeserializedSymbolProvider` |
| removed |    -1 | 16.7% → 0.0% |              1 → 0 | `findClasses$lambda$0$0(ClassId, Set, Function2, JvmDependenciesIndex)`          | `org.jetbrains.kotlin.cli.jvm.index.JvmDependenciesDynamicCompoundIndex`         |

##### `InterpreterRuntime::resolve_invoke` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                   | Location       |
| -----: | ----: | -----: | -----------------: | ---------------------------------------- | -------------- |
| -60.0% |    -3 | 100.0% |              5 → 2 | `InterpreterRuntime::resolve_from_cache` | `libjvm.dylib` |

##### `Parse::Parse` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                     | Location       |
| -----: | ----: | -----: | -----------------: | -------------------------- | -------------- |
| -20.0% |    -3 | 100.0% |            15 → 12 | `ParseGenerator::generate` | `libjvm.dylib` |

##### `Parse::do_all_blocks` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller         | Location       |
| -----: | ----: | -----: | -----------------: | -------------- | -------------- |
| -20.0% |    -3 | 100.0% |            15 → 12 | `Parse::Parse` | `libjvm.dylib` |

##### `Parse::do_one_block` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                 | Location       |
| -----: | ----: | -----: | -----------------: | ---------------------- | -------------- |
| -20.0% |    -3 | 100.0% |            15 → 12 | `Parse::do_all_blocks` | `libjvm.dylib` |

##### `ParseGenerator::generate` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                             | Location       |
| -----: | ----: | ------------: | -----------------: | ---------------------------------- | -------------- |
| -50.0% |    -6 | 80.0% → 50.0% |             12 → 6 | `PredictedCallGenerator::generate` | `libjvm.dylib` |
| -20.0% |    -3 |        100.0% |            15 → 12 | `Compile::Compile`                 | `libjvm.dylib` |
| -16.7% |    -1 | 40.0% → 41.7% |              6 → 5 | `Parse::do_call`                   | `libjvm.dylib` |

##### `nmethod::nmethod` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                 | Location       |
| -----: | ----: | -----: | -----------------: | ---------------------- | -------------- |
| -75.0% |    -3 | 100.0% |              4 → 1 | `nmethod::new_nmethod` | `libjvm.dylib` |

##### `os::malloc` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                                                                                                                                                                                   | Location       |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| removed |    -2 | 66.7% → 0.0% |              2 → 0 | `AllocateHeap`                                                                                                                                                                                                                                           | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `bool ConcurrentHashTable<SymbolTableConfig, (MEMFLAGS)11>::internal_insert_get<SymbolTableLookup, bool ConcurrentHashTable<SymbolTableConfig, (MEMFLAGS)11>::insert<SymbolTableLookup>(Thread*, SymbolTableLookup&, Symbol const&, bool*, bool*)::NOP>` | `libjvm.dylib` |

##### `AllocateHeap` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                             | Location       |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `G1CardSet::G1CardSet`                             | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `PackageEntryTable::locked_create_entry_if_absent` | `libjvm.dylib` |

##### `CollectedHeap::array_allocate` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                            | Location       |
| ------: | ----: | -----------: | -----------------: | --------------------------------- | -------------- |
| removed |    -2 | 66.7% → 0.0% |              2 → 0 | `OptoRuntime::new_array_nozero_C` | `libjvm.dylib` |

##### `ComputeLinearScanOrder::ComputeLinearScanOrder` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller             | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------ | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `IR::compute_code` | `libjvm.dylib` |

##### `ComputeLinearScanOrder::compute_order` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                           | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------ | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `ComputeLinearScanOrder::ComputeLinearScanOrder` | `libjvm.dylib` |

##### `ConstantPool::resolve_constant_at_impl` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                           | Location       |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------ | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `Bytecode_loadconstant::resolve_constant`        | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `ConstantPool::copy_bootstrap_arguments_at_impl` | `libjvm.dylib` |

##### `IR::compute_code` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                   | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------ | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `Compilation::build_hir` | `libjvm.dylib` |

##### `LinkResolver::linktime_resolve_virtual_method` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                  | Location       |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `LinkResolver::linktime_resolve_virtual_method_or_null` | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `LinkResolver::resolve_virtual_call`                    | `libjvm.dylib` |

##### `Compile::optimize_loops` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller              | Location       |
| -----: | ----: | -----: | -----------------: | ------------------- | -------------- |
| -23.1% |    -3 | 100.0% |            13 → 10 | `Compile::Optimize` | `libjvm.dylib` |

##### `GraphBuilder::try_inline` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                 | Location       |
| -----: | ----: | -----: | -----------------: | ---------------------- | -------------- |
| -37.5% |    -3 | 100.0% |              8 → 5 | `GraphBuilder::invoke` | `libjvm.dylib` |

##### `GraphKit::uncommon_trap` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                          | Location       |
| ------: | ----: | -----------: | -----------------: | ------------------------------- | -------------- |
| removed |    -2 | 66.7% → 0.0% |              2 → 0 | `GraphKit::add_parse_predicate` | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `Parse::adjust_map_after_if`    | `libjvm.dylib` |

##### `IndexSet::initialize` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller               | Location       |
| ------: | ----: | -----------: | -----------------: | -------------------- | -------------- |
| removed |    -2 | 66.7% → 0.0% |              2 → 0 | `PhaseLive::compute` | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `PhaseIFG::init`     | `libjvm.dylib` |

##### `Matcher::Label_Root` (`libjvm.dylib`)

| Change | Delta |              % | Wall clock samples | Caller                | Location       |
| -----: | ----: | -------------: | -----------------: | --------------------- | -------------- |
| -75.0% |    -3 |         100.0% |              4 → 1 | `Matcher::match_tree` | `libjvm.dylib` |
| -50.0% |    -1 | 50.0% → 100.0% |              2 → 1 | `Matcher::Label_Root` | `libjvm.dylib` |

##### `complete(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |      % | Wall clock samples | Caller                                                                                                                       | Location                                                      |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| -42.9% |    -3 | 100.0% |              7 → 4 | `runCompletionForCall(Candidate, ConstraintSystemCompletionMode, FirExpression, ConeKotlinType, PostponedArgumentsAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter` |

##### `runCompletion(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |      % | Wall clock samples | Caller                                                                                                                                                                  | Location                                                               |
| -----: | ----: | -----: | -----------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| -42.9% |    -3 | 100.0% |              7 → 4 | `complete(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `runCompletionForCall(Candidate, ConstraintSystemCompletionMode, FirExpression, ConeKotlinType, PostponedArgumentsAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`)

| Change | Delta |      % | Wall clock samples | Caller                                                 | Location                                                      |
| -----: | ----: | -----: | -----------------: | ------------------------------------------------------ | ------------------------------------------------------------- |
| -42.9% |    -3 | 100.0% |              7 → 4 | `completeCall(FirExpression, ResolutionMode, boolean)` | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.declarations.FirProperty`)

|  Change | Delta |            % | Wall clock samples | Caller                                   | Location                                                           |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------- | ------------------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `acceptChildren(FirVisitor, Object)`     | `org.jetbrains.kotlin.fir.expressions.impl.FirBlockImpl`           |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `convertClassContent(IrClass, FirClass)` | `org.jetbrains.kotlin.fir.backend.generators.ClassMemberGenerator` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.declarations.FirRegularClass`)

|  Change | Delta |              % | Wall clock samples | Caller                               | Location                                                                                |
| ------: | ----: | -------------: | -----------------: | ------------------------------------ | --------------------------------------------------------------------------------------- |
|  -33.3% |    -1 | 75.0% → 100.0% |              3 → 2 | `acceptChildren(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.declarations.impl.FirFileImpl`                                |
|  -50.0% |    -1 |          50.0% |              2 → 1 | `checkElement(FirElement)`           | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
| removed |    -1 |   25.0% → 0.0% |              1 → 0 | `toIrDeclaration(FirDeclaration)`    | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                        |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrTypeOperatorCall`)

|  Change | Delta |            % | Wall clock samples | Caller                                       | Location                                                       |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------- | -------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `acceptChildren(IrVisitor, Object)`          | `org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `gen(IrExpression, Type, IrType, BlockInfo)` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen`   |

##### `acceptChildrenVoid(IrElement, IrVisitorVoid)` (`org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`)

|  Change | Delta |            % | Wall clock samples | Caller                    | Location                                                                    |
| ------: | ----: | -----------: | -----------------: | ------------------------- | --------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `visitClass(IrClass)`     | `org.jetbrains.kotlin.backend.common.ClassLoweringVisitor`                  |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `visitElement(IrElement)` | `org.jetbrains.kotlin.backend.common.ClassLoweringVisitor`                  |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `visitElement(IrElement)` | `org.jetbrains.kotlin.fir.pipeline.Fir2IrPipeline$buildForAll$ClassVisitor` |

##### `check(CheckerSink, ResolutionContext, Candidate, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.CheckHiddenDeclaration`)

|  Change | Delta |             % | Wall clock samples | Caller                  | Location                                                                                 |
| ------: | ----: | ------------: | -----------------: | ----------------------- | ---------------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1` |

##### `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

| Change | Delta |      % | Wall clock samples | Caller                                                                       | Location                                         |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------------------------------------- | ------------------------------------------------ |
| -66.7% |    -2 | 100.0% |              3 → 1 | `isSubtypeOf(TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean)` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

##### `doGenerate(ReifiedTypeParametersUsages)` (`org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`)

| Change | Delta |      % | Wall clock samples | Caller                                  | Location                                                   |
| -----: | ----: | -----: | -----------------: | --------------------------------------- | ---------------------------------------------------------- |
| -22.2% |    -2 | 100.0% |              9 → 7 | `generate(ReifiedTypeParametersUsages)` | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen` |

##### `fixVariable(ConstraintSystemCompletionContext, VariableWithConstraints)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                              | Location                                                               |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                                                                       | Location                                                               |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `runCompletion(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `generate$default(FunctionCodegen, ReifiedTypeParametersUsages, int, Object)` (`org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`)

| Change | Delta |      % | Wall clock samples | Caller                           | Location                                                |
| -----: | ----: | -----: | -----------------: | -------------------------------- | ------------------------------------------------------- |
| -22.2% |    -2 | 100.0% |              9 → 7 | `generateMethodNode(IrFunction)` | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen` |

##### `generate(ReifiedTypeParametersUsages)` (`org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`)

| Change | Delta |      % | Wall clock samples | Caller                                                                        | Location                                                   |
| -----: | ----: | -----: | -----------------: | ----------------------------------------------------------------------------- | ---------------------------------------------------------- |
| -22.2% |    -2 | 100.0% |              9 → 7 | `generate$default(FunctionCodegen, ReifiedTypeParametersUsages, int, Object)` | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen` |

##### `generateMethod(IrFunction, SourceMapper)` (`org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen`)

| Change | Delta |      % | Wall clock samples | Caller       | Location                                                |
| -----: | ----: | -----: | -----------------: | ------------ | ------------------------------------------------------- |
| -18.2% |    -2 | 100.0% |             11 → 9 | `generate()` | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen` |

##### `generateMethodNode(IrFunction)` (`org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen`)

| Change | Delta |             % | Wall clock samples | Caller                                      | Location                                                             |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------- | -------------------------------------------------------------------- |
| -22.2% |    -2 |        100.0% |              9 → 7 | `generateMethod(IrFunction, SourceMapper)`  | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen`              |
| -50.0% |    -1 | 22.2% → 14.3% |              2 → 1 | `compileInlineFunction(JvmMethodSignature)` | `org.jetbrains.kotlin.backend.jvm.codegen.IrSourceCompilerForInline` |

##### `isSubtypeOf(TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

| Change | Delta |              % | Wall clock samples | Caller                                                                                                                              | Location                                                                                                           |
| -----: | ----: | -------------: | -----------------: | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| -50.0% |    -1 | 66.7% → 100.0% |              2 → 1 | `runIsSubtypeOf$isSubtypeOf(ConstraintInjector$TypeCheckerStateForConstraintInjector, KotlinTypeMarker, boolean, KotlinTypeMarker)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |

##### `runIsSubtypeOf$default(ConstraintInjector$TypeCheckerStateForConstraintInjector, KotlinTypeMarker, KotlinTypeMarker, boolean, boolean, int, Object)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                                                           | Location                                                                     |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `addSubTypeConstraintAndIncorporateIt(ConstraintInjector$Context, ConstraintInjector$TypeCheckerStateForConstraintInjector, KotlinTypeMarker, KotlinTypeMarker)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `transform(FirTransformer, Object)` (`org.jetbrains.kotlin.fir.expressions.FirFunctionCall`)

|  Change | Delta |             % | Wall clock samples | Caller                                                            | Location                                                     |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 |   5.9% → 0.0% |              1 → 0 | `transformCondition(FirTransformer, Object)`                      | `org.jetbrains.kotlin.fir.expressions.impl.FirWhileLoopImpl` |
| +100.0% |    +1 |  5.9% → 13.3% |              1 → 2 | `transformInplace(List, FirTransformer, Object)`                  | `org.jetbrains.kotlin.fir.visitors.FirTransformerUtilKt`     |
|  +20.0% |    +1 | 29.4% → 40.0% |              5 → 6 | `transformSingle(FirElement, FirTransformer, Object)`             | `org.jetbrains.kotlin.fir.visitors.FirTransformerUtilKt`     |
|  -33.3% |    -1 | 17.6% → 13.3% |              3 → 2 | `transformStatementsIndexed(FirBlock, FirTransformer, Function1)` | `org.jetbrains.kotlin.fir.expressions.FirExpressionUtilKt`   |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`libsystem_pthread.dylib`)

| Change | Delta |     % | Wall clock samples | Callee                | Location       |
| -----: | ----: | ----: | -----------------: | --------------------- | -------------- |
|  +2.0% |   +45 | 95.8% |      2,205 → 2,250 | `thread_native_entry` | `libjvm.dylib` |
|  +2.1% |    +2 |  4.2% |            96 → 98 | `apple_main`          | `libjli.dylib` |

##### `thread_start` (`libsystem_pthread.dylib`)

| Change | Delta |      % | Wall clock samples | Callee           | Location                  |
| -----: | ----: | -----: | -----------------: | ---------------- | ------------------------- |
|  +2.0% |   +47 | 100.0% |      2,302 → 2,349 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                          | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------- | -------------- |
|  +2.1% |   +19 |         41.3% |          911 → 930 | `WorkerThread::run`             | `libjvm.dylib` |
|  +4.3% |   +12 | 12.8% → 13.1% |          282 → 294 | `ConcurrentGCThread::run`       | `libjvm.dylib` |
|  +1.2% |   +10 | 37.2% → 36.9% |          820 → 830 | `JavaThread::thread_main_inner` | `libjvm.dylib` |
|  +2.1% |    +2 |          4.4% |            96 → 98 | `VMThread::run`                 | `libjvm.dylib` |
|  +2.1% |    +2 |          4.4% |            96 → 98 | `WatcherThread::run`            | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee             | Location       |
| -----: | ----: | -----: | -----------------: | ------------------ | -------------- |
|  +2.0% |   +45 | 100.0% |      2,205 → 2,250 | `Thread::call_run` | `libjvm.dylib` |

##### `PlatformMonitor::wait` (`libjvm.dylib`)

| Change | Delta |              % | Wall clock samples | Callee               | Location                  |
| -----: | ----: | -------------: | -----------------: | -------------------- | ------------------------- |
|  +3.3% |   +34 | 100.0% → 99.6% |      1,018 → 1,052 | `__psynch_cvwait`    | `libsystem_kernel.dylib`  |
|    new |    +4 |    0.0% → 0.4% |              0 → 4 | `_pthread_cond_wait` | `libsystem_pthread.dylib` |

##### `Monitor::wait_without_safepoint_check` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                  | Location       |
| -----: | ----: | -----: | -----------------: | ----------------------- | -------------- |
|  +3.2% |   +24 | 100.0% |          753 → 777 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `WorkerThread::run` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                            | Location                 |
| -----: | ----: | ------------: | -----------------: | --------------------------------- | ------------------------ |
|  +2.4% |   +22 | 98.6% → 98.9% |          898 → 920 | `semaphore_wait_trap`             | `libsystem_kernel.dylib` |
| -60.0% |    -3 |   0.5% → 0.2% |              5 → 2 | `G1RebuildRSAndScrubTask::work`   | `libjvm.dylib`           |
|    new |    +1 |   0.0% → 0.1% |              0 → 1 | `G1ClearBitMapTask::work`         | `libjvm.dylib`           |
| -14.3% |    -1 |   0.8% → 0.6% |              7 → 6 | `G1EvacuateRegionsBaseTask::work` | `libjvm.dylib`           |

##### `Monitor::wait` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                  | Location       |
| -----: | ----: | -----: | -----------------: | ----------------------- | -------------- |
|  +5.3% |   +14 | 100.0% |          265 → 279 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `ConcurrentGCThread::run` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                                  | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------------------------- | -------------- |
|  +8.9% |    +8 | 31.9% → 33.3% |            90 → 98 | `G1ConcurrentRefineThread::run_service` | `libjvm.dylib` |
|  +2.1% |    +2 | 34.0% → 33.3% |            96 → 98 | `G1ConcurrentMarkThread::run_service`   | `libjvm.dylib` |
|  +2.1% |    +2 | 34.0% → 33.3% |            96 → 98 | `G1ServiceThread::run_service`          | `libjvm.dylib` |

##### `CompileQueue::get` (`libjvm.dylib`)

| Change | Delta |     % | Wall clock samples | Callee          | Location       |
| -----: | ----: | ----: | -----------------: | --------------- | -------------- |
|  +6.6% |   +11 | 99.4% |          166 → 177 | `Monitor::wait` | `libjvm.dylib` |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                                                   | Location       |
| -----: | ----: | ------------: | -----------------: | -------------------------------------------------------- | -------------- |
|  +2.1% |    +2 | 11.7% → 11.8% |            96 → 98 | `JvmtiAgentThread::start_function_wrapper`               | `libjvm.dylib` |
|  +2.1% |    +2 | 11.7% → 11.8% |            96 → 98 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `libjvm.dylib` |
|  +2.1% |    +2 | 11.6% → 11.7% |            95 → 97 | `NotificationThread::notification_thread_entry`          | `libjvm.dylib` |
|  +2.1% |    +2 | 11.7% → 11.8% |            96 → 98 | `ServiceThread::service_thread_entry`                    | `libjvm.dylib` |
|  +2.1% |    +2 | 11.7% → 11.8% |            96 → 98 | `signal_thread_entry`                                    | `libjvm.dylib` |

##### `G1ConcurrentRefineThread::run_service` (`libjvm.dylib`)

| Change | Delta |              % | Wall clock samples | Callee                                                        | Location       |
| -----: | ----: | -------------: | -----------------: | ------------------------------------------------------------- | -------------- |
|  +7.8% |    +7 | 100.0% → 99.0% |            90 → 97 | `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` | `libjvm.dylib` |
|    new |    +1 |    0.0% → 1.0% |              0 → 1 | `SuspendibleThreadSet::join`                                  | `libjvm.dylib` |

##### `_pthread_mutex_firstfit_lock_slow` (`libsystem_pthread.dylib`)

|  Change | Delta |      % | Wall clock samples | Callee               | Location                 |
| ------: | ----: | -----: | -----------------: | -------------------- | ------------------------ |
| +200.0% |    +8 | 100.0% |             4 → 12 | `__psynch_mutexwait` | `libsystem_kernel.dylib` |

##### `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                                  | Location       |
| -----: | ----: | -----: | -----------------: | --------------------------------------- | -------------- |
|  +7.8% |    +7 | 100.0% |            90 → 97 | `Monitor::wait_without_safepoint_check` | `libjvm.dylib` |

##### `getValue()` (`kotlin.SynchronizedLazyImpl`)

| Change | Delta |            % | Wall clock samples | Callee     | Location                                                                                    |
| -----: | ----: | -----------: | -----------------: | ---------- | ------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `invoke()` | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$$Lambda.0x0000007001752950`                  |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `invoke()` | `org.jetbrains.kotlin.cli.common.CLICompiler$$Lambda.0x000000700100a000`                    |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `invoke()` | `org.jetbrains.kotlin.fir.backend.Fir2IrTypeConverter$$Lambda.0x0000007001783258`           |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `invoke()` | `org.jetbrains.kotlin.fir.deserialization.PackagePartsCacheData$$Lambda.0x00000070015d9598` |
|    new |    +1 | 0.0% → 16.7% |              0 → 1 | `invoke()` | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass$$Lambda.0x000000700160fb50`        |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                        | Location       |
| -----: | ----: | ------------: | -----------------: | ----------------------------- | -------------- |
| +23.5% |    +4 | 41.5% → 45.7% |            17 → 21 | `Compilation::emit_lir`       | `libjvm.dylib` |
| +37.5% |    +3 | 19.5% → 23.9% |             8 → 11 | `Compilation::emit_code_body` | `libjvm.dylib` |
| -12.5% |    -2 | 39.0% → 30.4% |            16 → 14 | `Compilation::build_hir`      | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                      | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------- | -------------- |
| +100.0% |    +2 | 66.7% → 50.0% |              2 → 4 | `PhaseIdealLoop::build_loop_late_post_work` | `libjvm.dylib` |
|     new |    +1 |  0.0% → 12.5% |              0 → 1 | `MultiNode::is_CFG`                         | `libjvm.dylib` |

##### `Chunk::chop` (`libjvm.dylib`)

| Change | Delta |            % | Wall clock samples | Callee                           | Location                  |
| -----: | ----: | -----------: | -----------------: | -------------------------------- | ------------------------- |
|    new |    +2 | 0.0% → 50.0% |              0 → 2 | `ThreadCritical::ThreadCritical` | `libjvm.dylib`            |
|    new |    +1 | 0.0% → 25.0% |              0 → 1 | `free_medium`                    | `libsystem_malloc.dylib`  |
|    new |    +1 | 0.0% → 25.0% |              0 → 1 | `pthread_mutex_unlock`           | `libsystem_pthread.dylib` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee        | Location       |
| ------: | ----: | -----------: | -----------------: | ------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `stub:memcmp` | `libjvm.dylib` |

##### `JLI_Launch` (`libjli.dylib`)

| Change | Delta |     % | Wall clock samples | Callee                       | Location       |
| -----: | ----: | ----: | -----------------: | ---------------------------- | -------------- |
|  +2.1% |    +2 | 50.0% |            96 → 98 | `ContinueInNewThread`        | `libjli.dylib` |
|  +2.1% |    +2 | 50.0% |            96 → 98 | `CreateExecutionEnvironment` | `libjli.dylib` |

##### `SharedRuntime::resolve_helper` (`libjvm.dylib`)

|  Change | Delta |      % | Wall clock samples | Callee                              | Location       |
| ------: | ----: | -----: | -----------------: | ----------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |              1 → 5 | `SharedRuntime::resolve_sub_helper` | `libjvm.dylib` |

##### `SharedRuntime::resolve_sub_helper` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                       | Location       |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------- | -------------- |
|     new |    +2 |  0.0% → 40.0% |              0 → 2 | `SharedRuntime::find_callee_info_helper`     | `libjvm.dylib` |
|     new |    +2 |  0.0% → 40.0% |              0 → 2 | `SharedRuntime::resolve_sub_helper_internal` | `libjvm.dylib` |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `InlineCacheBuffer::refill_ic_stubs`         | `libjvm.dylib` |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `vframeStream::vframeStream`                 | `libjvm.dylib` |

##### `_pthread_cond_wait` (`libsystem_pthread.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                              | Location                  |
| -----: | ----: | ------------: | -----------------: | ----------------------------------- | ------------------------- |
|    new |    +4 | 0.0% → 100.0% |              0 → 4 | `_pthread_mutex_firstfit_lock_slow` | `libsystem_pthread.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

| Change | Delta |              % | Wall clock samples | Callee                        | Location       |
| -----: | ----: | -------------: | -----------------: | ----------------------------- | -------------- |
| +42.9% |    +3 | 100.0% → 83.3% |             7 → 10 | `PhaseIterGVN::transform_old` | `libjvm.dylib` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                       | Location       |
| -----: | ----: | ------------: | -----------------: | ---------------------------- | -------------- |
| +50.0% |    +2 | 23.5% → 28.6% |              4 → 6 | `BlockList::iterate_forward` | `libjvm.dylib` |
| +15.4% |    +2 | 76.5% → 71.4% |            13 → 15 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                 | Location       |
| ------: | ----: | ------------: | -----------------: | -------------------------------------- | -------------- |
|  -23.1% |    -3 | 37.1% → 25.6% |            13 → 10 | `Compile::optimize_loops`              | `libjvm.dylib` |
| +300.0% |    +3 |  2.9% → 10.3% |              1 → 4 | `ConnectionGraph::do_analysis`         | `libjvm.dylib` |
|  +22.2% |    +2 | 25.7% → 28.2% |             9 → 11 | `PhaseIdealLoop::optimize`             | `libjvm.dylib` |
|  +40.0% |    +2 | 14.3% → 17.9% |              5 → 7 | `PhaseIterGVN::optimize`               | `libjvm.dylib` |
| removed |    -2 |   5.7% → 0.0% |              2 → 0 | `PhaseRenumberLive::PhaseRenumberLive` | `libjvm.dylib` |

##### `IntervalWalker::walk_to` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                               | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------ | -------------- |
|  +40.0% |    +2 | 83.3% → 70.0% |              5 → 7 | `LinearScanWalker::activate_current` | `libjvm.dylib` |
| +100.0% |    +1 | 16.7% → 20.0% |              1 → 2 | `IntervalWalker::walk_to`            | `libjvm.dylib` |

##### `BlockList::iterate_backward` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                       | Location       |
| -----: | ----: | ------------: | -----------------: | ---------------------------- | -------------- |
|    new |    +3 | 0.0% → 100.0% |              0 → 3 | `UseCountComputer::block_do` | `libjvm.dylib` |

##### `Compilation::emit_code_body` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                                | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------- | -------------- |
| +50.0% |    +2 | 50.0% → 54.5% |              4 → 6 | `LIR_Assembler::emit_code`            | `libjvm.dylib` |
|    new |    +1 |   0.0% → 9.1% |              0 → 1 | `CodeBuffer::initialize_section_size` | `libjvm.dylib` |

##### `ConnectionGraph::do_analysis` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Callee                                          | Location       |
| ------: | ----: | -------------: | -----------------: | ----------------------------------------------- | -------------- |
| +200.0% |    +2 | 100.0% → 75.0% |              1 → 3 | `ConnectionGraph::compute_escape`               | `libjvm.dylib` |
|     new |    +1 |   0.0% → 25.0% |              0 → 1 | `ConnectionGraph::add_node_to_connection_graph` | `libjvm.dylib` |

##### `LIRGenerator::do_ProfileInvoke` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                    | Location       |
| -----: | ----: | ------------: | -----------------: | ------------------------- | -------------- |
|    new |    +3 | 0.0% → 100.0% |              0 → 3 | `LIRGenerator::state_for` | `libjvm.dylib` |

##### `LinearScan::allocate_registers` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                    | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------- | -------------- |
| +50.0% |    +3 | 100.0% |              6 → 9 | `IntervalWalker::walk_to` | `libjvm.dylib` |

##### `PhaseChaitin::Simplify` (`libjvm.dylib`)

| Change | Delta |            % | Wall clock samples | Callee                               | Location       |
| -----: | ----: | -----------: | -----------------: | ------------------------------------ | -------------- |
|    new |    +1 | 0.0% → 33.3% |              0 → 1 | `IndexSetIterator::advance_and_next` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 33.3% |              0 → 1 | `PhaseIFG::remove_node`              | `libjvm.dylib` |

##### `PhaseGVN::transform_no_reclaim` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                   | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------ | -------------- |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `CheckCastPPNode::Value` | `libjvm.dylib` |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `MulINode::Opcode`       | `libjvm.dylib` |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `PhiNode::Ideal`         | `libjvm.dylib` |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `PhiNode::Identity`      | `libjvm.dylib` |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `StoreNode::Ideal`       | `libjvm.dylib` |

##### `PhaseIterGVN::transform_old` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                       | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | -------------- |
| +200.0% |    +2 | 14.3% → 30.0% |              1 → 3 | `PhaseIterGVN::subsume_node` | `libjvm.dylib` |
|     new |    +1 |  0.0% → 10.0% |              0 → 1 | `AddNode::Value`             | `libjvm.dylib` |
|     new |    +1 |  0.0% → 10.0% |              0 → 1 | `ConvI2LNode::Value`         | `libjvm.dylib` |
|     new |    +1 |  0.0% → 10.0% |              0 → 1 | `IfNode::dominated_by`       | `libjvm.dylib` |
|     new |    +1 |  0.0% → 10.0% |              0 → 1 | `LoadNode::Ideal`            | `libjvm.dylib` |

##### `Type::hashcons` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee         | Location       |
| -----: | ----: | ------------: | -----------------: | -------------- | -------------- |
|    new |    +4 | 0.0% → 100.0% |              0 → 4 | `Dict::Insert` | `libjvm.dylib` |

##### `BlockList::iterate_forward` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                   | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------ | -------------- |
| +50.0% |    +2 | 100.0% |              4 → 6 | `LIRGenerator::block_do` | `libjvm.dylib` |

##### `CompileBroker::create_compile_task` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee             | Location                 |
| -----: | ----: | ------------: | -----------------: | ------------------ | ------------------------ |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `__psynch_cvbroad` | `libsystem_kernel.dylib` |

##### `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

| Change | Delta |      % | Wall clock samples | Callee                                                                               | Location                                                               |
| -----: | ----: | -----: | -----------------: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| +83.3% |    +5 | 100.0% |             6 → 11 | `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % | Wall clock samples | Callee                                                                | Location                                     |
| -----: | ----: | -----: | -----------------: | --------------------------------------------------------------------- | -------------------------------------------- |
|  +7.1% |    +5 | 100.0% |            70 → 75 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |              % | Wall clock samples | Callee                                                         | Location                                                |
| -----: | ----: | -------------: | -----------------: | -------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.7% |    +4 | 100.0% → 98.7% |            70 → 74 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|    new |    +1 |    0.0% → 1.3% |              0 → 1 | `getDefaultPerformanceManager()`                               | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |             % | Wall clock samples | Callee                                                 | Location                                                |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------ | ------------------------------------------------------- |
|  +6.8% |    +5 | 98.6% → 98.7% |            73 → 78 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % | Wall clock samples | Callee                                         | Location                                      |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------- | --------------------------------------------- |
|  +6.8% |    +5 | 100.0% |            73 → 78 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |             % | Wall clock samples | Callee                                                          | Location                                      |
| -----: | ----: | ------------: | -----------------: | --------------------------------------------------------------- | --------------------------------------------- |
|  +7.1% |    +5 | 97.2% → 97.4% |            70 → 75 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % | Wall clock samples | Callee                                                   | Location                                      |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------- | --------------------------------------------- |
|  +6.8% |    +5 | 100.0% |            73 → 78 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                               | Location                                                                |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
|   +6.9% |    +5 | 98.6% → 98.7% |            72 → 77 | `exec(MessageCollector, Services, CommonCompilerArguments)`                          | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|     new |    +1 |   0.0% → 1.3% |              0 → 1 | `loadClass(String)`                                                                  | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                |
| removed |    -1 |   1.4% → 0.0% |              1 → 0 | `parseCommandLineArguments$default(List, CommonToolArguments, boolean, int, Object)` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % | Wall clock samples | Callee                                                                 | Location                                     |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------------------------------- | -------------------------------------------- |
|  +7.1% |    +5 | 100.0% |            70 → 75 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `main(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

| Change | Delta |      % | Wall clock samples | Callee          | Location                                    |
| -----: | ----: | -----: | -----------------: | --------------- | ------------------------------------------- |
|  +5.6% |    +5 | 100.0% |            90 → 95 | `run(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

| Change | Delta |              % | Wall clock samples | Callee                                                                                                      | Location                                                           |
| -----: | ----: | -------------: | -----------------: | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| +50.0% |    +3 | 100.0% → 81.8% |              6 → 9 | `handleLevel(CandidateCollector, CandidateFactory, CallInfo, ExplicitReceiverKind, TowerGroup, TowerLevel)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelHandler`   |
|    new |    +2 |   0.0% → 18.2% |              0 → 2 | `requestGroup(TowerGroup, Continuation)`                                                                    | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

| Change | Delta |             % | Wall clock samples | Callee                     | Location                   |
| -----: | ----: | ------------: | -----------------: | -------------------------- | -------------------------- |
|  +6.7% |    +5 | 83.3% → 84.2% |            75 → 80 | `invoke(Object, Object[])` | `java.lang.reflect.Method` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.declarations.FirNamedFunction`)

| Change | Delta |              % | Wall clock samples | Callee                                         | Location                                                                                        |
| -----: | ----: | -------------: | -----------------: | ---------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|    new |    +3 |   0.0% → 27.3% |              0 → 3 | `visitNamedFunction(FirNamedFunction, Object)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.DeclarationCheckersDiagnosticComponent` |
| +28.6% |    +2 | 100.0% → 81.8% |              7 → 9 | `visitNamedFunction(FirNamedFunction, Object)` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`               |
|    new |    +2 |   0.0% → 18.2% |              0 → 2 | `visitNamedFunction(FirNamedFunction, Object)` | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                                |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.declarations.IrClass`)

| Change | Delta |            % | Wall clock samples | Callee                        | Location                                                    |
| -----: | ----: | -----------: | -----------------: | ----------------------------- | ----------------------------------------------------------- |
|    new |    +2 | 0.0% → 40.0% |              0 → 2 | `visitClass(IrClass, Object)` | `org.jetbrains.kotlin.backend.common.BodyLoweringVisitor`   |
|    new |    +1 | 0.0% → 20.0% |              0 → 1 | `visitClass(IrClass, Object)` | `org.jetbrains.kotlin.ir.visitors.IrElementTransformerVoid` |
|    new |    +1 | 0.0% → 20.0% |              0 → 1 | `visitClass(IrClass, Object)` | `org.jetbrains.kotlin.ir.visitors.IrTransformer`            |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|  Change | Delta |              % | Wall clock samples | Callee                                                                                             | Location                                                |
| ------: | ----: | -------------: | -----------------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|   +6.8% |    +5 | 98.7% → 100.0% |            74 → 79 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
| removed |    -1 |    1.3% → 0.0% |              1 → 0 | `setupIdeaStandaloneExecution()`                                                                   | `org.jetbrains.kotlin.cli.jvm.compiler.CompatKt`        |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % | Wall clock samples | Callee                                                                                                                                        | Location                                                |
| -----: | ----: | -----: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.7% |    +4 | 100.0% |            70 → 74 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % | Wall clock samples | Callee                                                                                              | Location                                                |
| -----: | ----: | -----: | -----------------: | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.7% |    +4 | 100.0% |            70 → 74 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % | Wall clock samples | Callee                                         | Location                                                |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------- | ------------------------------------------------------- |
|  +5.7% |    +4 | 100.0% |            70 → 74 | `runPhasedPipeline(ArgumentsPipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

| Change | Delta |      % | Wall clock samples | Callee                                                     | Location                                                |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------------------- |
|  +5.7% |    +4 | 100.0% |            70 → 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|  Change | Delta |           % | Wall clock samples | Callee                                                               | Location                                                         |
| ------: | ----: | ----------: | -----------------: | -------------------------------------------------------------------- | ---------------------------------------------------------------- |
|   +5.7% |    +4 |      100.0% |            70 → 74 | `phaseBody(LoggingContext, Object)`                                  | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
| +100.0% |    +2 | 2.9% → 5.4% |              2 → 4 | `phaseBody(LoggingContext, Object)`                                  | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|  -50.0% |    -1 | 2.9% → 1.4% |              2 → 1 | `phaseBody(LoggingContext, Object)`                                  | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |
| removed |    -1 | 1.4% → 0.0% |              1 → 0 | `runAfter(PhaseConfig, PhaserState, LoggingContext, Object, Object)` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`          |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee             | Location       |
| -----: | ----: | -----: | -----------------: | ------------------ | -------------- |
| -10.4% |   -13 | 100.0% |          125 → 112 | `Compile::Compile` | `libjvm.dylib` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                            | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------------------- | -------------- |
| -46.7% |    -7 | 20.8% → 13.6% |             15 → 8 | `Matcher::match`                  | `libjvm.dylib` |
| -40.0% |    -4 | 13.9% → 10.2% |             10 → 6 | `PhaseOutput::Output`             | `libjvm.dylib` |
| -33.3% |    -3 | 12.5% → 10.2% |              9 → 6 | `PhaseCFG::do_global_code_motion` | `libjvm.dylib` |
| -66.7% |    -2 |   4.2% → 1.7% |              3 → 1 | `PhaseOutput::install_code`       | `libjvm.dylib` |
|    new |    +1 |   0.0% → 1.7% |              0 → 1 | `Arena::~Arena`                   | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                       | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | -------------- |
|  -18.1% |   -13 | 57.6% → 52.7% |            72 → 59 | `Compile::Code_Gen`          | `libjvm.dylib` |
|  +11.4% |    +4 | 28.0% → 34.8% |            35 → 39 | `Compile::Optimize`          | `libjvm.dylib` |
|  -20.0% |    -3 | 12.0% → 10.7% |            15 → 12 | `ParseGenerator::generate`   | `libjvm.dylib` |
|     new |    +1 |   0.0% → 0.9% |              0 → 1 | `CallGenerator::for_inline`  | `libjvm.dylib` |
| removed |    -1 |   0.8% → 0.0% |              1 → 0 | `Compile::build_start_state` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                       | Location       |
| -----: | ----: | ------------: | -----------------: | ---------------------------- | -------------- |
| -10.4% |   -13 | 71.8% → 68.7% |          125 → 112 | `C2Compiler::compile_method` | `libjvm.dylib` |
|  +2.0% |    +1 | 28.2% → 30.7% |            49 → 50 | `Compiler::compile_method`   | `libjvm.dylib` |
|    new |    +1 |   0.0% → 0.6% |              0 → 1 | `ciEnv::ciEnv`               | `libjvm.dylib` |

##### `Matcher::match` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                 | Location       |
| ------: | ----: | ------------: | -----------------: | ---------------------- | -------------- |
|  -80.0% |    -4 | 33.3% → 12.5% |              5 → 1 | `Matcher::find_shared` | `libjvm.dylib` |
|  -44.4% |    -4 | 60.0% → 62.5% |              9 → 5 | `Matcher::xform`       | `libjvm.dylib` |
| removed |    -1 |   6.7% → 0.0% |              1 → 0 | `AddINode::Opcode`     | `libjvm.dylib` |
|     new |    +1 |  0.0% → 12.5% |              0 → 1 | `Arena::contains`      | `libjvm.dylib` |
|     new |    +1 |  0.0% → 12.5% |              0 → 1 | `Arena::move_contents` | `libjvm.dylib` |

##### `ciEnv::register_method` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Callee                                      | Location       |
| ------: | ----: | -------------: | -----------------: | ------------------------------------------- | -------------- |
|  -66.7% |    -6 | 90.0% → 100.0% |              9 → 3 | `nmethod::new_nmethod`                      | `libjvm.dylib` |
| removed |    -1 |   10.0% → 0.0% |              1 → 0 | `ciEnv::validate_compile_task_dependencies` | `libjvm.dylib` |

##### `nmethod::new_nmethod` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------- | -------------- |
|  -75.0% |    -3 | 44.4% → 33.3% |              4 → 1 | `nmethod::nmethod`                    | `libjvm.dylib` |
| removed |    -2 |  22.2% → 0.0% |              2 → 0 | `CodeBuffer::finalize_oop_references` | `libjvm.dylib` |
| removed |    -1 |  11.1% → 0.0% |              1 → 0 | `Klass::is_klass`                     | `libjvm.dylib` |

##### `Matcher::match_tree` (`libjvm.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                | Location       |
| -----: | ----: | ------------: | -----------------: | --------------------- | -------------- |
| -75.0% |    -3 | 57.1% → 50.0% |              4 → 1 | `Matcher::Label_Root` | `libjvm.dylib` |
| -50.0% |    -1 | 28.6% → 50.0% |              2 → 1 | `Matcher::ReduceInst` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_early` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee                           | Location       |
| ------: | ----: | -----------: | -----------------: | -------------------------------- | -------------- |
| removed |    -1 | 20.0% → 0.0% |              1 → 0 | `PhaseIdealLoop::get_early_ctrl` | `libjvm.dylib` |

##### `PredictedCallGenerator::generate` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Callee                             | Location       |
| ------: | ----: | -------------: | -----------------: | ---------------------------------- | -------------- |
|  -50.0% |    -6 | 100.0% → 85.7% |             12 → 6 | `ParseGenerator::generate`         | `libjvm.dylib` |
| removed |    -1 |    8.3% → 0.0% |              1 → 0 | `GraphKit::subtype_check_receiver` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 14.3% |              0 → 1 | `PhaseGVN::transform_no_reclaim`   | `libjvm.dylib` |

##### `completeCall(FirExpression, ResolutionMode, boolean)` (`org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                                                       | Location                                                                           |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
|  -42.9% |    -3 | 70.0% → 80.0% |              7 → 4 | `runCompletionForCall(Candidate, ConstraintSystemCompletionMode, FirExpression, ConeKotlinType, PostponedArgumentsAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`                      |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `addConstraintFromExpectedType(Candidate, ConeKotlinType, ResolutionMode)`                                                   | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`                      |
| removed |    -1 |  10.0% → 0.0% |              1 → 0 | `computeCompletionMode(Candidate, InferenceComponents, ResolutionMode, ConeKotlinType)`                                      | `org.jetbrains.kotlin.fir.resolve.inference.CompletionModeCalculatorKt`            |
| removed |    -1 |  10.0% → 0.0% |              1 → 0 | `replaceLambdaArgumentEffects(FirFunctionCall, FirSession)`                                                                  | `org.jetbrains.kotlin.fir.resolve.transformers.LambdaArgumentEffectsTransformerKt` |
| removed |    -1 |  10.0% → 0.0% |              1 → 0 | `transformSingle(FirElement, FirTransformer, Object)`                                                                        | `org.jetbrains.kotlin.fir.visitors.FirTransformerUtilKt`                           |

##### `LinearScan::build_intervals` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee                           | Location       |
| ------: | ----: | -----------: | -----------------: | -------------------------------- | -------------- |
| removed |    -1 | 25.0% → 0.0% |              1 → 0 | `LIR_OpVisitState::visit`        | `libjvm.dylib` |
| removed |    -1 | 25.0% → 0.0% |              1 → 0 | `LinearScan::add_register_hints` | `libjvm.dylib` |

##### `Matcher::find_shared` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee             | Location       |
| ------: | ----: | -----------: | -----------------: | ------------------ | -------------- |
| removed |    -1 | 20.0% → 0.0% |              1 → 0 | `PhiNode::Opcode`  | `libjvm.dylib` |
| removed |    -1 | 20.0% → 0.0% |              1 → 0 | `ProjNode::Opcode` | `libjvm.dylib` |

##### `Matcher::xform` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                | Location       |
| ------: | ----: | ------------: | -----------------: | --------------------- | -------------- |
|  -71.4% |    -5 | 77.8% → 40.0% |              7 → 2 | `Matcher::match_tree` | `libjvm.dylib` |
| removed |    -1 |  11.1% → 0.0% |              1 → 0 | `Arena::contains`     | `libjvm.dylib` |
|     new |    +1 |  0.0% → 20.0% |              0 → 1 | `RegionNode::size_of` | `libjvm.dylib` |

##### `Parse::do_call` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                                | Location       |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------- | -------------- |
|  -41.7% |    -5 | 92.3% → 77.8% |             12 → 7 | `PredictedCallGenerator::generate`                    | `libjvm.dylib` |
| removed |    -2 |  15.4% → 0.0% |              2 → 0 | `GraphKit::cast_not_null`                             | `libjvm.dylib` |
|  +50.0% |    +1 | 15.4% → 33.3% |              2 → 3 | `Compile::call_generator`                             | `libjvm.dylib` |
| removed |    -1 |   7.7% → 0.0% |              1 → 0 | `GraphKit::record_profiled_arguments_for_speculation` | `libjvm.dylib` |
|     new |    +1 |  0.0% → 11.1% |              0 → 1 | `LibraryIntrinsic::generate`                          | `libjvm.dylib` |

##### `PhaseCFG::global_code_motion` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                              | Location       |
| ------: | ----: | ------------: | -----------------: | ----------------------------------- | -------------- |
|     new |    +2 |  0.0% → 40.0% |              0 → 2 | `PhaseCFG::partial_latency_of_defs` | `libjvm.dylib` |
|  -50.0% |    -2 | 44.4% → 40.0% |              4 → 2 | `PhaseCFG::schedule_late`           | `libjvm.dylib` |
| removed |    -1 |  11.1% → 0.0% |              1 → 0 | `CProjNode::is_block_proj`          | `libjvm.dylib` |
| removed |    -1 |  11.1% → 0.0% |              1 → 0 | `Node_Backward_Iterator::next`      | `libjvm.dylib` |
| removed |    -1 |  11.1% → 0.0% |              1 → 0 | `PhaseCFG::implicit_null_check`     | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                               | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------------------ | -------------- |
| -19.0% |    -4 | 100.0% |            21 → 17 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                      | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------- | -------------- |
| removed |    -5 |  23.8% → 0.0% |              5 → 0 | `PhaseIdealLoop::build_loop_early`          | `libjvm.dylib` |
| +166.7% |    +5 | 14.3% → 47.1% |              3 → 8 | `PhaseIdealLoop::build_loop_late`           | `libjvm.dylib` |
| removed |    -1 |   4.8% → 0.0% |              1 → 0 | `IdealLoopTree::iteration_split`            | `libjvm.dylib` |
|  -50.0% |    -1 |   9.5% → 5.9% |              2 → 1 | `PhaseIdealLoop::build_loop_tree`           | `libjvm.dylib` |
| removed |    -1 |   4.8% → 0.0% |              1 → 0 | `PhaseIdealLoop::try_move_store_after_loop` | `libjvm.dylib` |

##### `PhaseOutput::Output` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                  | Location       |
| ------: | ----: | ------------: | -----------------: | --------------------------------------- | -------------- |
|  -66.7% |    -2 | 30.0% → 16.7% |              3 → 1 | `PhaseOutput::BuildOopMaps`             | `libjvm.dylib` |
| +200.0% |    +2 | 10.0% → 50.0% |              1 → 3 | `PhaseOutput::fill_buffer`              | `libjvm.dylib` |
| removed |    -1 |  10.0% → 0.0% |              1 → 0 | `PhaseOutput::init_buffer`              | `libjvm.dylib` |
| removed |    -1 |  10.0% → 0.0% |              1 → 0 | `PhaseOutput::init_scratch_buffer_blob` | `libjvm.dylib` |
| removed |    -1 |  10.0% → 0.0% |              1 → 0 | `PhaseOutput::shorten_branches`         | `libjvm.dylib` |

##### `InterpreterRuntime::resolve_from_cache` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                      | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------- | -------------- |
|  -60.0% |    -3 | 83.3% → 66.7% |              5 → 2 | `InterpreterRuntime::resolve_invoke`        | `libjvm.dylib` |
|     new |    +1 |  0.0% → 33.3% |              0 → 1 | `InterpreterRuntime::resolve_get_put`       | `libjvm.dylib` |
| removed |    -1 |  16.7% → 0.0% |              1 → 0 | `InterpreterRuntime::resolve_invokedynamic` | `libjvm.dylib` |

##### `InterpreterRuntime::resolve_invoke` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Callee                           | Location       |
| ------: | ----: | -------------: | -----------------: | -------------------------------- | -------------- |
|  -50.0% |    -2 | 80.0% → 100.0% |              4 → 2 | `LinkResolver::resolve_invoke`   | `libjvm.dylib` |
| removed |    -1 |   20.0% → 0.0% |              1 → 0 | `Bytecode_member_ref::signature` | `libjvm.dylib` |

##### `Parse::Parse` (`libjvm.dylib`)

|  Change | Delta |           % | Wall clock samples | Callee                    | Location       |
| ------: | ----: | ----------: | -----------------: | ------------------------- | -------------- |
|  -20.0% |    -3 |      100.0% |            15 → 12 | `Parse::do_all_blocks`    | `libjvm.dylib` |
| removed |    -1 | 6.7% → 0.0% |              1 → 0 | `Parse::create_entry_map` | `libjvm.dylib` |
| removed |    -1 | 6.7% → 0.0% |              1 → 0 | `Parse::do_exits`         | `libjvm.dylib` |

##### `Parse::do_all_blocks` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                | Location       |
| -----: | ----: | -----: | -----------------: | --------------------- | -------------- |
| -20.0% |    -3 | 100.0% |            15 → 12 | `Parse::do_one_block` | `libjvm.dylib` |

##### `Parse::do_one_block` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                   | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------ | -------------- |
|  -30.8% |    -4 | 86.7% → 75.0% |             13 → 9 | `Parse::do_call`         | `libjvm.dylib` |
| removed |    -1 |   6.7% → 0.0% |              1 → 0 | `Parse::do_exceptions`   | `libjvm.dylib` |
| +100.0% |    +1 |  6.7% → 16.7% |              1 → 2 | `Parse::do_field_access` | `libjvm.dylib` |
|  -33.3% |    -1 | 20.0% → 16.7% |              3 → 2 | `Parse::do_if`           | `libjvm.dylib` |
| +100.0% |    +1 |  6.7% → 16.7% |              1 → 2 | `Parse::do_one_bytecode` | `libjvm.dylib` |

##### `ParseGenerator::generate` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee         | Location       |
| -----: | ----: | -----: | -----------------: | -------------- | -------------- |
| -20.0% |    -3 | 100.0% |            15 → 12 | `Parse::Parse` | `libjvm.dylib` |

##### `break_stack_range` (`<unknown>`)

|  Change | Delta |            % | Wall clock samples | Callee                                                                                            | Location                                                    |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `enterScope(IrSymbol)`                                                                            | `org.jetbrains.kotlin.fir.backend.Fir2IrDeclarationStorage` |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `render(IrType, DumpIrTreeOptions)`                                                               | `org.jetbrains.kotlin.ir.util.RenderIrElementKt`            |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `toFirSourceElement$default(AbstractRawFirBuilder, Object, KtFakeSourceElementKind, int, Object)` | `org.jetbrains.kotlin.fir.builder.AbstractRawFirBuilder`    |

##### `nmethod::nmethod` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                              | Location                   |
| ------: | ----: | ------------: | -----------------: | ----------------------------------- | -------------------------- |
| removed |    -1 |  25.0% → 0.0% |              1 → 0 | `G1CollectedHeap::register_nmethod` | `libjvm.dylib`             |
| removed |    -1 |  25.0% → 0.0% |              1 → 0 | `nmethod::copy_scopes_data`         | `libjvm.dylib`             |
|     new |    +1 | 0.0% → 100.0% |              0 → 1 | `nmethod::finalize_relocations`     | `libjvm.dylib`             |
| removed |    -1 |  25.0% → 0.0% |              1 → 0 | `nmethod::fix_oop_relocations`      | `libjvm.dylib`             |
| removed |    -1 |  25.0% → 0.0% |              1 → 0 | `sys_icache_invalidate`             | `libsystem_platform.dylib` |

##### `os::malloc` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee                     | Location                 |
| ------: | ----: | -----------: | -----------------: | -------------------------- | ------------------------ |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `nanov2_allocate_outlined` | `libsystem_malloc.dylib` |

##### `AllocateHeap` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee       | Location       |
| ------: | ----: | ------------: | -----------------: | ------------ | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `os::malloc` | `libjvm.dylib` |

##### `CollectedHeap::array_allocate` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                   | Location       |
| -----: | ----: | -----: | -----------------: | ------------------------ | -------------- |
| -66.7% |    -2 | 100.0% |              3 → 1 | `MemAllocator::allocate` | `libjvm.dylib` |

##### `ComputeLinearScanOrder::ComputeLinearScanOrder` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                  | Location       |
| ------: | ----: | ------------: | -----------------: | --------------------------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `ComputeLinearScanOrder::compute_order` | `libjvm.dylib` |

##### `ComputeLinearScanOrder::compute_order` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee       | Location       |
| ------: | ----: | -----------: | -----------------: | ------------ | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `stub:bzero` | `libjvm.dylib` |

##### `ConstantPool::resolve_constant_at_impl` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee                                          | Location       |
| ------: | ----: | -----------: | -----------------: | ----------------------------------------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `StringTable::intern`                           | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `SystemDictionary::link_method_handle_constant` | `libjvm.dylib` |

##### `IR::compute_code` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                           | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------ | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `ComputeLinearScanOrder::ComputeLinearScanOrder` | `libjvm.dylib` |

##### `LinkResolver::linktime_resolve_virtual_method` (`libjvm.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                         | Location       |
| ------: | ----: | ------------: | -----------------: | ------------------------------ | -------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `LinkResolver::resolve_method` | `libjvm.dylib` |

##### `Compile::optimize_loops` (`libjvm.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                     | Location       |
| -----: | ----: | -----: | -----------------: | -------------------------- | -------------- |
| -23.1% |    -3 | 100.0% |            13 → 10 | `PhaseIdealLoop::optimize` | `libjvm.dylib` |

##### `GraphBuilder::try_inline` (`libjvm.dylib`)

| Change | Delta |              % | Wall clock samples | Callee                          | Location       |
| -----: | ----: | -------------: | -----------------: | ------------------------------- | -------------- |
| -28.6% |    -2 | 87.5% → 100.0% |              7 → 5 | `GraphBuilder::try_inline_full` | `libjvm.dylib` |

##### `GraphKit::uncommon_trap` (`libjvm.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee                        | Location       |
| ------: | ----: | -----------: | -----------------: | ----------------------------- | -------------- |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `GraphKit::kill_dead_locals`  | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `GraphKit::make_runtime_call` | `libjvm.dylib` |

##### `Matcher::Label_Root` (`libjvm.dylib`)

|  Change | Delta |              % | Wall clock samples | Callee                  | Location       |
| ------: | ----: | -------------: | -----------------: | ----------------------- | -------------- |
|  -50.0% |    -1 | 50.0% → 100.0% |              2 → 1 | `Matcher::Label_Root`   | `libjvm.dylib` |
| removed |    -1 |   25.0% → 0.0% |              1 → 0 | `ProjNode::bottom_type` | `libjvm.dylib` |
| removed |    -1 |   25.0% → 0.0% |              1 → 0 | `State::_sub_Op_CmpP`   | `libjvm.dylib` |

##### `complete(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |      % | Wall clock samples | Callee                                                                                                                                                                       | Location                                                               |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| -42.9% |    -3 | 100.0% |              7 → 4 | `runCompletion(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `runCompletion(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                                                        | Location                                                                                    |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| removed |    -2 |  28.6% → 0.0% |              2 → 0 | `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)`                           | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                      |
|  -25.0% |    -1 | 57.1% → 75.0% |              4 → 3 | `analyzeArgumentWithFixedParameterTypes(List, Function1)`                                                                     | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintSystemCompletionContext` |
| removed |    -1 |  14.3% → 0.0% |              1 → 0 | `extractTypeVariables(KotlinTypeMarker)`                                                                                      | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl`                |
|     new |    +1 |  0.0% → 25.0% |              0 → 1 | `findFirstVariableForFixation(ConstraintSystemCompletionContext, List, List, ConstraintSystemCompletionMode, ConeKotlinType)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                      |

##### `runCompletionForCall(Candidate, ConstraintSystemCompletionMode, FirExpression, ConeKotlinType, PostponedArgumentsAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`)

| Change | Delta |      % | Wall clock samples | Callee                                                                                                                                                                  | Location                                                               |
| -----: | ----: | -----: | -----------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| -42.9% |    -3 | 100.0% |              7 → 4 | `complete(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.declarations.FirProperty`)

|  Change | Delta |            % | Wall clock samples | Callee                               | Location                                                                          |
| ------: | ----: | -----------: | -----------------: | ------------------------------------ | --------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `visitProperty(FirProperty, Object)` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `visitProperty(FirProperty, Object)` | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                  |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.declarations.FirRegularClass`)

|  Change | Delta |            % | Wall clock samples | Callee                                       | Location                                                                                        |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|  -50.0% |    -1 |        50.0% |              2 → 1 | `visitRegularClass(FirRegularClass, Object)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.DeclarationCheckersDiagnosticComponent` |
| removed |    -1 | 25.0% → 0.0% |              1 → 0 | `visitRegularClass(FirRegularClass, Object)` | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                                |
| removed |    -1 | 25.0% → 0.0% |              1 → 0 | `visitRegularClass(FirRegularClass, Object)` | `org.jetbrains.kotlin.fir.resolve.transformers.FirSupertypeResolverVisitor`                     |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrTypeOperatorCall`)

|  Change | Delta |            % | Wall clock samples | Callee                                          | Location                                                     |
| ------: | ----: | -----------: | -----------------: | ----------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `InterpreterRuntime::resolve_ldc`               | `libjvm.dylib`                                               |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `visitTypeOperator(IrTypeOperatorCall, Object)` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen` |

##### `acceptChildrenVoid(IrElement, IrVisitorVoid)` (`org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`)

|  Change | Delta |             % | Wall clock samples | Callee                              | Location                                                 |
| ------: | ----: | ------------: | -----------------: | ----------------------------------- | -------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.declarations.IrFunction`        |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.declarations.IrPackageFragment` |
| removed |    -1 |  50.0% → 0.0% |              1 → 0 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.declarations.IrClass`           |
| removed |    -1 |  50.0% → 0.0% |              1 → 0 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.expressions.IrBlockBody`        |
| removed |    -1 |  50.0% → 0.0% |              1 → 0 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.expressions.IrBranch`           |

##### `check(CheckerSink, ResolutionContext, Candidate, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.CheckHiddenDeclaration`)

|  Change | Delta |            % | Wall clock samples | Callee                                                                         | Location                                                               |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `isDeprecatedHidden(ResolutionContext, FirBasedSymbol, CallInfo)`              | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckHiddenDeclaration` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `isHiddenForThisCallSite(CheckerSink, FirCallableSymbol, CallInfo, Candidate)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckHiddenDeclaration` |

##### `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

| Change | Delta |              % | Wall clock samples | Callee                                                              | Location                                                                                      |
| -----: | ----: | -------------: | -----------------: | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| -50.0% |    -1 | 66.7% → 100.0% |              2 → 1 | `addSubtypeConstraint(KotlinTypeMarker, KotlinTypeMarker, boolean)` | `org.jetbrains.kotlin.resolve.calls.inference.components.TypeCheckerStateForConstraintSystem` |

##### `doGenerate(ReifiedTypeParametersUsages)` (`org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`)

|  Change | Delta |            % | Wall clock samples | Callee                                                                                                                            | Location                                                         |
| ------: | ----: | -----------: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| removed |    -1 | 11.1% → 0.0% |              1 → 0 | `<init>(IrFunction, JvmMethodSignature, IrFrameMap, InstructionAdapter, ClassCodegen, SourceMapper, ReifiedTypeParametersUsages)` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen`     |
| removed |    -1 | 11.1% → 0.0% |              1 → 0 | `mapSignatureWithGeneric(IrFunction)`                                                                                             | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `fixVariable(ConstraintSystemCompletionContext, VariableWithConstraints)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |            % | Wall clock samples | Callee                                                                                                                  | Location                                                                     |
| ------: | ----: | -----------: | -----------------: | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `findResultType(ResultTypeResolver$Context, VariableWithConstraints, TypeVariableDirectionCalculator$ResolveDirection)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ResultTypeResolver` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `fixVariable(TypeVariableMarker, KotlinTypeMarker, FixVariableConstraintPosition)`                                      | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl` |

##### `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                    | Location                                                               |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `fixVariable(ConstraintSystemCompletionContext, VariableWithConstraints)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `generate$default(FunctionCodegen, ReifiedTypeParametersUsages, int, Object)` (`org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`)

| Change | Delta |      % | Wall clock samples | Callee                                  | Location                                                   |
| -----: | ----: | -----: | -----------------: | --------------------------------------- | ---------------------------------------------------------- |
| -22.2% |    -2 | 100.0% |              9 → 7 | `generate(ReifiedTypeParametersUsages)` | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen` |

##### `generate(ReifiedTypeParametersUsages)` (`org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`)

| Change | Delta |      % | Wall clock samples | Callee                                    | Location                                                   |
| -----: | ----: | -----: | -----------------: | ----------------------------------------- | ---------------------------------------------------------- |
| -22.2% |    -2 | 100.0% |              9 → 7 | `doGenerate(ReifiedTypeParametersUsages)` | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen` |

##### `generateMethod(IrFunction, SourceMapper)` (`org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen`)

| Change | Delta |             % | Wall clock samples | Callee                           | Location                                                |
| -----: | ----: | ------------: | -----------------: | -------------------------------- | ------------------------------------------------------- |
| -22.2% |    -2 | 81.8% → 77.8% |              9 → 7 | `generateMethodNode(IrFunction)` | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen` |

##### `generateMethodNode(IrFunction)` (`org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen`)

| Change | Delta |      % | Wall clock samples | Callee                                                                        | Location                                                   |
| -----: | ----: | -----: | -----------------: | ----------------------------------------------------------------------------- | ---------------------------------------------------------- |
| -22.2% |    -2 | 100.0% |              9 → 7 | `generate$default(FunctionCodegen, ReifiedTypeParametersUsages, int, Object)` | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen` |

##### `isSubtypeOf(TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

| Change | Delta |      % | Wall clock samples | Callee                                                                                                  | Location                                         |
| -----: | ----: | -----: | -----------------: | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| -66.7% |    -2 | 100.0% |              3 → 1 | `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

##### `runIsSubtypeOf$default(ConstraintInjector$TypeCheckerStateForConstraintInjector, KotlinTypeMarker, KotlinTypeMarker, boolean, boolean, int, Object)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                 | Location                                                                                                           |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `runIsSubtypeOf(KotlinTypeMarker, KotlinTypeMarker, boolean, boolean)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |

##### `transform(FirTransformer, Object)` (`org.jetbrains.kotlin.fir.expressions.FirFunctionCall`)

| Change | Delta |           % | Wall clock samples | Callee                                           | Location                                                                                                 |
| -----: | ----: | ----------: | -----------------: | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| -11.8% |    -2 |      100.0% |            17 → 15 | `transformFunctionCall(FirFunctionCall, Object)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher` |
|    new |    +1 | 0.0% → 6.7% |              0 → 1 | `transformFunctionCall(FirFunctionCall, Object)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`            |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|  Change | Delta |             % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   +2.4% |   +22 | 32.2% → 32.5% |          898 → 920 | `semaphore_wait_trap` (`libsystem_kernel.dylib`) ← `WorkerThread::run` (`libjvm.dylib`) ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|   +4.2% |    +7 |   5.9% → 6.1% |          166 → 173 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|   +7.8% |    +7 |   3.2% → 3.4% |            90 → 97 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` ← `G1ConcurrentRefineThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                             |
|   +5.5% |    +5 |   3.3% → 3.4% |            91 → 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `G1ConcurrentMarkThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|     new |    +4 |   0.0% → 0.1% |              0 → 4 | `__psynch_mutexwait` (`libsystem_kernel.dylib`) ← `_pthread_mutex_firstfit_lock_slow` (`libsystem_pthread.dylib`) ← `_pthread_cond_wait` ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                               |
| +150.0% |    +3 |   0.1% → 0.2% |              2 → 5 | `PhaseChaitin::elide_copy` (`libjvm.dylib`) ← `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                       |
|  +42.9% |    +3 |   0.3% → 0.4% |             7 → 10 | `inflate_fast` (`libzip.dylib`) ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                      |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`libjvm.dylib`) ← `DebugInformationRecorder::describe_scope` ← `LIR_Assembler::record_non_safepoint_debug_info` ← `LIR_Assembler::process_debug_info` ← `LIR_Assembler::emit_lir_list` ← `LIR_Assembler::emit_code` ← `Compilation::emit_code_body` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start` |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `LIRGenerator::state_for` (`libjvm.dylib`) ← `LIRGenerator::do_ProfileInvoke` ← `LIRGenerator::block_do` ← `BlockList::iterate_forward` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                             |
| +200.0% |    +2 |  <0.1% → 0.1% |              1 → 3 | `LinearScanWalker::alloc_free_reg` (`libjvm.dylib`) ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                            |
| +200.0% |    +2 |  <0.1% → 0.1% |              1 → 3 | `PhaseAggressiveCoalesce::insert_copies` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                      |
|     new |    +2 |   0.0% → 0.1% |              0 → 2 | `PhaseCFG::partial_latency_of_defs` (`libjvm.dylib`) ← `PhaseCFG::global_code_motion` ← `PhaseCFG::do_global_code_motion` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                          |
| +200.0% |    +2 |  <0.1% → 0.1% |              1 → 3 | `PhaseLive::compute` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                          |
|   +2.1% |    +2 |          3.4% |            95 → 97 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `Parker::park` (`libjvm.dylib`) ← `Unsafe_Park` ← `park(boolean, long)` (`jdk.internal.misc.Unsafe`) ← `parkNanos(Object, long)` (`java.util.concurrent.locks.LockSupport`) ← `await(long, TimeUnit)` (`java.util.concurrent.locks.AbstractQueuedSynchronizer$ConditionObject`) ← `await(long)` (`java.lang.ref.ReferenceQueue`) ← `remove0(long)` ← `remove(long)` ← `run()` (`jdk.internal.ref.CleanerImpl`) ← `runWith(Object, Runnable)` (`java.lang.Thread`) ← `run()` ← `run()` (`jdk.internal.misc.InnocuousThread`)                                                                                                                                                                                                       |
|   +2.1% |    +2 |   3.4% → 3.5% |            96 → 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformEvent::park` (`libjvm.dylib`) ← `ObjectMonitor::wait` ← `ObjectSynchronizer::wait` ← `JVM_MonitorWait` ← `wait0(long)` (`java.lang.Object`) ← `wait(long)` ← `wait()` ← `await()` (`java.lang.ref.NativeReferenceQueue`) ← `remove0()` (`java.lang.ref.ReferenceQueue`) ← `remove()` (`java.lang.ref.NativeReferenceQueue`) ← `run()` (`java.lang.ref.Finalizer$FinalizerThread`)                                                                                                                                                                                                                                                                                                                                        |
|   +2.1% |    +2 |   3.4% → 3.5% |            96 → 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `JVM_WaitForReferencePendingList` ← `waitForReferencePendingList()` (`java.lang.ref.Reference`) ← `processPendingReferences()` ← `run()` (`java.lang.ref.Reference$ReferenceHandler`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|   +2.1% |    +2 |   3.4% → 3.5% |            96 → 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `G1ServiceThread::wait_for_task` ← `G1ServiceThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|   +2.1% |    +2 |   3.4% → 3.5% |            96 → 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `MonitorDeflationThread::monitor_deflation_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   +2.1% |    +2 |          3.4% |            95 → 97 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `NotificationThread::notification_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|   +2.1% |    +2 |   3.4% → 3.5% |            96 → 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `ServiceThread::service_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |            % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -75.0% |    -3 | 0.1% → <0.1% |              4 → 1 | `semaphore_wait_trap` (`libsystem_kernel.dylib`) ← `WorkerThreads::run_task` (`libjvm.dylib`) ← `G1ConcurrentRebuildAndScrub::rebuild_and_scrub` ← `G1ConcurrentMarkThread::phase_rebuild_and_scrub` ← `G1ConcurrentMarkThread::concurrent_mark_cycle_do` ← `G1ConcurrentMarkThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `CodeBuffer::finalize_oop_references` (`libjvm.dylib`) ← `nmethod::new_nmethod` ← `ciEnv::register_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `G1CardSet::add_to_howl` (`libjvm.dylib`) ← `G1CardSet::add_card` ← `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` ← `HeapRegionManager::par_iterate` ← `G1RebuildRSAndScrubTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `IndexSet::initialize` (`libjvm.dylib`) ← `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `LinearScan::build_intervals` (`libjvm.dylib`) ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `Matcher::find_shared` (`libjvm.dylib`) ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -40.0% |    -2 |  0.2% → 0.1% |              5 → 3 | `PhaseChaitin::Split` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -66.7% |    -2 | 0.1% → <0.1% |              3 → 1 | `PhaseChaitin::post_allocate_copy_removal` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `PhaseIdealLoop::build_loop_early` (`libjvm.dylib`) ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `PhaseIdealLoop::build_loop_early` (`libjvm.dylib`) ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `PhaseRemoveUseless::PhaseRemoveUseless` (`libjvm.dylib`) ← `PhaseRenumberLive::PhaseRenumberLive` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `Scheduling::ComputeRegisterAntidependencies` (`libjvm.dylib`) ← `Scheduling::DoScheduling` ← `PhaseOutput::Output` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -2 |  0.1% → 0.0% |              2 → 0 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`) ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` ← `HeapRegionManager::par_iterate` ← `G1RebuildRSAndScrubTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>()` (`org.jetbrains.kotlin.KtSourceElement`) ← `<init>(DefaultConstructorMarker)` ← `<init>(LighterASTNode, int, int, FlyweightCapableTreeStructure, KtSourceElementKind)` (`org.jetbrains.kotlin.KtLightSourceElement`) ← `toFirSourceElement(LighterASTNode, KtFakeSourceElementKind)` (`org.jetbrains.kotlin.fir.lightTree.converter.AbstractLightTreeRawFirBuilder`) ← `toFirSourceElement(Object, KtFakeSourceElementKind)` ← `toFirSourceElement$default(AbstractRawFirBuilder, Object, KtFakeSourceElementKind, int, Object)` (`org.jetbrains.kotlin.fir.builder.AbstractRawFirBuilder`) ← `break_stack_range`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>(ArrayList)` (`java.util.ArrayList$Itr`) ← `iterator()` (`java.util.ArrayList`) ← `acceptChildren(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.declarations.IrFunction`) ← `acceptChildrenVoid(IrElement, IrVisitorVoid)` (`org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`) ← `visitElement(IrElement)` (`org.jetbrains.kotlin.backend.common.ClassLoweringVisitor`) ← `visitDeclaration(IrDeclarationBase)` (`org.jetbrains.kotlin.ir.visitors.IrVisitorVoid`) ← `visitFunction(IrFunction)` ← `visitSimpleFunction(IrSimpleFunction)` ← `visitSimpleFunction(IrSimpleFunction, Void)` ← `visitSimpleFunction(IrSimpleFunction, Object)` ← `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.declarations.IrSimpleFunction`) ← `acceptChildren(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.declarations.IrClass`) ← `acceptChildrenVoid(IrElement, IrVisitorVoid)` (`org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`) ← `visitClass(IrClass)` (`org.jetbrains.kotlin.backend.common.ClassLoweringVisitor`) ← `visitClass(IrClass, Void)` (`org.jetbrains.kotlin.ir.visitors.IrVisitorVoid`) ← `visitClass(IrClass, Object)` ← `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.declarations.IrClass`) ← `acceptChildren(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.declarations.IrPackageFragment`) ← `acceptChildrenVoid(IrElement, IrVisitorVoid)` (`org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`) ← `visitElement(IrElement)` (`org.jetbrains.kotlin.backend.common.ClassLoweringVisitor`) ← `visitPackageFragment(IrPackageFragment)` (`org.jetbrains.kotlin.ir.visitors.IrVisitorVoid`) ← `visitFile(IrFile)` ← `visitFile(IrFile, Void)` ← `visitFile(IrFile, Object)` ← `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.declarations.IrFile`) ← `acceptVoid(IrElement, IrVisitorVoid)` (`org.jetbrains.kotlin.ir.visitors.IrVisitorsKt`) ← `runOnFilePostfix(ClassLoweringPass, IrFile)` (`org.jetbrains.kotlin.backend.common.LowerKt`) ← `lower(IrFile)` (`org.jetbrains.kotlin.backend.common.ClassLoweringPass`) ← `phaseBody(LoweringContext, IrFile)` (`org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`) ← `phaseBody(LoggingContext, Object)` ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`) ← `invoke(PhaseConfig, PhaserState, LoweringContext, IrModuleFragment)` (`org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase`) ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` ← `runPhase(NamedCompilerPhase, Object, boolean)` (`org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`) ← `runPhase$default(PhaseEngine, NamedCompilerPhase, Object, boolean, int, Object)` ← `invokeLowerings(GenerationState, JvmIrCodegenFactory$BackendInput)` (`org.jetbrains.kotlin.backend.jvm.JvmIrCodegenFactory`) ← `runLowerings$org_jetbrains_kotlin_cli_jvm(Project, CompilerConfiguration, ModuleDescriptor, Module, JvmIrCodegenFactory, JvmIrCodegenFactory$BackendInput, BaseDiagnosticsCollector, FirJvmBackendClassResolver)` (`org.jetbrains.kotlin.cli.jvm.compiler.KotlinToJVMBytecodeCompiler`) ← `executePhase(JvmFir2IrPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase`) ← `executePhase(PipelineArtifact)` ← `phaseBody(PipelineContext, PipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`) ← `phaseBody(LoggingContext, Object)` ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`) ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`) ← `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`) ← `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`) ← `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` ← `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` ← `execute(CommonCompilerArguments, Services, MessageCollector)` ← `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` ← `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`) ← `exec(MessageCollector, Services, CommonCompilerArguments)` ← `exec(PrintStream, Services, MessageRenderer, String[])` ← `exec(PrintStream, MessageRenderer, String[])` ← `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`) ← `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` ← `doMain(CLICompiler, String[])` ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`) ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000000301008000`) ← `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000000301009400`) ← `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`) ← `invoke(Object, Object[])` ← `invoke(Object, Object[])` (`java.lang.reflect.Method`) ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>(FirModuleData, FirDeclarationOrigin, KtSourceElement, List, FirTypeRef, boolean, FirPropertySymbol, FirDeclarationStatus, FirResolvePhase, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyBackingField`) ← `convertBackingField(LighterASTNode, FirPropertySymbol, ModifierList, FirTypeRef, boolean, List, LighterASTNode)` (`org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder`) ← `convertPropertyDeclaration(LighterASTNode, ClassWrapper)` ← `convertPropertyDeclaration$default(LightTreeRawFirDeclarationBuilder, LighterASTNode, ClassWrapper, int, Object)` ← `convertBlockExpressionWithoutBuilding(LighterASTNode, KtFakeSourceElementKind, boolean)` ← `convertBlockExpressionWithoutBuilding$default(LightTreeRawFirDeclarationBuilder, LighterASTNode, KtFakeSourceElementKind, boolean, int, Object)` ← `convertBlockExpression(LighterASTNode, boolean)` ← `convertBlock(LighterASTNode, boolean)` ← `convertFunctionBody(LighterASTNode, LighterASTNode, boolean)` ← `convertFunctionDeclaration(LighterASTNode)` ← `convertFile(LighterASTNode, KtSourceFile, KtSourceFileLinesMapping)` ← `buildFirFile(FlyweightCapableTreeStructure, KtSourceFile, KtSourceFileLinesMapping)` (`org.jetbrains.kotlin.fir.lightTree.LightTree2Fir`) ← `buildFirFile(CharSequence, KtSourceFile, KtSourceFileLinesMapping)` ← `buildFirViaLightTree(FirSession, Collection, DiagnosticReporter, Function2)` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`) ← `executePhase(ConfigurationPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`) ← `executePhase(PipelineArtifact)` ← `phaseBody(PipelineContext, PipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`) ← `phaseBody(LoggingContext, Object)` ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`) ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`) ← `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`) ← `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`) ← `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` ← `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` ← `execute(CommonCompilerArguments, Services, MessageCollector)` ← `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` ← `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`) ← `exec(MessageCollector, Services, CommonCompilerArguments)` ← `exec(PrintStream, Services, MessageRenderer, String[])` ← `exec(PrintStream, MessageRenderer, String[])` ← `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`) ← `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` ← `doMain(CLICompiler, String[])` ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`) ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000000301008000`) ← `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000000301009400`) ← `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`) ← `invoke(Object, Object[])` ← `invoke(Object, Object[])` (`java.lang.reflect.Method`) ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirReceiverParameterSymbol, FirTypeRef, FirBasedSymbol, List)` (`org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl`) ← `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirReceiverParameterSymbol, FirTypeRef, FirBasedSymbol, List, DefaultConstructorMarker)` ← `build()` (`org.jetbrains.kotlin.fir.declarations.builder.FirReceiverParameterBuilder`) ← `loadFunction(ProtoBuf$Function, ProtoBuf$Class, FirClassSymbol, FirDeclarationOrigin)` (`org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer`) ← `loadFunction$default(FirMemberDeserializer, ProtoBuf$Function, ProtoBuf$Class, FirClassSymbol, FirDeclarationOrigin, int, Object)` ← `loadFunctionsByCallableId(CallableId)` (`org.jetbrains.kotlin.fir.deserialization.AbstractFirDeserializedSymbolProvider`) ← `access$loadFunctionsByCallableId(AbstractFirDeserializedSymbolProvider, CallableId)` ← `invoke(Object, Void)` (`org.jetbrains.kotlin.fir.deserialization.AbstractFirDeserializedSymbolProvider$special$$inlined$createCache$3`) ← `invoke(Object, Object)` ← `getValue(Object, Object)` (`org.jetbrains.kotlin.fir.caches.FirThreadUnsafeCache`) ← `getCallables(FirCache, CallableId)` (`org.jetbrains.kotlin.fir.deserialization.AbstractFirDeserializedSymbolProvider`) ← `getTopLevelFunctionSymbolsTo(List, FqName, Name)` ← `computeTopLevelFunctions(CallableId)` (`org.jetbrains.kotlin.fir.resolve.providers.impl.FirCachingCompositeSymbolProvider`) ← `access$computeTopLevelFunctions(FirCachingCompositeSymbolProvider, CallableId)` ← `invoke(Object, Void)` (`org.jetbrains.kotlin.fir.resolve.providers.impl.FirCachingCompositeSymbolProvider$special$$inlined$createCache$3`) ← `invoke(Object, Object)` ← `getValue(Object, Object)` (`org.jetbrains.kotlin.fir.caches.FirThreadUnsafeCache`) ← `getTopLevelFunctionSymbolsTo(List, FqName, Name)` (`org.jetbrains.kotlin.fir.resolve.providers.impl.FirCachingCompositeSymbolProvider`) ← `getTopLevelFunctionSymbols(FqName, Name)` (`org.jetbrains.kotlin.fir.resolve.providers.FirSymbolProvider`) ← `processFunctionsByName(Name, Function1)` (`org.jetbrains.kotlin.fir.scopes.impl.FirSingleLevelDefaultStarImportingScope`) ← `invoke(FirScope, Name, Function1)` (`org.jetbrains.kotlin.fir.scopes.impl.FirDefaultStarImportingScope$processFunctionsByName$1`) ← `invoke(Object, Object, Object)` ← `processSymbolsByName(Name, Function3, Function1)` (`org.jetbrains.kotlin.fir.scopes.impl.FirDefaultStarImportingScope`) ← `processFunctionsByName(Name, Function1)` ← `processFunctionsAndConstructorsByName(FirScope, CallInfo, BodyResolveComponents, ConstructorFilter, Function1)` (`org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`) ← `processFunctionsByName(CallInfo, TowerLevelProcessor)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`) ← `handleLevel(CandidateCollector, CandidateFactory, CallInfo, ExplicitReceiverKind, TowerGroup, TowerLevel)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelHandler`) ← `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`) ← `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` ← `invokeSuspend(Object)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6`) ← `resumeWith(Object)` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`) ← `resumeTask(TowerResolveManager$SuspendedResolverTask)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`) ← `runTasks()` ← `runResolver(CallInfo, ResolutionContext, CandidateCollector, TowerResolveManager, CandidateFactory)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`) ← `runResolver(CallInfo, ResolutionContext, CandidateCollector, CandidateFactory)` ← `runResolver$default(FirTowerResolver, CallInfo, ResolutionContext, CandidateCollector, CandidateFactory, int, Object)` ← `collectCandidates(FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`) ← `collectCandidates$default(FirCallResolver, FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` ← `resolveCallAndSelectCandidate(FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext)` ← `resolveCallAndSelectCandidate$default(FirCallResolver, FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` ← `transformFunctionCallInternal$org_jetbrains_kotlin_resolve(FirFunctionCall, ResolutionMode, FirExpressionsResolveTransformer$CallResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`) ← `transformFunctionCall(FirFunctionCall, ResolutionMode)` ← `transformFunctionCall(FirFunctionCall, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`) ← `transformFunctionCall(FirFunctionCall, Object)` ← `transform(FirTransformer, Object)` (`org.jetbrains.kotlin.fir.expressions.FirFunctionCall`) ← `transformInitializer(FirTransformer, Object): FirPropertyImpl` (`org.jetbrains.kotlin.fir.declarations.impl.FirPropertyImpl`) ← `transformInitializer(FirTransformer, Object): FirProperty` ← `transformLocalVariable(FirProperty)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirDeclarationsResolveTransformer`) ← `transformProperty(FirProperty, ResolutionMode)` ← `transformProperty(FirProperty, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`) ← `transformProperty(FirProperty, Object)` ← `transform(FirTransformer, Object)` (`org.jetbrains.kotlin.fir.declarations.FirProperty`) ← `transformStatementsIndexed(FirBlock, FirTransformer, Function1)` (`org.jetbrains.kotlin.fir.expressions.FirExpressionUtilKt`) ← `transformBlockInCurrentScope$org_jetbrains_kotlin_resolve(FirBlock, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`) ← `transformBlock(FirBlock, ResolutionMode)` ← `transformBlock(FirBlock, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`) ← `transformBlock(FirBlock, Object)` ← `transform(FirTransformer, Object)` (`org.jetbrains.kotlin.fir.expressions.FirBlock`) ← `transformElement(FirElement, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirPartialBodyResolveTransformer`) ← `transformElement(FirElement, Object)` ← `transformBlock(FirBlock, Object)` (`org.jetbrains.kotlin.fir.visitors.FirTransformer`) ← `transform(FirTransformer, Object)` (`org.jetbrains.kotlin.fir.expressions.FirBlock`) ← `transformBody(FirTransformer, Object): FirNamedFunctionImpl` (`org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`) ← `transformBody(FirTransformer, Object): FirFunction` ← `transformFunctionContent(FirFunction, ResolutionMode, boolean)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirDeclarationsResolveTransformer`) ← `transformFunctionWithGivenSignature(FirFunction, boolean)` ← `access$transformFunctionWithGivenSignature(FirDeclarationsResolveTransformer, FirFunction, boolean)` ← `transformNamedFunction$lambda$0$0$0(FirDeclarationsResolveTransformer, FirNamedFunction, boolean)` ← `invoke()` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirDeclarationsResolveTransformer$$Lambda`) ← `withParameters(FirCallableDeclaration, SessionAndScopeSessionHolder, Function0)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.BodyResolveContext`) ← `forFunctionBody(FirFunction, SessionAndScopeSessionHolder, Function0)` ← `transformNamedFunction(FirNamedFunction, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirDeclarationsResolveTransformer`) ← `transformNamedFunction(FirNamedFunction, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`) ← `transformNamedFunction(FirNamedFunction, Object)` ← `transform(FirTransformer, Object)` (`org.jetbrains.kotlin.fir.declarations.FirNamedFunction`) ← `transformInplace(List, FirTransformer, Object)` (`org.jetbrains.kotlin.fir.visitors.FirTransformerUtilKt`) ← `transformDeclarations(FirTransformer, Object): FirFileImpl` (`org.jetbrains.kotlin.fir.declarations.impl.FirFileImpl`) ← `transformChildren(FirTransformer, Object): FirFileImpl` ← `transformChildren(FirTransformer, Object): FirElement` ← `transformElement(FirElement, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`) ← `transformDeclarationContent(FirDeclaration, ResolutionMode)` ← `transformDeclarationContent(FirDeclaration, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirDeclarationsResolveTransformer`) ← `doTransformFile$lambda$0(FirDeclarationsResolveTransformer, FirFile, ResolutionMode)` ← `invoke()` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirDeclarationsResolveTransformer$$Lambda`) ← `withFile(FirFile, Function0)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirDeclarationsResolveTransformer`) ← `doTransformFile(FirFile, ResolutionMode)` ← `transformFile(FirFile, ResolutionMode)` ← `transformFile(FirFile, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`) ← `transformFile(FirFile, Object)` ← `transform(FirTransformer, Object)` (`org.jetbrains.kotlin.fir.declarations.FirFile`) ← `transformFile(FirFile, Object)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirBodyResolveTransformerAdapter`) ← `transform(FirTransformer, Object)` (`org.jetbrains.kotlin.fir.declarations.FirFile`) ← `processFile(FirFile)` (`org.jetbrains.kotlin.fir.resolve.transformers.FirTransformerBasedResolveProcessor`) ← `process(List)` (`org.jetbrains.kotlin.fir.resolve.transformers.FirTotalResolveProcessor`) ← `runResolution(FirSession, List)` (`org.jetbrains.kotlin.fir.pipeline.AnalyseKt`) ← `resolveAndCheckFir(FirSession, List, BaseDiagnosticsCollector)` (`org.jetbrains.kotlin.fir.pipeline.FirUtilsKt`) ← `executePhase(ConfigurationPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`) ← `executePhase(PipelineArtifact)` ← `phaseBody(PipelineContext, PipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`) ← `phaseBody(LoggingContext, Object)` ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`) ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`) ← `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`) ← `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`) ← `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` ← `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` ← `execute(CommonCompilerArguments, Services, MessageCollector)` ← `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` ← `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`) ← `exec(MessageCollector, Services, CommonCompilerArguments)` ← `exec(PrintStream, Services, MessageRenderer, String[])` ← `exec(PrintStream, MessageRenderer, String[])` ← `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`) ← `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` ← `doMain(CLICompiler, String[])` ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`) ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000000301008000`) ← `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000000301009400`) ← `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`) ← `invoke(Object, Object[])` ← `invoke(Object, Object[])` (`java.lang.reflect.Method`) ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>(MethodNode, Parameters, InliningContext, FieldRemapper, boolean, Function0, SourceMapCopier, InlineCallSiteInfo, boolean, boolean, int, int, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`) ← `visitMethodInsn(int, String, String, String, boolean)` (`org.jetbrains.kotlin.codegen.inline.MethodInliner$doInline$lambdaInliner$1`) ← `accept(MethodVisitor)` (`org.jetbrains.org.objectweb.asm.tree.MethodInsnNode`) ← `accept(MethodVisitor)` (`org.jetbrains.org.objectweb.asm.tree.InsnList`) ← `accept(MethodVisitor)` (`org.jetbrains.org.objectweb.asm.tree.MethodNode`) ← `doInline(MethodNode)` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`) ← `doInline(MethodVisitor, LocalVarRemapper, boolean, Map, int)` ← `doInline(MethodVisitor, LocalVarRemapper, boolean, Map)` ← `inlineCall(SMAPAndMethodNode, boolean, IrFunctionAccessExpression)` (`org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen`) ← `genInlineCall(IrCallableMethod, ExpressionCodegen, IrFunctionAccessExpression, boolean)` ← `genCall(IrCallableMethod, ExpressionCodegen, IrFunctionAccessExpression, boolean)` (`org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCallGenerator`) ← `visitCall(IrCall, BlockInfo)` (`org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen`) ← `visitCall(IrCall, Object)` ← `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrCall`) ← `visitReturn(IrReturn, BlockInfo)` (`org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen`) ← `visitReturn(IrReturn, Object)` ← `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrReturn`) ← `visitStatementContainer(IrStatementContainer, BlockInfo)` (`org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen`) ← `visitBlockBody(IrBlockBody, BlockInfo)` ← `visitBlockBody(IrBlockBody, Object)` ← `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrBlockBody`) ← `generate()` (`org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen`) ← `doGenerate(ReifiedTypeParametersUsages)` (`org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`) ← `generate(ReifiedTypeParametersUsages)` ← `generate$default(FunctionCodegen, ReifiedTypeParametersUsages, int, Object)` ← `generateMethodNode(IrFunction)` (`org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen`) ← `generateMethod(IrFunction, SourceMapper)` ← `generate()` ← `generateFile(JvmBackendContext, IrFile, List, boolean)` (`org.jetbrains.kotlin.backend.jvm.JvmIrCodegenFactory`) ← `invokeCodegen(JvmIrCodegenFactory$CodegenInput)` ← `runCodegen$org_jetbrains_kotlin_cli_jvm(JvmIrCodegenFactory$CodegenInput, GenerationState, JvmIrCodegenFactory, BaseDiagnosticsCollector, CompilerConfiguration, boolean)` (`org.jetbrains.kotlin.cli.jvm.compiler.KotlinToJVMBytecodeCompiler`) ← `executePhase(JvmFir2IrPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase`) ← `executePhase(PipelineArtifact)` ← `phaseBody(PipelineContext, PipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`) ← `phaseBody(LoggingContext, Object)` ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`) ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`) ← `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`) ← `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`) ← `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` ← `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` ← `execute(CommonCompilerArguments, Services, MessageCollector)` ← `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` ← `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`) ← `exec(MessageCollector, Services, CommonCompilerArguments)` ← `exec(PrintStream, Services, MessageRenderer, String[])` ← `exec(PrintStream, MessageRenderer, String[])` ← `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`) ← `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` ← `doMain(CLICompiler, String[])` ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`) ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000000301008000`) ← `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000000301009400`) ← `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`) ← `invoke(Object, Object[])` ← `invoke(Object, Object[])` (`java.lang.reflect.Method`) ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `<init>(char[])` (`java.lang.String`) ← `toString()` (`org.jetbrains.kotlin.cli.jvm.compiler.jarfs.ByteArrayCharSequence`) ← `getOrCreateDirectory(CharSequence, Map)` (`org.jetbrains.kotlin.cli.jvm.compiler.jarfs.FastJarHandler`) ← `createFile(ZipEntryDescription, Map)` ← `<init>(FastJarFileSystem, String)` ← `myHandlers$lambda$0(FastJarFileSystem, String)` (`org.jetbrains.kotlin.cli.jvm.compiler.jarfs.FastJarFileSystem`) ← `invoke(Object)` (`org.jetbrains.kotlin.cli.jvm.compiler.jarfs.FastJarFileSystem$$Lambda.0x000000030135c600`) ← `myHandlers$lambda$1(Function1, Object)` (`org.jetbrains.kotlin.cli.jvm.compiler.jarfs.FastJarFileSystem`) ← `fun(Object)` (`org.jetbrains.kotlin.cli.jvm.compiler.jarfs.FastJarFileSystem$$Lambda.0x000000030135c838`) ← `create(Object)` (`com.intellij.util.containers.ConcurrentFactoryMap$2`) ← `get(Object)` (`com.intellij.util.containers.ConcurrentFactoryMap`) ← `findFileByPath(String)` (`org.jetbrains.kotlin.cli.jvm.compiler.jarfs.FastJarFileSystem`) ← `findJarRoot(VirtualFileSystem, File)` (`org.jetbrains.kotlin.cli.jvm.compiler.legacy.pipeline.JvmCompilerPipelineKt`) ← `contentRootToVirtualFile(JvmContentRootBase, VirtualFileSystem, VirtualFileSystem, CompilerConfiguration)` ← `createProjectEnvironment$lambda$0(CoreLocalFileSystem, KotlinCoreEnvironment$ProjectEnvironment, CompilerConfiguration, JvmContentRootBase)` ← `invoke(Object)` (`org.jetbrains.kotlin.cli.jvm.compiler.legacy.pipeline.JvmCompilerPipelineKt$$Lambda.0x0000000301391188`) ← `convertClasspathRoots(List)` (`org.jetbrains.kotlin.cli.jvm.compiler.ClasspathRootsResolver`) ← `createProjectEnvironment(CompilerConfiguration, Disposable, EnvironmentConfigFiles)` (`org.jetbrains.kotlin.cli.jvm.compiler.legacy.pipeline.JvmCompilerPipelineKt`) ← `createEnvironmentAndSources(CompilerConfiguration, Disposable, String)` (`org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase`) ← `executePhase(ConfigurationPipelineArtifact)` ← `executePhase(PipelineArtifact)` ← `phaseBody(PipelineContext, PipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`) ← `phaseBody(LoggingContext, Object)` ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`) ← `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`) ← `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`) ← `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`) ← `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` ← `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` ← `execute(CommonCompilerArguments, Services, MessageCollector)` ← `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` ← `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`) ← `exec(MessageCollector, Services, CommonCompilerArguments)` ← `exec(PrintStream, Services, MessageRenderer, String[])` ← `exec(PrintStream, MessageRenderer, String[])` ← `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`) ← `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` ← `doMain(CLICompiler, String[])` ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`) ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000000301008000`) ← `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000000301009400`) ← `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`) ← `invoke(Object, Object[])` ← `invoke(Object, Object[])` (`java.lang.reflect.Method`) ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `AdapterHandlerLibrary::get_adapter` (`libjvm.dylib`) ← `Method::link_method` ← `InstanceKlass::link_methods` ← `InstanceKlass::link_class_impl` ← `InstanceKlass::initialize_impl` ← `InterpreterRuntime::_new` ← `make(byte, Class, MemberName, Class)` (`java.lang.invoke.DirectMethodHandle`) ← `getDirectMethodCommon(byte, Class, MemberName, boolean, boolean, MethodHandles$Lookup)` (`java.lang.invoke.MethodHandles$Lookup`) ← `getDirectMethod(byte, Class, MemberName, MethodHandles$Lookup)` ← `findVirtual(Class, String, MethodType)` ← `findVirtual(Class, String, MethodType)` (`java.lang.invoke.MethodHandleImpl$1`) ← `getDirectMethod(Method, boolean)` (`jdk.internal.reflect.MethodHandleAccessorFactory`) ← `newMethodAccessor(Method, boolean)` ← `newMethodAccessor(Method, boolean)` (`jdk.internal.reflect.ReflectionFactory`) ← `acquireMethodAccessor()` (`java.lang.reflect.Method`) ← `invoke(Object, Object[])` ← `processAnnotationArguments(KotlinJvmBinaryClass$AnnotationArgumentVisitor, Annotation, Class)` (`kotlin.reflect.jvm.internal.impl.descriptors.runtime.components.ReflectClassStructure`) ← `processAnnotation(KotlinJvmBinaryClass$AnnotationVisitor, Annotation)` ← `loadClassAnnotations(Class, KotlinJvmBinaryClass$AnnotationVisitor)` ← `create(Class)` (`kotlin.reflect.jvm.internal.impl.descriptors.runtime.components.ReflectKotlinClass$Factory`) ← `findKotlinClass(String)` (`kotlin.reflect.jvm.internal.impl.descriptors.runtime.components.ReflectKotlinClassFinder`) ← `findKotlinClassOrContent(ClassId, MetadataVersion)` ← `classes$lambda$0(LazyJavaPackageScope, LazyJavaResolverContext, LazyJavaPackageScope$FindClassRequest)` (`kotlin.reflect.jvm.internal.impl.load.java.lazy.descriptors.LazyJavaPackageScope`) ← `accessor$LazyJavaPackageScope$lambda1(LazyJavaPackageScope, LazyJavaResolverContext, LazyJavaPackageScope$FindClassRequest)` ← `invoke(Object)` (`kotlin.reflect.jvm.internal.impl.load.java.lazy.descriptors.LazyJavaPackageScope$$Lambda$1`) ← `invoke(Object)` (`kotlin.reflect.jvm.internal.impl.storage.LockBasedStorageManager$MapBasedMemoizedFunction`) ← `findClassifier(Name, JavaClass)` (`kotlin.reflect.jvm.internal.impl.load.java.lazy.descriptors.LazyJavaPackageScope`) ← `getContributedClassifier(Name, LookupLocation)` ← `getContributedClassifier(Name, LookupLocation)` (`kotlin.reflect.jvm.internal.impl.load.java.lazy.descriptors.JvmPackageScope`) ← `getContributedClassifier(Name, LookupLocation)` (`kotlin.reflect.jvm.internal.impl.resolve.scopes.ChainedMemberScope`) ← `getContributedClassifier(Name, LookupLocation)` (`kotlin.reflect.jvm.internal.impl.resolve.scopes.AbstractScopeAdapter`) ← `findClassifierAcrossModuleDependencies(ModuleDescriptor, ClassId)` (`kotlin.reflect.jvm.internal.impl.descriptors.FindClassInModuleKt`) ← `findClassAcrossModuleDependencies(ModuleDescriptor, ClassId)` ← `descriptor_delegate$lambda$0(KClassImpl)` (`kotlin.reflect.jvm.internal.KClassImpl$Data`) ← `accessor$KClassImpl$Data$lambda1(KClassImpl)` ← `invoke()` (`kotlin.reflect.jvm.internal.KClassImpl$Data$$Lambda$1`) ← `invoke()` (`kotlin.reflect.jvm.internal.ReflectProperties$LazySoftVal`) ← `getValue(Object, Object)` (`kotlin.reflect.jvm.internal.ReflectProperties$Val`) ← `getDescriptor()` (`kotlin.reflect.jvm.internal.KClassImpl$Data`) ← `getDescriptor()` (`kotlin.reflect.jvm.internal.KClassImpl`) ← `getMemberScope$kotlin_reflection()` ← `getProperties(Name)` ← `findPropertyDescriptor(String, String)` (`kotlin.reflect.jvm.internal.KDeclarationContainerImpl`) ← `descriptor_delegate$lambda$0(DescriptorKProperty)` (`kotlin.reflect.jvm.internal.DescriptorKProperty`) ← `accessor$DescriptorKProperty$lambda1(DescriptorKProperty)` ← `invoke()` (`kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$1`) ← `invoke()` (`kotlin.reflect.jvm.internal.ReflectProperties$LazySoftVal`) ← `getValue(Object, Object)` (`kotlin.reflect.jvm.internal.ReflectProperties$Val`) ← `getDescriptor()` (`kotlin.reflect.jvm.internal.DescriptorKProperty`) ← `javaField_delegate$lambda$0(DescriptorKProperty)` ← `accessor$DescriptorKProperty$lambda0(DescriptorKProperty)` ← `invoke()` (`kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$0`) ← `getValue()` (`kotlin.SafePublicationLazyImpl`) ← `getJavaField()` (`kotlin.reflect.jvm.internal.DescriptorKProperty`) ← `getJavaField(KProperty)` (`kotlin.reflect.jvm.ReflectJvmMapping`) ← `getArgumentAnnotation(KProperty1)` (`org.jetbrains.kotlin.cli.common.arguments.ArgumentUtilsKt`) ← `getCliArgument(KProperty1)` ← `<clinit>()` (`org.jetbrains.kotlin.cli.common.ArgumentsKt`) ← `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`) ← `exec(PrintStream, Services, MessageRenderer, String[])` ← `exec(PrintStream, MessageRenderer, String[])` ← `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`) ← `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` ← `doMain(CLICompiler, String[])` ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`) ← `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`) ← `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000000301008000`) ← `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000000301009400`) ← `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`) ← `invoke(Object, Object[])` ← `invoke(Object, Object[])` (`java.lang.reflect.Method`) ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
