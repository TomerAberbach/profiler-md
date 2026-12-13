# Wall clock sample profile

Collected 2,835 samples in a 4.89s recording.

| Category          |     % | Wall clock samples |
| ----------------- | ----: | -----------------: |
| Native            | 93.9% |              2,663 |
| Compiler          |  4.3% |                123 |
| Ours              |  1.1% |                 31 |
| Standard library  |  0.3% |                  9 |
| Garbage collector |  0.2% |                  7 |
| JIT               |  0.1% |                  2 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2,349 samples (82.9%) thread_start at libsystem_pthread.dylib
│   └── 2,349 samples (82.9%) _pthread_start
│       ├── 2,250 samples (79.4%) thread_native_entry at libjvm.dylib
│       │   └── 2,250 samples (79.4%) Thread::call_run
│       │       ├── 930 samples (32.8%) WorkerThread::run
│       │       │   └── 920 samples (32.5%, self 36.2% globally) semaphore_wait_trap at libsystem_kernel.dylib
│       │       ├── 830 samples (29.3%) JavaThread::thread_main_inner
│       │       │   ├── 341 samples (12.0%) CompileBroker::compiler_thread_loop
│       │       │   │   ├── … 177 samples (6.2%) PlatformMonitor::wait at libjvm.dylib
│       │       │   │   │   ├── 173 samples (6.1%, self 47.4% globally) __psynch_cvwait at libsystem_kernel.dylib
│       │       │   │   │   └── … 4 samples (0.1%) __psynch_mutexwait at libsystem_kernel.dylib
│       │       │   │   └── 163 samples (5.7%) CompileBroker::invoke_compiler_on_method
│       │       │   │       ├── 112 samples (4.0%) C2Compiler::compile_method
│       │       │   │       │   └── 112 samples (4.0%) Compile::Compile
│       │       │   │       │       ├── 59 samples (2.1%) Compile::Code_Gen
│       │       │   │       │       │   ├── 36 samples (1.3%) PhaseChaitin::Register_Allocate
│       │       │   │       │       │   │   ├── 7 samples (0.2%) PhaseChaitin::build_ifg_physical
│       │       │   │       │       │   │   ├── 6 samples (0.2%) PhaseChaitin::post_allocate_copy_removal
│       │       │   │       │       │   │   │   └── 5 samples (0.2%) PhaseChaitin::elide_copy
│       │       │   │       │       │   │   ├── 4 samples (0.1%) PhaseAggressiveCoalesce::insert_copies
│       │       │   │       │       │   │   ├── 4 samples (0.1%) PhaseLive::compute
│       │       │   │       │       │   │   └── 3 samples (0.1%) PhaseChaitin::Split
│       │       │   │       │       │   └── 23 samples (0.8%) 6 more callees, led by (0.3%) Matcher::match
│       │       │   │       │       └── 53 samples (1.9%) 4 more callees, led by (1.4%) Compile::Optimize
│       │       │   │       └── … 46 samples (1.6%) Compilation::compile_java_method at libjvm.dylib
│       │       │   │           ├── … 9 samples (0.3%) IntervalWalker::walk_to at libjvm.dylib
│       │       │   │           │   └── 7 samples (0.2%) LinearScanWalker::activate_current
│       │       │   │           │       └── 6 samples (0.2%) LinearScanWalker::alloc_free_reg
│       │       │   │           └── … 2 samples (0.1%) DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)> at libjvm.dylib
│       │       │   └── 489 samples (17.2%) 5 more callees, led by (3.5%) JvmtiAgentThread::start_function_wrapper
│       │       ├── 294 samples (10.4%) ConcurrentGCThread::run
│       │       │   └── 294 samples (10.4%) 3 more callees, led by (3.5%) G1ConcurrentMarkThread::run_service
│       │       └── 196 samples (6.9%) 2 more callees, led by (3.5%) VMThread::run
│       └── … 98 samples (3.5%) __ulock_wait at libsystem_kernel.dylib
├── … 98 samples (3.5%) mach_msg2_trap at libsystem_kernel.dylib
├── 95 samples (3.4%) main(String[]) at org.jetbrains.kotlin.preloading.Preloader
│   └── 95 samples (3.4%) run(String[])
│       ├── 80 samples (2.8%) invoke(Object, Object[]) at java.lang.reflect.Method …
│       └── … 10 samples (0.4%) inflate_fast at libzip.dylib
└── 293 samples (10.3%) 3 more root frames, led by (3.5%) run() at java.lang.ref.Finalizer$FinalizerThread
```

## Hottest functions

### Self wall clock samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Wall clock samples | Function                                                                                                                                                 | Location                   |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| 47.4% |              1,345 | `__psynch_cvwait`                                                                                                                                        | `libsystem_kernel.dylib`   |
| 36.2% |              1,026 | `semaphore_wait_trap`                                                                                                                                    | `libsystem_kernel.dylib`   |
|  3.5% |                 98 | `__ulock_wait`                                                                                                                                           | `libsystem_kernel.dylib`   |
|  3.5% |                 98 | `mach_msg2_trap`                                                                                                                                         | `libsystem_kernel.dylib`   |
|  0.4% |                 12 | `__psynch_mutexwait`                                                                                                                                     | `libsystem_kernel.dylib`   |
|  0.4% |                 10 | `inflate_fast`                                                                                                                                           | `libzip.dylib`             |
|  0.2% |                  6 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`             |
|  0.2% |                  5 | `IndexSetIterator::advance_and_next`                                                                                                                     | `libjvm.dylib`             |
|  0.2% |                  5 | `PhaseChaitin::elide_copy`                                                                                                                               | `libjvm.dylib`             |
|  0.2% |                  5 | `SymbolTable::do_lookup`                                                                                                                                 | `libjvm.dylib`             |
|  0.1% |                  3 | `InstanceKlass::find_method_index`                                                                                                                       | `libjvm.dylib`             |
|  0.1% |                  3 | `IntervalWalker::walk_to`                                                                                                                                | `libjvm.dylib`             |
|  0.1% |                  3 | `LinearScanWalker::alloc_free_reg`                                                                                                                       | `libjvm.dylib`             |
|  0.1% |                  3 | `PhaseAggressiveCoalesce::insert_copies`                                                                                                                 | `libjvm.dylib`             |
|  0.1% |                  3 | `PhaseChaitin::Split`                                                                                                                                    | `libjvm.dylib`             |
|  0.1% |                  3 | `PhaseIdealLoop::build_loop_late`                                                                                                                        | `libjvm.dylib`             |
|  0.1% |                  3 | `PhaseLive::compute`                                                                                                                                     | `libjvm.dylib`             |
|  0.1% |                  3 | `_platform_memset`                                                                                                                                       | `libsystem_platform.dylib` |
|  0.1% |                  2 | `ClassFileParser::skip_over_field_signature`                                                                                                             | `libjvm.dylib`             |
|  0.1% |                  2 | `ClassVerifier::verify_method`                                                                                                                           | `libjvm.dylib`             |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Wall clock samples | Function                                                                                                                                                 | Location                   |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| 47.4% |              1,345 | `__psynch_cvwait`                                                                                                                                        | `libsystem_kernel.dylib`   |
| 36.2% |              1,026 | `semaphore_wait_trap`                                                                                                                                    | `libsystem_kernel.dylib`   |
|  3.5% |                 98 | `__ulock_wait`                                                                                                                                           | `libsystem_kernel.dylib`   |
|  3.5% |                 98 | `mach_msg2_trap`                                                                                                                                         | `libsystem_kernel.dylib`   |
|  0.4% |                 12 | `__psynch_mutexwait`                                                                                                                                     | `libsystem_kernel.dylib`   |
|  0.4% |                 10 | `inflate_fast`                                                                                                                                           | `libzip.dylib`             |
|  0.2% |                  6 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`             |
|  0.2% |                  5 | `SymbolTable::do_lookup`                                                                                                                                 | `libjvm.dylib`             |
|  0.1% |                  3 | `InstanceKlass::find_method_index`                                                                                                                       | `libjvm.dylib`             |
|  0.1% |                  3 | `_platform_memset`                                                                                                                                       | `libsystem_platform.dylib` |
|  0.1% |                  2 | `ClassFileParser::skip_over_field_signature`                                                                                                             | `libjvm.dylib`             |
|  0.1% |                  2 | `ClassVerifier::verify_method`                                                                                                                           | `libjvm.dylib`             |
|  0.1% |                  2 | `CodeCache::make_marked_nmethods_deoptimized`                                                                                                            | `libjvm.dylib`             |
|  0.1% |                  2 | `Dict::doubhash`                                                                                                                                         | `libjvm.dylib`             |
|  0.1% |                  2 | `SymbolTable::lookup_only`                                                                                                                               | `libjvm.dylib`             |
|  0.1% |                  2 | `__psynch_cvbroad`                                                                                                                                       | `libsystem_kernel.dylib`   |
|  0.1% |                  2 | `fwd_copy_again`                                                                                                                                         | `libjvm.dylib`             |
|  0.1% |                  2 | `inflate`                                                                                                                                                | `libzip.dylib`             |
|  0.1% |                  2 | `sys_icache_invalidate`                                                                                                                                  | `libsystem_platform.dylib` |
| <0.1% |                  1 | `Arena::contains`                                                                                                                                        | `libjvm.dylib`             |

##### Compiler

|     % | Wall clock samples | Function                                         | Location       |
| ----: | -----------------: | ------------------------------------------------ | -------------- |
|  0.2% |                  5 | `IndexSetIterator::advance_and_next`             | `libjvm.dylib` |
|  0.2% |                  5 | `PhaseChaitin::elide_copy`                       | `libjvm.dylib` |
|  0.1% |                  3 | `IntervalWalker::walk_to`                        | `libjvm.dylib` |
|  0.1% |                  3 | `LinearScanWalker::alloc_free_reg`               | `libjvm.dylib` |
|  0.1% |                  3 | `PhaseAggressiveCoalesce::insert_copies`         | `libjvm.dylib` |
|  0.1% |                  3 | `PhaseChaitin::Split`                            | `libjvm.dylib` |
|  0.1% |                  3 | `PhaseIdealLoop::build_loop_late`                | `libjvm.dylib` |
|  0.1% |                  3 | `PhaseLive::compute`                             | `libjvm.dylib` |
|  0.1% |                  2 | `LIRGenerator::state_for`                        | `libjvm.dylib` |
|  0.1% |                  2 | `Matcher::xform`                                 | `libjvm.dylib` |
|  0.1% |                  2 | `PhaseCFG::partial_latency_of_defs`              | `libjvm.dylib` |
|  0.1% |                  2 | `PhaseChaitin::build_ifg_physical`               | `libjvm.dylib` |
|  0.1% |                  2 | `PhaseIterGVN::optimize`                         | `libjvm.dylib` |
|  0.1% |                  2 | `RegMask::is_UP`                                 | `libjvm.dylib` |
|  0.1% |                  2 | `ValueStack::values_do`                          | `libjvm.dylib` |
| <0.1% |                  1 | `Assembler::operand_valid_for_add_sub_immediate` | `libjvm.dylib` |
| <0.1% |                  1 | `Assembler::operand_valid_for_logical_immediate` | `libjvm.dylib` |
| <0.1% |                  1 | `BlockListBuilder::set_leaders`                  | `libjvm.dylib` |
| <0.1% |                  1 | `CmpPNode::Opcode`                               | `libjvm.dylib` |
| <0.1% |                  1 | `CodeBuffer::initialize_section_size`            | `libjvm.dylib` |

##### Ours

|     % | Wall clock samples | Function                                                                                                                    | Location                                                                                                |
| ----: | -----------------: | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| <0.1% |                  1 | `<init>(ClassId)`                                                                                                           | `org.jetbrains.kotlin.fir.symbols.impl.ConeClassLikeLookupTagImpl`                                      |
| <0.1% |                  1 | `<init>(ControlFlowGraph, int, DefaultConstructorMarker)`                                                                   | `org.jetbrains.kotlin.fir.resolve.dfa.cfg.CFGNode`                                                      |
| <0.1% |                  1 | `IrSimpleTypeImpl(IrClassifierSymbol, SimpleTypeNullability, List, List, KotlinType)`                                       | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt`                                                 |
| <0.1% |                  1 | `access$2702(ProtoBuf$Annotation$Argument$Value, int)`                                                                      | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`                                      |
| <0.1% |                  1 | `check(CheckerContext, DiagnosticReporter, FirDeclaration)`                                                                 | `org.jetbrains.kotlin.fir.analysis.jvm.checkers.declaration.FirJvmInvalidAndDangerousCharactersChecker` |
| <0.1% |                  1 | `check(CheckerContext, DiagnosticReporter, FirResolvedQualifier)`                                                           | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker`                   |
| <0.1% |                  1 | `compareTo(TowerGroup)`                                                                                                     | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`                                               |
| <0.1% |                  1 | `findClass(JavaClassFinder$Request, GlobalSearchScope)`                                                                     | `org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade$CliFinder`                                        |
| <0.1% |                  1 | `fullyExpandedType(SessionHolder, ConeKotlinType)`                                                                          | `org.jetbrains.kotlin.fir.resolve.TypeExpansionUtilsKt`                                                 |
| <0.1% |                  1 | `getBoundsNullability(TypeParameterMarker)`                                                                                 | `org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts`                                 |
| <0.1% |                  1 | `getCallableId()`                                                                                                           | `org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`                                               |
| <0.1% |                  1 | `getFirstClassifierOrNull(FirScope, CallInfo, ConstructorFilter, FirSession, BodyResolveComponents)`                        | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`                                        |
| <0.1% |                  1 | `getLanguageSettingsComponent(FirSession)`                                                                                  | `org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt`                                               |
| <0.1% |                  1 | `getSession()`                                                                                                              | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CallInfo`                                             |
| <0.1% |                  1 | `getTypeAdjustmentForALoadInstructions(AbstractInsnNode[], MethodNode)`                                                     | `org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer`              |
| <0.1% |                  1 | `isEnabled(CheckerContext)`                                                                                                 | `org.jetbrains.kotlin.fir.analysis.checkers.extra.FirUnusedExpressionChecker`                           |
| <0.1% |                  1 | `isExcluded(FirResolvedImport, Name)`                                                                                       | `org.jetbrains.kotlin.fir.scopes.impl.FirAbstractStarImportingScope`                                    |
| <0.1% |                  1 | `markObsoleteInstruction(InsnList, Frame[])`                                                                                | `org.jetbrains.kotlin.codegen.inline.MethodInliner`                                                     |
| <0.1% |                  1 | `processConstraintsIgnoringForksData(ConstraintInjector$Context, ConstraintInjector$TypeCheckerStateForConstraintInjector)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`                            |
| <0.1% |                  1 | `requiresEmptyStackOnEntry(MethodNode)`                                                                                     | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion`                                    |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `<init>(ClassId)` (`org.jetbrains.kotlin.fir.symbols.impl.ConeClassLikeLookupTagImpl`)

|      % | Wall clock samples | Location                                                              |
| -----: | -----------------: | --------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.symbols.impl.ConeClassLikeLookupTagImpl:17` |

##### `IrSimpleTypeImpl(IrClassifierSymbol, SimpleTypeNullability, List, List, KotlinType)` (`org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt`)

|      % | Wall clock samples | Location                                                   |
| -----: | -----------------: | ---------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt:97` |

##### `access$2702(ProtoBuf$Annotation$Argument$Value, int)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`)

|      % | Wall clock samples | Location                                                                |
| -----: | -----------------: | ----------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value:2332` |

##### `check(CheckerContext, DiagnosticReporter, FirDeclaration)` (`org.jetbrains.kotlin.fir.analysis.jvm.checkers.declaration.FirJvmInvalidAndDangerousCharactersChecker`)

|      % | Wall clock samples | Location                                                                                                   |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.analysis.jvm.checkers.declaration.FirJvmInvalidAndDangerousCharactersChecker:25` |

##### `check(CheckerContext, DiagnosticReporter, FirResolvedQualifier)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker`)

|      % | Wall clock samples | Location                                                                                 |
| -----: | -----------------: | ---------------------------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker:28` |

##### `compareTo(TowerGroup)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`)

|      % | Wall clock samples | Location                                                      |
| -----: | -----------------: | ------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup:302` |

##### `findClass(JavaClassFinder$Request, GlobalSearchScope)` (`org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade$CliFinder`)

|      % | Wall clock samples | Location                                                             |
| -----: | -----------------: | -------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade$CliFinder:538` |

##### `fullyExpandedType(SessionHolder, ConeKotlinType)` (`org.jetbrains.kotlin.fir.resolve.TypeExpansionUtilsKt`)

|      % | Wall clock samples | Location                                                   |
| -----: | -----------------: | ---------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.resolve.TypeExpansionUtilsKt:98` |

##### `getBoundsNullability(TypeParameterMarker)` (`org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts`)

|      % | Wall clock samples | Location                                                                    |
| -----: | -----------------: | --------------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts:315` |

##### `getCallableId()` (`org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`)

|      % | Wall clock samples | Location                                                     |
| -----: | -----------------: | ------------------------------------------------------------ |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol:30` |

##### `getFirstClassifierOrNull(FirScope, CallInfo, ConstructorFilter, FirSession, BodyResolveComponents)` (`org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`)

|      % | Wall clock samples | Location                                                            |
| -----: | -----------------: | ------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt:89` |

##### `getLanguageSettingsComponent(FirSession)` (`org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt`)

|      % | Wall clock samples | Location                                                     |
| -----: | -----------------: | ------------------------------------------------------------ |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt:16` |

##### `getSession()` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CallInfo`)

|      % | Wall clock samples | Location                                                       |
| -----: | -----------------: | -------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CallInfo:47` |

##### `getTypeAdjustmentForALoadInstructions(AbstractInsnNode[], MethodNode)` (`org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer`)

|      % | Wall clock samples | Location                                                                                      |
| -----: | -----------------: | --------------------------------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer:91` |

##### `isEnabled(CheckerContext)` (`org.jetbrains.kotlin.fir.analysis.checkers.extra.FirUnusedExpressionChecker`)

|      % | Wall clock samples | Location                                                                         |
| -----: | -----------------: | -------------------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.analysis.checkers.extra.FirUnusedExpressionChecker:19` |

##### `isExcluded(FirResolvedImport, Name)` (`org.jetbrains.kotlin.fir.scopes.impl.FirAbstractStarImportingScope`)

|      % | Wall clock samples | Location                                                                |
| -----: | -----------------: | ----------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.fir.scopes.impl.FirAbstractStarImportingScope:32` |

##### `markObsoleteInstruction(InsnList, Frame[])` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`)

|      % | Wall clock samples | Location                                                 |
| -----: | -----------------: | -------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.codegen.inline.MethodInliner:1285` |

##### `processConstraintsIgnoringForksData(ConstraintInjector$Context, ConstraintInjector$TypeCheckerStateForConstraintInjector)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

|      % | Wall clock samples | Location                                                                         |
| -----: | -----------------: | -------------------------------------------------------------------------------- |
| 100.0% |                  1 | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector:173` |

##### `requiresEmptyStackOnEntry(MethodNode)` (`org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion`)

|      % | Wall clock samples | Location                                                                 |
| -----: | -----------------: | ------------------------------------------------------------------------ |
| 100.0% |                  1 | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion:468` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                  | Location                 |
| ----: | -----------------: | ----------------------- | ------------------------ |
| 78.2% |              1,052 | `PlatformMonitor::wait` | `libjvm.dylib`           |
|  7.3% |                 98 | `PlatformEvent::park`   | `libjvm.dylib`           |
|  7.3% |                 98 | `Profiler::timerLoop`   | `libasyncProfiler.dylib` |
|  7.2% |                 97 | `Parker::park`          | `libjvm.dylib`           |

##### `semaphore_wait_trap` (`libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                           | Location       |
| ----: | -----------------: | -------------------------------- | -------------- |
| 89.7% |                920 | `WorkerThread::run`              | `libjvm.dylib` |
|  9.6% |                 98 | `os::signal_wait`                | `libjvm.dylib` |
|  0.5% |                  5 | `WorkerThreads::run_task`        | `libjvm.dylib` |
|  0.3% |                  3 | `GenericWaitBarrier::Cell::wait` | `libjvm.dylib` |

##### `__ulock_wait` (`libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller                    | Location       |
| -----: | -----------------: | ------------------------- | -------------- |
| 100.0% |                 98 | `CallJavaMainInNewThread` | `libjli.dylib` |

##### `mach_msg2_trap` (`libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                 |
| -----: | -----------------: | -------------------- | ------------------------ |
| 100.0% |                 98 | `mach_msg_overwrite` | `libsystem_kernel.dylib` |

##### `__psynch_mutexwait` (`libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller                              | Location                  |
| -----: | -----------------: | ----------------------------------- | ------------------------- |
| 100.0% |                 12 | `_pthread_mutex_firstfit_lock_slow` | `libsystem_pthread.dylib` |

##### `inflate_fast` (`libzip.dylib`)

|      % | Wall clock samples | Caller                                          | Location       |
| -----: | -----------------: | ----------------------------------------------- | -------------- |
| 100.0% |                 10 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `libzip.dylib` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                             | Location       |
| ----: | -----------------: | -------------------------------------------------- | -------------- |
| 83.3% |                  5 | `DebugInformationRecorder::describe_scope`         | `libjvm.dylib` |
| 16.7% |                  1 | `DebugInformationRecorder::serialize_scope_values` | `libjvm.dylib` |

##### `IndexSetIterator::advance_and_next` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                                             | Location       |
| ----: | -----------------: | ------------------------------------------------------------------ | -------------- |
| 20.0% |                  1 | `PhaseChaitin::Simplify`                                           | `libjvm.dylib` |
| 20.0% |                  1 | `PhaseChaitin::remove_bound_register_from_interfering_live_ranges` | `libjvm.dylib` |
| 20.0% |                  1 | `PhaseIFG::SquareUp`                                               | `libjvm.dylib` |
| 20.0% |                  1 | `PhaseIFG::re_insert`                                              | `libjvm.dylib` |
| 20.0% |                  1 | `PhaseIFG::remove_node`                                            | `libjvm.dylib` |

##### `PhaseChaitin::elide_copy` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                     | Location       |
| -----: | -----------------: | ------------------------------------------ | -------------- |
| 100.0% |                  5 | `PhaseChaitin::post_allocate_copy_removal` | `libjvm.dylib` |

##### `SymbolTable::do_lookup` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                         | Location       |
| ----: | -----------------: | ---------------------------------------------- | -------------- |
| 60.0% |                  3 | `SymbolTable::lookup_only`                     | `libjvm.dylib` |
| 20.0% |                  1 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |
| 20.0% |                  1 | `SymbolTable::new_symbol`                      | `libjvm.dylib` |

##### `InstanceKlass::find_method_index` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                  | Location       |
| ----: | -----------------: | --------------------------------------- | -------------- |
| 66.7% |                  2 | `InstanceKlass::uncached_lookup_method` | `libjvm.dylib` |
| 33.3% |                  1 | `InstanceKlass::find_method`            | `libjvm.dylib` |

##### `IntervalWalker::walk_to` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                        | Location       |
| ----: | -----------------: | ----------------------------- | -------------- |
| 66.7% |                  2 | `IntervalWalker::walk_to`     | `libjvm.dylib` |
| 33.3% |                  1 | `LinearScan::compute_oop_map` | `libjvm.dylib` |

##### `LinearScanWalker::alloc_free_reg` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                  3 | `LinearScanWalker::activate_current` | `libjvm.dylib` |

##### `PhaseAggressiveCoalesce::insert_copies` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseChaitin::Split` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                  3 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseLive::compute` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `_platform_memset` (`libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                        | Location       |
| ----: | -----------------: | ----------------------------- | -------------- |
| 33.3% |                  1 | `Compilation::compile_method` | `libjvm.dylib` |
| 33.3% |                  1 | `MarkBitMap::do_clear`        | `libjvm.dylib` |
| 33.3% |                  1 | `ciEnv::ciEnv`                | `libjvm.dylib` |

##### `ClassFileParser::skip_over_field_signature` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                       | Location       |
| -----: | -----------------: | -------------------------------------------- | -------------- |
| 100.0% |                  2 | `ClassFileParser::parse_localvariable_table` | `libjvm.dylib` |

##### `ClassVerifier::verify_method` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                        | Location       |
| -----: | -----------------: | ----------------------------- | -------------- |
| 100.0% |                  2 | `ClassVerifier::verify_class` | `libjvm.dylib` |

##### `CodeCache::make_marked_nmethods_deoptimized` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                  | Location       |
| -----: | -----------------: | --------------------------------------- | -------------- |
| 100.0% |                  2 | `Deoptimization::deoptimize_all_marked` | `libjvm.dylib` |

##### `Dict::doubhash` (`libjvm.dylib`)

|      % | Wall clock samples | Caller         | Location       |
| -----: | -----------------: | -------------- | -------------- |
| 100.0% |                  2 | `Dict::Insert` | `libjvm.dylib` |

##### `SymbolTable::lookup_only` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                         | Location       |
| -----: | -----------------: | ---------------------------------------------- | -------------- |
| 100.0% |                  2 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |

##### `__psynch_cvbroad` (`libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                  2 | `CompileBroker::create_compile_task` | `libjvm.dylib` |

##### `fwd_copy_again` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                          | Location       |
| -----: | -----------------: | ----------------------------------------------- | -------------- |
| 100.0% |                  2 | `G1ParScanThreadState::trim_queue_to_threshold` | `libjvm.dylib` |

##### `inflate` (`libzip.dylib`)

|      % | Wall clock samples | Caller                                          | Location       |
| -----: | -----------------: | ----------------------------------------------- | -------------- |
| 100.0% |                  2 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `libzip.dylib` |

##### `sys_icache_invalidate` (`libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                           | Location       |
| ----: | -----------------: | -------------------------------- | -------------- |
| 50.0% |                  1 | `CompiledIC::set_to_monomorphic` | `libjvm.dylib` |
| 50.0% |                  1 | `ICStub::finalize`               | `libjvm.dylib` |

##### `LIRGenerator::state_for` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                           | Location       |
| -----: | -----------------: | -------------------------------- | -------------- |
| 100.0% |                  2 | `LIRGenerator::do_ProfileInvoke` | `libjvm.dylib` |

##### `Matcher::xform` (`libjvm.dylib`)

|      % | Wall clock samples | Caller           | Location       |
| -----: | -----------------: | ---------------- | -------------- |
| 100.0% |                  2 | `Matcher::match` | `libjvm.dylib` |

##### `PhaseCFG::partial_latency_of_defs` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                         | Location       |
| -----: | -----------------: | ------------------------------ | -------------- |
| 100.0% |                  2 | `PhaseCFG::global_code_motion` | `libjvm.dylib` |

##### `PhaseChaitin::build_ifg_physical` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  2 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                 | Location       |
| ----: | -----------------: | -------------------------------------- | -------------- |
| 50.0% |                  1 | `Compile::Optimize`                    | `libjvm.dylib` |
| 50.0% |                  1 | `PhaseMacroExpand::expand_macro_nodes` | `libjvm.dylib` |

##### `RegMask::is_UP` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                             | Location       |
| ----: | -----------------: | ---------------------------------- | -------------- |
| 50.0% |                  1 | `PhaseChaitin::build_ifg_physical` | `libjvm.dylib` |
| 50.0% |                  1 | `PhaseChaitin::raise_pressure`     | `libjvm.dylib` |

##### `ValueStack::values_do` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                           | Location       |
| ----: | -----------------: | -------------------------------- | -------------- |
| 50.0% |                  1 | `SubstitutionResolver::block_do` | `libjvm.dylib` |
| 50.0% |                  1 | `UseCountComputer::block_do`     | `libjvm.dylib` |

##### `Arena::contains` (`libjvm.dylib`)

|      % | Wall clock samples | Caller           | Location       |
| -----: | -----------------: | ---------------- | -------------- |
| 100.0% |                  1 | `Matcher::match` | `libjvm.dylib` |

##### `Assembler::operand_valid_for_add_sub_immediate` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                | Location       |
| -----: | -----------------: | --------------------- | -------------- |
| 100.0% |                  1 | `State::_sub_Op_ConL` | `libjvm.dylib` |

##### `Assembler::operand_valid_for_logical_immediate` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  1 | `MacroAssembler::mov_immediate64` | `libjvm.dylib` |

##### `BlockListBuilder::set_leaders` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                  1 | `BlockListBuilder::BlockListBuilder` | `libjvm.dylib` |

##### `CmpPNode::Opcode` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  1 | `ConnectionGraph::compute_escape` | `libjvm.dylib` |

##### `CodeBuffer::initialize_section_size` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                        | Location       |
| -----: | -----------------: | ----------------------------- | -------------- |
| 100.0% |                  1 | `Compilation::emit_code_body` | `libjvm.dylib` |

##### `<init>(ClassId)` (`org.jetbrains.kotlin.fir.symbols.impl.ConeClassLikeLookupTagImpl`)

|      % | Wall clock samples | Caller                 | Location                                                 |
| -----: | -----------------: | ---------------------- | -------------------------------------------------------- |
| 100.0% |                  1 | `toLookupTag(ClassId)` | `org.jetbrains.kotlin.fir.types.TypeConstructionUtilsKt` |

##### `<init>(ControlFlowGraph, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.fir.resolve.dfa.cfg.CFGNode`)

|      % | Wall clock samples | Caller                                           | Location                                                        |
| -----: | -----------------: | ------------------------------------------------ | --------------------------------------------------------------- |
| 100.0% |                  1 | `<init>(ControlFlowGraph, FirFunctionCall, int)` | `org.jetbrains.kotlin.fir.resolve.dfa.cfg.FunctionCallExitNode` |

##### `IrSimpleTypeImpl(IrClassifierSymbol, SimpleTypeNullability, List, List, KotlinType)` (`org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt`)

|      % | Wall clock samples | Caller                                                                                                     | Location                                                |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                  1 | `IrSimpleTypeImpl$default(IrClassifierSymbol, SimpleTypeNullability, List, List, KotlinType, int, Object)` | `org.jetbrains.kotlin.ir.types.impl.IrSimpleTypeImplKt` |

##### `access$2702(ProtoBuf$Annotation$Argument$Value, int)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`)

|      % | Wall clock samples | Caller           | Location                                                                   |
| -----: | -----------------: | ---------------- | -------------------------------------------------------------------------- |
| 100.0% |                  1 | `buildPartial()` | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value$Builder` |

##### `check(CheckerContext, DiagnosticReporter, FirDeclaration)` (`org.jetbrains.kotlin.fir.analysis.jvm.checkers.declaration.FirJvmInvalidAndDangerousCharactersChecker`)

|      % | Wall clock samples | Caller                                                 | Location                                                                                        |
| -----: | -----------------: | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| 100.0% |                  1 | `visitTypeParameter(FirTypeParameter, CheckerContext)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.DeclarationCheckersDiagnosticComponent` |

##### `check(CheckerContext, DiagnosticReporter, FirResolvedQualifier)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker`)

|      % | Wall clock samples | Caller                                                    | Location                                                                              |
| -----: | -----------------: | --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% |                  1 | `check(CheckerContext, DiagnosticReporter, FirStatement)` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirOptInUsageQualifierChecker` |

##### `compareTo(TowerGroup)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`)

|      % | Wall clock samples | Caller                                                 | Location                                                                                 |
| -----: | -----------------: | ------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| 100.0% |                  1 | `compareTo(TowerResolveManager$SuspendedResolverTask)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager$SuspendedResolverTask` |

##### `findClass(JavaClassFinder$Request, GlobalSearchScope)` (`org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade$CliFinder`)

|      % | Wall clock samples | Caller                                                  | Location                                               |
| -----: | -----------------: | ------------------------------------------------------- | ------------------------------------------------------ |
| 100.0% |                  1 | `findClass(JavaClassFinder$Request, GlobalSearchScope)` | `org.jetbrains.kotlin.resolve.jvm.KotlinJavaPsiFacade` |

##### `fullyExpandedType(SessionHolder, ConeKotlinType)` (`org.jetbrains.kotlin.fir.resolve.TypeExpansionUtilsKt`)

|      % | Wall clock samples | Caller                                                          | Location                                                                                          |
| -----: | -----------------: | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 100.0% |                  1 | `check(CheckerContext, DiagnosticReporter, FirResolvedTypeRef)` | `org.jetbrains.kotlin.fir.analysis.checkers.type.FirMissingDependencyClassInTypeAliasTypeChecker` |

##### `getBoundsNullability(TypeParameterMarker)` (`org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts`)

|      % | Wall clock samples | Caller                                                                                                     | Location                                                                |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |                  1 | `extractQualifiersFromAnnotations(AbstractSignatureParts$TypeAndDefaultQualifiers, JavaDefaultQualifiers)` | `org.jetbrains.kotlin.load.java.typeEnhancement.AbstractSignatureParts` |

##### `getCallableId()` (`org.jetbrains.kotlin.fir.symbols.impl.FirFunctionSymbol`)

|      % | Wall clock samples | Caller                                                       | Location                                                                                |
| -----: | -----------------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| 100.0% |                  1 | `check(CheckerContext, DiagnosticReporter, FirFunctionCall)` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirTrimMarginBlankPrefixChecker` |

##### `getFirstClassifierOrNull(FirScope, CallInfo, ConstructorFilter, FirSession, BodyResolveComponents)` (`org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt`)

|      % | Wall clock samples | Caller                                                                                               | Location                                                         |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |                  1 | `processConstructorsByName(FirScope, CallInfo, BodyResolveComponents, ConstructorFilter, Function1)` | `org.jetbrains.kotlin.fir.resolve.calls.ConstructorProcessingKt` |

##### `getLanguageSettingsComponent(FirSession)` (`org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt`)

|      % | Wall clock samples | Caller                                   | Location                                                  |
| -----: | -----------------: | ---------------------------------------- | --------------------------------------------------------- |
| 100.0% |                  1 | `getLanguageVersionSettings(FirSession)` | `org.jetbrains.kotlin.fir.FirLanguageSettingsComponentKt` |

##### `getSession()` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CallInfo`)

|      % | Wall clock samples | Caller                                                                                    | Location                                                   |
| -----: | -----------------: | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 100.0% |                  1 | `isVisible(FirVisibilityChecker, FirMemberDeclaration, CallInfo, FirExpression, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.VisibilityUtilsKt` |

##### `getTypeAdjustmentForALoadInstructions(AbstractInsnNode[], MethodNode)` (`org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer`)

|      % | Wall clock samples | Caller                          | Location                                                                                   |
| -----: | -----------------: | ------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |                  1 | `transform(String, MethodNode)` | `org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer` |

##### `isEnabled(CheckerContext)` (`org.jetbrains.kotlin.fir.analysis.checkers.extra.FirUnusedExpressionChecker`)

|      % | Wall clock samples | Caller                                                      | Location                                                                      |
| -----: | -----------------: | ----------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 100.0% |                  1 | `check(CheckerContext, DiagnosticReporter, FirDeclaration)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirUnusedCheckerBase` |

##### `isExcluded(FirResolvedImport, Name)` (`org.jetbrains.kotlin.fir.scopes.impl.FirAbstractStarImportingScope`)

|      % | Wall clock samples | Caller                                     | Location                                                                       |
| -----: | -----------------: | ------------------------------------------ | ------------------------------------------------------------------------------ |
| 100.0% |                  1 | `processPropertiesByName(Name, Function1)` | `org.jetbrains.kotlin.fir.scopes.impl.FirSingleLevelDefaultStarImportingScope` |

##### `markObsoleteInstruction(InsnList, Frame[])` (`org.jetbrains.kotlin.codegen.inline.MethodInliner`)

|      % | Wall clock samples | Caller                                                        | Location                                            |
| -----: | -----------------: | ------------------------------------------------------------- | --------------------------------------------------- |
| 100.0% |                  1 | `markPlacesForInlineAndRemoveInlinable(MethodNode, Map, int)` | `org.jetbrains.kotlin.codegen.inline.MethodInliner` |

##### `processConstraintsIgnoringForksData(ConstraintInjector$Context, ConstraintInjector$TypeCheckerStateForConstraintInjector)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector`)

|      % | Wall clock samples | Caller                                                                                                     | Location                                                                     |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |                  1 | `processConstraints(ConstraintInjector$Context, ConstraintInjector$TypeCheckerStateForConstraintInjector)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `requiresEmptyStackOnEntry(MethodNode)` (`org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion`)

|      % | Wall clock samples | Caller                                                                    | Location                                                             |
| -----: | -----------------: | ------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 100.0% |                  1 | `access$requiresEmptyStackOnEntry(IrInlineCodegen$Companion, MethodNode)` | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion` |

### Total wall clock samples

Functions with the most samples collected within the function and its callees.

|     % | Wall clock samples | Function                                   | Location                  |
| ----: | -----------------: | ------------------------------------------ | ------------------------- |
| 82.9% |              2,349 | `_pthread_start`                           | `libsystem_pthread.dylib` |
| 82.9% |              2,349 | `thread_start`                             | `libsystem_pthread.dylib` |
| 79.4% |              2,250 | `Thread::call_run`                         | `libjvm.dylib`            |
| 79.4% |              2,250 | `thread_native_entry`                      | `libjvm.dylib`            |
| 47.4% |              1,345 | `__psynch_cvwait`                          | `libsystem_kernel.dylib`  |
| 37.2% |              1,056 | `PlatformMonitor::wait`                    | `libjvm.dylib`            |
| 36.2% |              1,026 | `semaphore_wait_trap`                      | `libsystem_kernel.dylib`  |
| 32.8% |                930 | `WorkerThread::run`                        | `libjvm.dylib`            |
| 29.3% |                830 | `JavaThread::thread_main_inner`            | `libjvm.dylib`            |
| 27.4% |                777 | `Monitor::wait_without_safepoint_check`    | `libjvm.dylib`            |
| 12.0% |                341 | `CompileBroker::compiler_thread_loop`      | `libjvm.dylib`            |
| 10.4% |                294 | `ConcurrentGCThread::run`                  | `libjvm.dylib`            |
|  9.8% |                279 | `Monitor::wait`                            | `libjvm.dylib`            |
|  6.9% |                196 | `JLI_Launch`                               | `libjli.dylib`            |
|  6.9% |                196 | `main`                                     | `java`                    |
|  6.3% |                178 | `CompileQueue::get`                        | `libjvm.dylib`            |
|  5.7% |                163 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib`            |
|  4.0% |                112 | `C2Compiler::compile_method`               | `libjvm.dylib`            |
|  4.0% |                112 | `Compile::Compile`                         | `libjvm.dylib`            |
|  3.5% |                 99 | `unknown`                                  | `<unknown>`               |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Wall clock samples | Function                                | Location                  |
| ----: | -----------------: | --------------------------------------- | ------------------------- |
| 82.9% |              2,349 | `_pthread_start`                        | `libsystem_pthread.dylib` |
| 82.9% |              2,349 | `thread_start`                          | `libsystem_pthread.dylib` |
| 79.4% |              2,250 | `Thread::call_run`                      | `libjvm.dylib`            |
| 79.4% |              2,250 | `thread_native_entry`                   | `libjvm.dylib`            |
| 47.4% |              1,345 | `__psynch_cvwait`                       | `libsystem_kernel.dylib`  |
| 37.2% |              1,056 | `PlatformMonitor::wait`                 | `libjvm.dylib`            |
| 36.2% |              1,026 | `semaphore_wait_trap`                   | `libsystem_kernel.dylib`  |
| 32.8% |                930 | `WorkerThread::run`                     | `libjvm.dylib`            |
| 29.3% |                830 | `JavaThread::thread_main_inner`         | `libjvm.dylib`            |
| 27.4% |                777 | `Monitor::wait_without_safepoint_check` | `libjvm.dylib`            |
| 10.4% |                294 | `ConcurrentGCThread::run`               | `libjvm.dylib`            |
|  9.8% |                279 | `Monitor::wait`                         | `libjvm.dylib`            |
|  6.9% |                196 | `JLI_Launch`                            | `libjli.dylib`            |
|  6.9% |                196 | `main`                                  | `java`                    |
|  3.5% |                 99 | `unknown`                               | `<unknown>`               |
|  3.5% |                 98 | `CFRunLoopRunSpecific`                  | `CoreFoundation`          |
|  3.5% |                 98 | `CallJavaMainInNewThread`               | `libjli.dylib`            |
|  3.5% |                 98 | `ContinueInNewThread`                   | `libjli.dylib`            |
|  3.5% |                 98 | `CreateExecutionEnvironment`            | `libjli.dylib`            |
|  3.5% |                 98 | `JVM_MonitorWait`                       | `libjvm.dylib`            |

##### Compiler

|     % | Wall clock samples | Function                                   | Location       |
| ----: | -----------------: | ------------------------------------------ | -------------- |
| 12.0% |                341 | `CompileBroker::compiler_thread_loop`      | `libjvm.dylib` |
|  6.3% |                178 | `CompileQueue::get`                        | `libjvm.dylib` |
|  5.7% |                163 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |
|  4.0% |                112 | `C2Compiler::compile_method`               | `libjvm.dylib` |
|  4.0% |                112 | `Compile::Compile`                         | `libjvm.dylib` |
|  2.1% |                 59 | `Compile::Code_Gen`                        | `libjvm.dylib` |
|  1.7% |                 49 | `Compilation::Compilation`                 | `libjvm.dylib` |
|  1.7% |                 49 | `Compilation::compile_method`              | `libjvm.dylib` |
|  1.6% |                 46 | `Compilation::compile_java_method`         | `libjvm.dylib` |
|  1.4% |                 39 | `Compile::Optimize`                        | `libjvm.dylib` |
|  1.3% |                 36 | `PhaseChaitin::Register_Allocate`          | `libjvm.dylib` |
|  0.7% |                 21 | `Compilation::emit_lir`                    | `libjvm.dylib` |
|  0.7% |                 21 | `PhaseIdealLoop::optimize`                 | `libjvm.dylib` |
|  0.6% |                 17 | `PhaseIdealLoop::PhaseIdealLoop`           | `libjvm.dylib` |
|  0.6% |                 17 | `PhaseIdealLoop::build_and_optimize`       | `libjvm.dylib` |
|  0.5% |                 15 | `LinearScan::do_linear_scan`               | `libjvm.dylib` |
|  0.5% |                 14 | `Compilation::build_hir`                   | `libjvm.dylib` |
|  0.4% |                 12 | `PhaseIterGVN::optimize`                   | `libjvm.dylib` |
|  0.4% |                 11 | `Compilation::emit_code_body`              | `libjvm.dylib` |
|  0.4% |                 10 | `Compile::optimize_loops`                  | `libjvm.dylib` |

##### Ours

|    % | Wall clock samples | Function                                                                                                                                      | Location                                                    |
| ---: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 3.4% |                 95 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.preloading.Preloader`                 |
| 3.4% |                 95 | `run(String[])`                                                                                                                               | `org.jetbrains.kotlin.preloading.Preloader`                 |
| 2.8% |                 79 | `doMain(CLICompiler, String[])`                                                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| 2.8% |                 79 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)`                                            | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| 2.8% |                 79 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| 2.8% |                 79 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`      |
| 2.8% |                 78 | `doMainNoExit(CLICompiler, String[], MessageRenderer)`                                                                                        | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| 2.8% |                 78 | `exec(PrintStream, MessageRenderer, String[])`                                                                                                | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 2.8% |                 78 | `exec(PrintStream, Services, MessageRenderer, String[])`                                                                                      | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 2.7% |                 77 | `exec(MessageCollector, Services, CommonCompilerArguments)`                                                                                   | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 2.6% |                 75 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)`                                                                        | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| 2.6% |                 75 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)`                                                                         | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| 2.6% |                 75 | `execImpl(MessageCollector, Services, CommonCompilerArguments)`                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 2.6% |                 74 | `execute(CommonCompilerArguments, Services, MessageCollector)`                                                                                | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 2.6% |                 74 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 2.6% |                 74 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)`                                           | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 2.6% |                 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |
| 2.6% |                 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`     |
| 2.6% |                 74 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)`                                                                          | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`        |
| 2.6% |                 74 | `phaseBody(LoggingContext, Object)`                                                                                                           | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`           |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`libsystem_pthread.dylib`)

|      % | Wall clock samples | Caller         | Location                  |
| -----: | -----------------: | -------------- | ------------------------- |
| 100.0% |              2,349 | `thread_start` | `libsystem_pthread.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                | Location       |
| -----: | -----------------: | --------------------- | -------------- |
| 100.0% |              2,250 | `thread_native_entry` | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

|      % | Wall clock samples | Caller           | Location                  |
| -----: | -----------------: | ---------------- | ------------------------- |
| 100.0% |              2,250 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `__psynch_cvwait` (`libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                  | Location                 |
| ----: | -----------------: | ----------------------- | ------------------------ |
| 78.2% |              1,052 | `PlatformMonitor::wait` | `libjvm.dylib`           |
|  7.3% |                 98 | `PlatformEvent::park`   | `libjvm.dylib`           |
|  7.3% |                 98 | `Profiler::timerLoop`   | `libasyncProfiler.dylib` |
|  7.2% |                 97 | `Parker::park`          | `libjvm.dylib`           |

##### `PlatformMonitor::wait` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                  | Location       |
| ----: | -----------------: | --------------------------------------- | -------------- |
| 73.6% |                777 | `Monitor::wait_without_safepoint_check` | `libjvm.dylib` |
| 26.4% |                279 | `Monitor::wait`                         | `libjvm.dylib` |

##### `semaphore_wait_trap` (`libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                           | Location       |
| ----: | -----------------: | -------------------------------- | -------------- |
| 89.7% |                920 | `WorkerThread::run`              | `libjvm.dylib` |
|  9.6% |                 98 | `os::signal_wait`                | `libjvm.dylib` |
|  0.5% |                  5 | `WorkerThreads::run_task`        | `libjvm.dylib` |
|  0.3% |                  3 | `GenericWaitBarrier::Cell::wait` | `libjvm.dylib` |

##### `WorkerThread::run` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                930 | `Thread::call_run` | `libjvm.dylib` |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                830 | `Thread::call_run` | `libjvm.dylib` |

##### `Monitor::wait_without_safepoint_check` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                                        | Location       |
| ----: | -----------------: | ------------------------------------------------------------- | -------------- |
| 12.6% |                 98 | `G1ServiceThread::wait_for_task`                              | `libjvm.dylib` |
| 12.6% |                 98 | `MonitorDeflationThread::monitor_deflation_thread_entry`      | `libjvm.dylib` |
| 12.6% |                 98 | `ServiceThread::service_thread_entry`                         | `libjvm.dylib` |
| 12.6% |                 98 | `WatcherThread::sleep`                                        | `libjvm.dylib` |
| 12.5% |                 97 | `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` | `libjvm.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                          | Location       |
| -----: | -----------------: | ------------------------------- | -------------- |
| 100.0% |                341 | `JavaThread::thread_main_inner` | `libjvm.dylib` |

##### `ConcurrentGCThread::run` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                294 | `Thread::call_run` | `libjvm.dylib` |

##### `Monitor::wait` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                            | Location       |
| ----: | -----------------: | --------------------------------- | -------------- |
| 63.4% |                177 | `CompileQueue::get`               | `libjvm.dylib` |
| 35.1% |                 98 | `JVM_WaitForReferencePendingList` | `libjvm.dylib` |
|  1.4% |                  4 | `VMThread::wait_until_executed`   | `libjvm.dylib` |

##### `JLI_Launch` (`libjli.dylib`)

|      % | Wall clock samples | Caller | Location |
| -----: | -----------------: | ------ | -------- |
| 100.0% |                196 | `main` | `java`   |

##### `main` (`java`)

|     % | Wall clock samples | Caller       | Location       |
| ----: | -----------------: | ------------ | -------------- |
| 50.0% |                 98 | `apple_main` | `libjli.dylib` |
| 50.0% |                 98 | `unknown`    | `<unknown>`    |

##### `CompileQueue::get` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                | Location       |
| -----: | -----------------: | ------------------------------------- | -------------- |
| 100.0% |                178 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                | Location       |
| -----: | -----------------: | ------------------------------------- | -------------- |
| 100.0% |                163 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                     | Location       |
| -----: | -----------------: | ------------------------------------------ | -------------- |
| 100.0% |                112 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                       | Location       |
| -----: | -----------------: | ---------------------------- | -------------- |
| 100.0% |                112 | `C2Compiler::compile_method` | `libjvm.dylib` |

##### `unknown` (`<unknown>`)

|    % | Wall clock samples | Caller                  | Location                 |
| ---: | -----------------: | ----------------------- | ------------------------ |
| 1.0% |                  1 | `Profiler::dlopen_hook` | `libasyncProfiler.dylib` |
| 1.0% |                  1 | `unknown`               | `<unknown>`              |

##### `CFRunLoopRunSpecific` (`CoreFoundation`)

|      % | Wall clock samples | Caller                       | Location       |
| -----: | -----------------: | ---------------------------- | -------------- |
| 100.0% |                 98 | `CreateExecutionEnvironment` | `libjli.dylib` |

##### `CallJavaMainInNewThread` (`libjli.dylib`)

|      % | Wall clock samples | Caller                | Location       |
| -----: | -----------------: | --------------------- | -------------- |
| 100.0% |                 98 | `ContinueInNewThread` | `libjli.dylib` |

##### `ContinueInNewThread` (`libjli.dylib`)

|      % | Wall clock samples | Caller       | Location       |
| -----: | -----------------: | ------------ | -------------- |
| 100.0% |                 98 | `JLI_Launch` | `libjli.dylib` |

##### `CreateExecutionEnvironment` (`libjli.dylib`)

|      % | Wall clock samples | Caller       | Location       |
| -----: | -----------------: | ------------ | -------------- |
| 100.0% |                 98 | `JLI_Launch` | `libjli.dylib` |

##### `JVM_MonitorWait` (`libjvm.dylib`)

|      % | Wall clock samples | Caller        | Location           |
| -----: | -----------------: | ------------- | ------------------ |
| 100.0% |                 98 | `wait0(long)` | `java.lang.Object` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Wall clock samples | Caller           | Location                                    |
| -----: | -----------------: | ---------------- | ------------------------------------------- |
| 100.0% |                 95 | `main(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Wall clock samples | Caller           | Location                                               |
| -----: | -----------------: | ---------------- | ------------------------------------------------------ |
| 100.0% |                 79 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Wall clock samples | Caller                          | Location                                                |
| -----: | -----------------: | ------------------------------- | ------------------------------------------------------- |
| 100.0% |                 79 | `doMain(CLICompiler, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Wall clock samples | Caller                         | Location                                             |
| -----: | -----------------: | ------------------------------ | ---------------------------------------------------- |
| 100.0% |                 79 | `invokeStatic(Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000007001008000` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|      % | Wall clock samples | Caller           | Location                                     |
| -----: | -----------------: | ---------------- | -------------------------------------------- |
| 100.0% |                 79 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Wall clock samples | Caller                                                                                             | Location                                                |
| -----: | -----------------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 78 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Wall clock samples | Caller                                                 | Location                                                |
| -----: | -----------------: | ------------------------------------------------------ | ------------------------------------------------------- |
| 100.0% |                 78 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Wall clock samples | Caller                                         | Location                                      |
| -----: | -----------------: | ---------------------------------------------- | --------------------------------------------- |
| 100.0% |                 78 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Wall clock samples | Caller                                                   | Location                                      |
| -----: | -----------------: | -------------------------------------------------------- | --------------------------------------------- |
| 100.0% |                 77 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Wall clock samples | Caller                                                          | Location                                      |
| -----: | -----------------: | --------------------------------------------------------------- | --------------------------------------------- |
| 100.0% |                 75 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Wall clock samples | Caller                                                                 | Location                                     |
| -----: | -----------------: | ---------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |                 75 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Wall clock samples | Caller                                                      | Location                                      |
| -----: | -----------------: | ----------------------------------------------------------- | --------------------------------------------- |
| 100.0% |                 75 | `exec(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Wall clock samples | Caller                                                                | Location                                     |
| -----: | -----------------: | --------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |                 74 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Wall clock samples | Caller                                                         | Location                                                |
| -----: | -----------------: | -------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 74 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Wall clock samples | Caller                                                                                                                                        | Location                                                |
| -----: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 74 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Wall clock samples | Caller                                                               | Location                                             |
| -----: | -----------------: | -------------------------------------------------------------------- | ---------------------------------------------------- |
| 100.0% |                 74 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Wall clock samples | Caller                                                                | Location                                                          |
| -----: | -----------------: | --------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |                 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`            | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
|   5.4% |                  4 | `invoke(PhaseConfig, PhaserState, LoweringContext, IrModuleFragment)` | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
|   1.4% |                  1 | `runPhase(NamedCompilerPhase, Object, boolean)`                       | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |

##### `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Wall clock samples | Caller                                         | Location                                                |
| -----: | -----------------: | ---------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 74 | `runPhasedPipeline(ArgumentsPipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `phaseBody(LoggingContext, Object)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|      % | Wall clock samples | Caller                                                     | Location                                                |
| -----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                 59 | `Compile::Compile` | `libjvm.dylib` |

##### `Compilation::Compilation` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 49 | `Compiler::compile_method` | `libjvm.dylib` |

##### `Compilation::compile_method` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 49 | `Compilation::Compilation` | `libjvm.dylib` |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                        | Location       |
| -----: | -----------------: | ----------------------------- | -------------- |
| 100.0% |                 46 | `Compilation::compile_method` | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                 39 | `Compile::Compile` | `libjvm.dylib` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

|      % | Wall clock samples | Caller              | Location       |
| -----: | -----------------: | ------------------- | -------------- |
| 100.0% |                 36 | `Compile::Code_Gen` | `libjvm.dylib` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                             | Location       |
| -----: | -----------------: | ---------------------------------- | -------------- |
| 100.0% |                 21 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `PhaseIdealLoop::optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                    | Location       |
| ----: | -----------------: | ------------------------- | -------------- |
| 52.4% |                 11 | `Compile::Optimize`       | `libjvm.dylib` |
| 47.6% |                 10 | `Compile::optimize_loops` | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 17 | `PhaseIdealLoop::optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                           | Location       |
| -----: | -----------------: | -------------------------------- | -------------- |
| 100.0% |                 17 | `PhaseIdealLoop::PhaseIdealLoop` | `libjvm.dylib` |

##### `LinearScan::do_linear_scan` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                  | Location       |
| -----: | -----------------: | ----------------------- | -------------- |
| 100.0% |                 15 | `Compilation::emit_lir` | `libjvm.dylib` |

##### `Compilation::build_hir` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                             | Location       |
| -----: | -----------------: | ---------------------------------- | -------------- |
| 100.0% |                 14 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                 | Location       |
| ----: | -----------------: | -------------------------------------- | -------------- |
| 58.3% |                  7 | `Compile::Optimize`                    | `libjvm.dylib` |
| 33.3% |                  4 | `PhaseIdealLoop::optimize`             | `libjvm.dylib` |
|  8.3% |                  1 | `PhaseMacroExpand::expand_macro_nodes` | `libjvm.dylib` |

##### `Compilation::emit_code_body` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                             | Location       |
| -----: | -----------------: | ---------------------------------- | -------------- |
| 100.0% |                 11 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `Compile::optimize_loops` (`libjvm.dylib`)

|      % | Wall clock samples | Caller              | Location       |
| -----: | -----------------: | ------------------- | -------------- |
| 100.0% |                 10 | `Compile::Optimize` | `libjvm.dylib` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`libsystem_pthread.dylib`)

|     % | Wall clock samples | Callee                | Location       |
| ----: | -----------------: | --------------------- | -------------- |
| 95.8% |              2,250 | `thread_native_entry` | `libjvm.dylib` |
|  4.2% |                 98 | `apple_main`          | `libjli.dylib` |
| <0.1% |                  1 | `ThreadJavaMain`      | `libjli.dylib` |

##### `thread_start` (`libsystem_pthread.dylib`)

|      % | Wall clock samples | Callee           | Location                  |
| -----: | -----------------: | ---------------- | ------------------------- |
| 100.0% |              2,349 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                          | Location       |
| ----: | -----------------: | ------------------------------- | -------------- |
| 41.3% |                930 | `WorkerThread::run`             | `libjvm.dylib` |
| 36.9% |                830 | `JavaThread::thread_main_inner` | `libjvm.dylib` |
| 13.1% |                294 | `ConcurrentGCThread::run`       | `libjvm.dylib` |
|  4.4% |                 98 | `VMThread::run`                 | `libjvm.dylib` |
|  4.4% |                 98 | `WatcherThread::run`            | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

|      % | Wall clock samples | Callee             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |              2,250 | `Thread::call_run` | `libjvm.dylib` |

##### `PlatformMonitor::wait` (`libjvm.dylib`)

|     % | Wall clock samples | Callee               | Location                  |
| ----: | -----------------: | -------------------- | ------------------------- |
| 99.6% |              1,052 | `__psynch_cvwait`    | `libsystem_kernel.dylib`  |
|  0.4% |                  4 | `_pthread_cond_wait` | `libsystem_pthread.dylib` |

##### `WorkerThread::run` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                            | Location                 |
| ----: | -----------------: | --------------------------------- | ------------------------ |
| 98.9% |                920 | `semaphore_wait_trap`             | `libsystem_kernel.dylib` |
|  0.6% |                  6 | `G1EvacuateRegionsBaseTask::work` | `libjvm.dylib`           |
|  0.2% |                  2 | `G1RebuildRSAndScrubTask::work`   | `libjvm.dylib`           |
|  0.1% |                  1 | `G1CMConcurrentMarkingTask::work` | `libjvm.dylib`           |
|  0.1% |                  1 | `G1ClearBitMapTask::work`         | `libjvm.dylib`           |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                                   | Location       |
| ----: | -----------------: | -------------------------------------------------------- | -------------- |
| 41.1% |                341 | `CompileBroker::compiler_thread_loop`                    | `libjvm.dylib` |
| 11.8% |                 98 | `JvmtiAgentThread::start_function_wrapper`               | `libjvm.dylib` |
| 11.8% |                 98 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `libjvm.dylib` |
| 11.8% |                 98 | `ServiceThread::service_thread_entry`                    | `libjvm.dylib` |
| 11.8% |                 98 | `signal_thread_entry`                                    | `libjvm.dylib` |

##### `Monitor::wait_without_safepoint_check` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                  | Location       |
| -----: | -----------------: | ----------------------- | -------------- |
| 100.0% |                777 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                     | Location       |
| ----: | -----------------: | ------------------------------------------ | -------------- |
| 52.2% |                178 | `CompileQueue::get`                        | `libjvm.dylib` |
| 47.8% |                163 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `ConcurrentGCThread::run` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                  | Location       |
| ----: | -----------------: | --------------------------------------- | -------------- |
| 33.3% |                 98 | `G1ConcurrentMarkThread::run_service`   | `libjvm.dylib` |
| 33.3% |                 98 | `G1ConcurrentRefineThread::run_service` | `libjvm.dylib` |
| 33.3% |                 98 | `G1ServiceThread::run_service`          | `libjvm.dylib` |

##### `Monitor::wait` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                  | Location       |
| -----: | -----------------: | ----------------------- | -------------- |
| 100.0% |                279 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `JLI_Launch` (`libjli.dylib`)

|     % | Wall clock samples | Callee                       | Location       |
| ----: | -----------------: | ---------------------------- | -------------- |
| 50.0% |                 98 | `ContinueInNewThread`        | `libjli.dylib` |
| 50.0% |                 98 | `CreateExecutionEnvironment` | `libjli.dylib` |

##### `main` (`java`)

|      % | Wall clock samples | Callee       | Location       |
| -----: | -----------------: | ------------ | -------------- |
| 100.0% |                196 | `JLI_Launch` | `libjli.dylib` |

##### `CompileQueue::get` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                           | Location       |
| ----: | -----------------: | -------------------------------- | -------------- |
| 99.4% |                177 | `Monitor::wait`                  | `libjvm.dylib` |
|  0.6% |                  1 | `CompilationPolicy::select_task` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                       | Location       |
| ----: | -----------------: | ---------------------------- | -------------- |
| 68.7% |                112 | `C2Compiler::compile_method` | `libjvm.dylib` |
| 30.7% |                 50 | `Compiler::compile_method`   | `libjvm.dylib` |
|  0.6% |                  1 | `ciEnv::ciEnv`               | `libjvm.dylib` |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

|      % | Wall clock samples | Callee             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                112 | `Compile::Compile` | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                   | Location       |
| ----: | -----------------: | ---------------------------------------- | -------------- |
| 52.7% |                 59 | `Compile::Code_Gen`                      | `libjvm.dylib` |
| 34.8% |                 39 | `Compile::Optimize`                      | `libjvm.dylib` |
| 10.7% |                 12 | `ParseGenerator::generate`               | `libjvm.dylib` |
|  0.9% |                  1 | `CallGenerator::for_inline`              | `libjvm.dylib` |
|  0.9% |                  1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `libjvm.dylib` |

##### `unknown` (`<unknown>`)

|     % | Wall clock samples | Callee    | Location    |
| ----: | -----------------: | --------- | ----------- |
| 99.0% |                 98 | `main`    | `java`      |
|  1.0% |                  1 | `unknown` | `<unknown>` |

##### `CFRunLoopRunSpecific` (`CoreFoundation`)

|      % | Wall clock samples | Callee           | Location         |
| -----: | -----------------: | ---------------- | ---------------- |
| 100.0% |                 98 | `__CFRunLoopRun` | `CoreFoundation` |

##### `CallJavaMainInNewThread` (`libjli.dylib`)

|      % | Wall clock samples | Callee         | Location                 |
| -----: | -----------------: | -------------- | ------------------------ |
| 100.0% |                 98 | `__ulock_wait` | `libsystem_kernel.dylib` |

##### `ContinueInNewThread` (`libjli.dylib`)

|      % | Wall clock samples | Callee                    | Location       |
| -----: | -----------------: | ------------------------- | -------------- |
| 100.0% |                 98 | `CallJavaMainInNewThread` | `libjli.dylib` |

##### `CreateExecutionEnvironment` (`libjli.dylib`)

|      % | Wall clock samples | Callee                 | Location         |
| -----: | -----------------: | ---------------------- | ---------------- |
| 100.0% |                 98 | `CFRunLoopRunSpecific` | `CoreFoundation` |

##### `JVM_MonitorWait` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 98 | `ObjectSynchronizer::wait` | `libjvm.dylib` |

##### `main(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Wall clock samples | Callee          | Location                                    |
| -----: | -----------------: | --------------- | ------------------------------------------- |
| 100.0% |                 95 | `run(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|     % | Wall clock samples | Callee                                                                       | Location                                               |
| ----: | -----------------: | ---------------------------------------------------------------------------- | ------------------------------------------------------ |
| 84.2% |                 80 | `invoke(Object, Object[])`                                                   | `java.lang.reflect.Method`                             |
| 15.8% |                 15 | `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Wall clock samples | Callee                                                                                             | Location                                                |
| -----: | -----------------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 79 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|     % | Wall clock samples | Callee                                                 | Location                                                |
| ----: | -----------------: | ------------------------------------------------------ | ------------------------------------------------------- |
| 98.7% |                 78 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  1.3% |                  1 | `defaultMessageRenderer()`                             | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Wall clock samples | Callee           | Location                                               |
| -----: | -----------------: | ---------------- | ------------------------------------------------------ |
| 100.0% |                 79 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|      % | Wall clock samples | Callee                          | Location                                                |
| -----: | -----------------: | ------------------------------- | ------------------------------------------------------- |
| 100.0% |                 79 | `doMain(CLICompiler, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Wall clock samples | Callee                                         | Location                                      |
| -----: | -----------------: | ---------------------------------------------- | --------------------------------------------- |
| 100.0% |                 78 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Wall clock samples | Callee                                                   | Location                                      |
| -----: | -----------------: | -------------------------------------------------------- | --------------------------------------------- |
| 100.0% |                 78 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|     % | Wall clock samples | Callee                                                      | Location                                                 |
| ----: | -----------------: | ----------------------------------------------------------- | -------------------------------------------------------- |
| 98.7% |                 77 | `exec(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler`            |
|  1.3% |                  1 | `loadClass(String)`                                         | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|     % | Wall clock samples | Callee                                                          | Location                                      |
| ----: | -----------------: | --------------------------------------------------------------- | --------------------------------------------- |
| 97.4% |                 75 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |
|  2.6% |                  2 | `<clinit>()`                                                    | `org.jetbrains.kotlin.cli.common.ArgumentsKt` |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Wall clock samples | Callee                                                                | Location                                     |
| -----: | -----------------: | --------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |                 75 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|     % | Wall clock samples | Callee                                                         | Location                                                |
| ----: | -----------------: | -------------------------------------------------------------- | ------------------------------------------------------- |
| 98.7% |                 74 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|  1.3% |                  1 | `getDefaultPerformanceManager()`                               | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Wall clock samples | Callee                                                                 | Location                                     |
| -----: | -----------------: | ---------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |                 75 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Wall clock samples | Callee                                                                                                                                        | Location                                                |
| -----: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 74 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Wall clock samples | Callee                                                                                              | Location                                                |
| -----: | -----------------: | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 74 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Wall clock samples | Callee                                         | Location                                                |
| -----: | -----------------: | ---------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 74 | `runPhasedPipeline(ArgumentsPipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Wall clock samples | Callee                                                     | Location                                                |
| -----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |                 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Wall clock samples | Callee                              | Location                                                         |
| -----: | -----------------: | ----------------------------------- | ---------------------------------------------------------------- |
| 100.0% |                 74 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
|   5.4% |                  4 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|   1.4% |                  1 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |

##### `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Wall clock samples | Callee                                                     | Location                                                    |
| -----: | -----------------: | ---------------------------------------------------------- | ----------------------------------------------------------- |
| 100.0% |                 74 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |

##### `phaseBody(LoggingContext, Object)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|      % | Wall clock samples | Callee                                         | Location                                          |
| -----: | -----------------: | ---------------------------------------------- | ------------------------------------------------- |
| 100.0% |                 74 | `phaseBody(PipelineContext, PipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                            | Location       |
| ----: | -----------------: | --------------------------------- | -------------- |
| 61.0% |                 36 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |
| 13.6% |                  8 | `Matcher::match`                  | `libjvm.dylib` |
| 10.2% |                  6 | `PhaseCFG::do_global_code_motion` | `libjvm.dylib` |
| 10.2% |                  6 | `PhaseOutput::Output`             | `libjvm.dylib` |
|  1.7% |                  1 | `Arena::~Arena`                   | `libjvm.dylib` |

##### `Compilation::Compilation` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                        | Location       |
| -----: | -----------------: | ----------------------------- | -------------- |
| 100.0% |                 49 | `Compilation::compile_method` | `libjvm.dylib` |

##### `Compilation::compile_method` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                             | Location                   |
| ----: | -----------------: | ---------------------------------- | -------------------------- |
| 93.9% |                 46 | `Compilation::compile_java_method` | `libjvm.dylib`             |
|  4.1% |                  2 | `ciEnv::register_method`           | `libjvm.dylib`             |
|  2.0% |                  1 | `_platform_memset`                 | `libsystem_platform.dylib` |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                        | Location       |
| ----: | -----------------: | ----------------------------- | -------------- |
| 45.7% |                 21 | `Compilation::emit_lir`       | `libjvm.dylib` |
| 30.4% |                 14 | `Compilation::build_hir`      | `libjvm.dylib` |
| 23.9% |                 11 | `Compilation::emit_code_body` | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                         | Location       |
| ----: | -----------------: | ------------------------------ | -------------- |
| 28.2% |                 11 | `PhaseIdealLoop::optimize`     | `libjvm.dylib` |
| 25.6% |                 10 | `Compile::optimize_loops`      | `libjvm.dylib` |
| 17.9% |                  7 | `PhaseIterGVN::optimize`       | `libjvm.dylib` |
| 10.3% |                  4 | `ConnectionGraph::do_analysis` | `libjvm.dylib` |
|  5.1% |                  2 | `PhaseCCP::PhaseCCP`           | `libjvm.dylib` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                     | Location       |
| ----: | -----------------: | ------------------------------------------ | -------------- |
| 19.4% |                  7 | `PhaseChaitin::build_ifg_physical`         | `libjvm.dylib` |
| 16.7% |                  6 | `PhaseChaitin::post_allocate_copy_removal` | `libjvm.dylib` |
| 11.1% |                  4 | `PhaseAggressiveCoalesce::insert_copies`   | `libjvm.dylib` |
| 11.1% |                  4 | `PhaseLive::compute`                       | `libjvm.dylib` |
|  8.3% |                  3 | `PhaseChaitin::Simplify`                   | `libjvm.dylib` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                       | Location       |
| ----: | -----------------: | ---------------------------- | -------------- |
| 71.4% |                 15 | `LinearScan::do_linear_scan` | `libjvm.dylib` |
| 28.6% |                  6 | `BlockList::iterate_forward` | `libjvm.dylib` |

##### `PhaseIdealLoop::optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                           | Location       |
| ----: | -----------------: | -------------------------------- | -------------- |
| 81.0% |                 17 | `PhaseIdealLoop::PhaseIdealLoop` | `libjvm.dylib` |
| 19.0% |                  4 | `PhaseIterGVN::optimize`         | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                 17 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                 | Location       |
| ----: | -----------------: | -------------------------------------- | -------------- |
| 47.1% |                  8 | `PhaseIdealLoop::build_loop_late`      | `libjvm.dylib` |
| 29.4% |                  5 | `PhaseIdealLoop::split_if_with_blocks` | `libjvm.dylib` |
| 11.8% |                  2 | `PhaseIdealLoop::Dominators`           | `libjvm.dylib` |
|  5.9% |                  1 | `PhaseIdealLoop::build_loop_tree`      | `libjvm.dylib` |
|  5.9% |                  1 | `ProjNode::pinned`                     | `libjvm.dylib` |

##### `LinearScan::do_linear_scan` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                | Location       |
| ----: | -----------------: | ------------------------------------- | -------------- |
| 60.0% |                  9 | `LinearScan::allocate_registers`      | `libjvm.dylib` |
| 13.3% |                  2 | `LinearScan::compute_local_live_sets` | `libjvm.dylib` |
| 13.3% |                  2 | `LinearScan::resolve_data_flow`       | `libjvm.dylib` |
|  6.7% |                  1 | `LinearScan::assign_reg_num`          | `libjvm.dylib` |
|  6.7% |                  1 | `LinearScan::init_compute_oop_maps`   | `libjvm.dylib` |

##### `Compilation::build_hir` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                       | Location       |
| ----: | -----------------: | -------------------------------------------- | -------------- |
| 64.3% |                  9 | `IR::IR`                                     | `libjvm.dylib` |
| 21.4% |                  3 | `IR::compute_use_counts`                     | `libjvm.dylib` |
|  7.1% |                  1 | `GlobalValueNumbering::GlobalValueNumbering` | `libjvm.dylib` |
|  7.1% |                  1 | `ValueNumberingVisitor::do_Constant`         | `libjvm.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                        | Location       |
| ----: | -----------------: | ----------------------------- | -------------- |
| 83.3% |                 10 | `PhaseIterGVN::transform_old` | `libjvm.dylib` |

##### `Compilation::emit_code_body` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                | Location       |
| ----: | -----------------: | ------------------------------------- | -------------- |
| 54.5% |                  6 | `LIR_Assembler::emit_code`            | `libjvm.dylib` |
| 36.4% |                  4 | `Compilation::emit_code_epilog`       | `libjvm.dylib` |
|  9.1% |                  1 | `CodeBuffer::initialize_section_size` | `libjvm.dylib` |

##### `Compile::optimize_loops` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 10 | `PhaseIdealLoop::optimize` | `libjvm.dylib` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 32.5% |                920 | `semaphore_wait_trap` (`libsystem_kernel.dylib`) ← `WorkerThread::run` (`libjvm.dylib`) ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  6.1% |                173 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                      |
|  3.5% |                 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformEvent::park` (`libjvm.dylib`) ← `ObjectMonitor::wait` ← `ObjectSynchronizer::wait` ← `JVM_MonitorWait` ← `wait0(long)` (`java.lang.Object`) ← `wait(long)` ← `wait()` ← `await()` (`java.lang.ref.NativeReferenceQueue`) ← `remove0()` (`java.lang.ref.ReferenceQueue`) ← `remove()` (`java.lang.ref.NativeReferenceQueue`) ← `run()` (`java.lang.ref.Finalizer$FinalizerThread`)                                                                                                                                                                                                                                   |
|  3.5% |                 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `JVM_WaitForReferencePendingList` ← `waitForReferencePendingList()` (`java.lang.ref.Reference`) ← `processPendingReferences()` ← `run()` (`java.lang.ref.Reference$ReferenceHandler`)                                                                                                                                                                                                                                                                                                                                                                           |
|  3.5% |                 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `G1ServiceThread::wait_for_task` ← `G1ServiceThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                              |
|  3.5% |                 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `MonitorDeflationThread::monitor_deflation_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                 |
|  3.5% |                 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `ServiceThread::service_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                    |
|  3.5% |                 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `WatcherThread::sleep` ← `WatcherThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                              |
|  3.5% |                 98 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `Profiler::timerLoop` (`libasyncProfiler.dylib`) ← `JvmtiAgentThread::start_function_wrapper` (`libjvm.dylib`) ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                |
|  3.5% |                 98 | `__ulock_wait` (`libsystem_kernel.dylib`) ← `CallJavaMainInNewThread` (`libjli.dylib`) ← `ContinueInNewThread` ← `JLI_Launch` ← `main` (`java`) ← `apple_main` (`libjli.dylib`) ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  3.5% |                 98 | `mach_msg2_trap` (`libsystem_kernel.dylib`) ← `mach_msg_overwrite` ← `mach_msg` ← `__CFRunLoopServiceMachPort` (`CoreFoundation`) ← `__CFRunLoopRun` ← `CFRunLoopRunSpecific` ← `CreateExecutionEnvironment` (`libjli.dylib`) ← `JLI_Launch` ← `main` (`java`) ← `unknown`                                                                                                                                                                                                                                                                                                                                                                                                  |
|  3.5% |                 98 | `semaphore_wait_trap` (`libsystem_kernel.dylib`) ← `os::signal_wait` (`libjvm.dylib`) ← `signal_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                |
|  3.4% |                 97 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `Parker::park` (`libjvm.dylib`) ← `Unsafe_Park` ← `park(boolean, long)` (`jdk.internal.misc.Unsafe`) ← `parkNanos(Object, long)` (`java.util.concurrent.locks.LockSupport`) ← `await(long, TimeUnit)` (`java.util.concurrent.locks.AbstractQueuedSynchronizer$ConditionObject`) ← `await(long)` (`java.lang.ref.ReferenceQueue`) ← `remove0(long)` ← `remove(long)` ← `run()` (`jdk.internal.ref.CleanerImpl`) ← `runWith(Object, Runnable)` (`java.lang.Thread`) ← `run()` ← `run()` (`jdk.internal.misc.InnocuousThread`)                                                                                                  |
|  3.4% |                 97 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` ← `G1ConcurrentRefineThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                        |
|  3.4% |                 97 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `NotificationThread::notification_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                          |
|  3.4% |                 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `G1ConcurrentMarkThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                          |
|  3.3% |                 94 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `VMThread::wait_for_operation` ← `VMThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                           |
|  0.4% |                 10 | `inflate_fast` (`libzip.dylib`) ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])` |
|  0.2% |                  5 | `PhaseChaitin::elide_copy` (`libjvm.dylib`) ← `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                  |
|  0.1% |                  4 | `__psynch_mutexwait` (`libsystem_kernel.dylib`) ← `_pthread_mutex_firstfit_lock_slow` (`libsystem_pthread.dylib`) ← `_pthread_cond_wait` ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                          |
