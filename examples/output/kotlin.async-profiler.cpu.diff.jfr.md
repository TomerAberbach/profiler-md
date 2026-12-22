# Sampling profile diff

Collected 1,308 → 1,366 samples (+58 samples, +4.4%) in a 4.70s → 4.89s recording.

| Category          |  Change | Delta |             % |   Samples |
| ----------------- | ------: | ----: | ------------: | --------: |
| Compiler          |   -0.5% |    -3 | 45.3% → 43.1% | 592 → 589 |
| Native            |  +16.3% |   +74 | 34.6% → 38.6% | 453 → 527 |
| Ours              |  -11.2% |   -16 |  10.9% → 9.3% | 143 → 127 |
| Standard library  |   +9.8% |    +6 |   4.7% → 4.9% |   61 → 67 |
| Garbage collector |  -21.2% |   -11 |   4.0% → 3.0% |   52 → 41 |
| JIT               | +114.3% |    +8 |   0.5% → 1.1% |    7 → 15 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── … 868 → 911 samples (66.4% → 66.7%) Thread::call_run at libjvm.dylib
│   ├── 795 → 838 samples (60.8% → 61.3%) JavaThread::thread_main_inner
│   │   └── 795 → 835 samples (60.8% → 61.1%) CompileBroker::compiler_thread_loop
│   │       ├── 784 → 812 samples (59.9% → 59.4%) CompileBroker::invoke_compiler_on_method
│   │       │   ├── 538 → 546 samples (41.1% → 40.0%) C2Compiler::compile_method
│   │       │   │   └── 538 → 546 samples (41.1% → 40.0%) Compile::Compile
│   │       │   │       └── 538 → 546 samples (41.1% → 40.0%) 11 more callees, led by (21.5% → 19.8%) Compile::Code_Gen
│   │       │   ├── … 237 → 256 samples (18.1% → 18.7%) Compilation::compile_method at libjvm.dylib
│   │       │   │   ├── 212 → 230 samples (16.2% → 16.8%) Compilation::compile_java_method
│   │       │   │   │   ├── 74 → 88 samples (5.7% → 6.4%) Compilation::emit_lir
│   │       │   │   │   │   ├── 56 → 70 samples (4.3% → 5.1%) LinearScan::do_linear_scan
│   │       │   │   │   │   │   ├── 15 → 28 samples (1.1% → 2.0%) LinearScan::allocate_registers
│   │       │   │   │   │   │   │   └── 15 → 28 samples (1.1% → 2.0%, self 0.1% → 0.5%) IntervalWalker::walk_to
│   │       │   │   │   │   │   │       └── 14 → 21 samples (1.1% → 1.5%) 3 more callees, led by (0.9% → 1.5%) LinearScanWalker::activate_current
│   │       │   │   │   │   │   ├── 6 → 13 samples (0.5% → 1.0%) LinearScan::build_intervals
│   │       │   │   │   │   │   │   └── 0 → 3 samples (0.0% → 0.2%, self 1.5% → 2.9% globally) tlv_get_addr at libdyld.dylib
│   │       │   │   │   │   │   └── 35 → 29 samples (2.7% → 2.1%) 12 more callees, led by (1.3% → 1.1%) LinearScan::assign_reg_num
│   │       │   │   │   │   └── 18 samples (1.4% → 1.3%) 2 more callees, led by (1.3%) BlockList::iterate_forward
│   │       │   │   │   ├── 63 → 50 samples (4.8% → 3.7%) Compilation::emit_code_body
│   │       │   │   │   │   ├── 22 → 16 samples (1.7% → 1.2%) Compilation::emit_code_epilog
│   │       │   │   │   │   │   └── 21 → 15 samples (1.6% → 1.1%) LIR_Assembler::emit_slow_case_stubs
│   │       │   │   │   │   │       ├── … 9 → 1 sample (0.7% → 0.1%) DebugInformationRecorder::describe_scope at libjvm.dylib
│   │       │   │   │   │   │       │   └── 6 → 1 sample (0.5% → 0.1%, self 1.8% → 1.0% globally) DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>
│   │       │   │   │   │   │       └── 5 samples (0.4%) ImplicitNullCheckStub::emit_code
│   │       │   │   │   │   └── 41 → 34 samples (3.1% → 2.5%) 2 more callees, led by (3.1% → 2.5%) LIR_Assembler::emit_code
│   │       │   │   │   └── 75 → 92 samples (5.7% → 6.7%) 4 more callees, led by (5.5% → 6.5%) Compilation::build_hir
│   │       │   │   └── 25 → 26 samples (1.9%) 2 more callees, led by (1.8% → 1.9%) ciEnv::register_method
│   │       │   └── 3 samples (0.2%) ciEnv::get_method_from_handle
│   │       └── … 5 → 19 samples (0.4% → 1.4%) __psynch_cvwait at libsystem_kernel.dylib
│   └── 73 samples (5.6% → 5.3%) 3 more callees, led by (5.4% → 5.0%) WorkerThread::run
├── 433 → 445 samples (33.1% → 32.6%) main(String[]) at org.jetbrains.kotlin.preloading.Preloader
│   └── 433 → 445 samples (33.1% → 32.6%) run(String[])
│       ├── … 353 → 364 samples (27.0% → 26.6%) exec(PrintStream, Services, MessageRenderer, String[]) at org.jetbrains.kotlin.cli.common.CLICompiler
│       │   └── 347 → 360 samples (26.5% → 26.4%) exec(MessageCollector, Services, CommonCompilerArguments)
│       │       ├── … 333 → 350 samples (25.5% → 25.6%) invoke(PhaseConfig, PhaserState, LoggingContext, Object) at org.jetbrains.kotlin.config.phaser.NamedCompilerPhase
│       │       │   └── 333 → 350 samples (25.5% → 25.6%) 4 more callees, led by (23.6%) phaseBody(LoggingContext, Object) at org.jetbrains.kotlin.cli.pipeline.PipelinePhase
│       │       └── 9 → 6 samples (0.7% → 0.4%) <clinit>() at org.jetbrains.kotlin.cli.common.ArgumentsKt …
│       └── 76 → 75 samples (5.8% → 5.5%) preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler) at org.jetbrains.kotlin.preloading.ClassPreloadingUtils
│           └── … 76 → 75 samples (5.8% → 5.5%) loadAllClassesFromJars(Collection, int, ClassHandler) at org.jetbrains.kotlin.preloading.ClassPreloadingUtils …
└── 6 → 9 samples (0.5% → 0.7%) 3 more root frames, led by (0.4% → 0.6%) break_stack_range
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                               | Location                  |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------ | ------------------------- |
| +100.0% |   +20 | 1.5% → 2.9% | 20 → 40 | `tlv_get_addr`                                                                                         | `libdyld.dylib`           |
| +283.3% |   +17 | 0.5% → 1.7% |  6 → 23 | `__psynch_cvwait`                                                                                      | `libsystem_kernel.dylib`  |
| +366.7% |   +11 | 0.2% → 1.0% |  3 → 14 | `PhaseIdealLoop::build_loop_late_post_work`                                                            | `libjvm.dylib`            |
|  +56.3% |    +9 | 1.2% → 1.8% | 16 → 25 | `__psynch_mutexwait`                                                                                   | `libsystem_kernel.dylib`  |
|  +90.0% |    +9 | 0.8% → 1.4% | 10 → 19 | `pthread_jit_write_protect_np`                                                                         | `libsystem_pthread.dylib` |
|     new |    +8 | 0.0% → 0.6% |   0 → 8 | `PhaseIterGVN::add_users_to_worklist`                                                                  | `libjvm.dylib`            |
| +350.0% |    +7 | 0.2% → 0.7% |   2 → 9 | `IntervalWalker::walk_to`                                                                              | `libjvm.dylib`            |
| +120.0% |    +6 | 0.4% → 0.8% |  5 → 11 | `PhaseChaitin::gather_lrg_masks`                                                                       | `libjvm.dylib`            |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `I2C/C2I adapters(0xb)`                                                                                | `<unknown>`               |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `LinearScan::build_intervals`                                                                          | `libjvm.dylib`            |
| +125.0% |    +5 | 0.3% → 0.7% |   4 → 9 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib`            |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `PhaseCFG::partial_latency_of_defs`                                                                    | `libjvm.dylib`            |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `PhaseChaitin::build_ifg_virtual`                                                                      | `libjvm.dylib`            |
| +100.0% |    +4 | 0.3% → 0.6% |   4 → 8 | `resource_allocate_bytes`                                                                              | `libjvm.dylib`            |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `BlockListBuilder::set_leaders`                                                                        | `libjvm.dylib`            |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `BytecodeStream::next`                                                                                 | `libjvm.dylib`            |
|  +75.0% |    +3 | 0.3% → 0.5% |   4 → 7 | `Compile::identify_useful_nodes`                                                                       | `libjvm.dylib`            |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `DebugInformationRecorder::serialize_scope_values`                                                     | `libjvm.dylib`            |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `G1CodeRootSet::add`                                                                                   | `libjvm.dylib`            |
| +150.0% |    +3 | 0.2% → 0.4% |   2 → 5 | `I2C/C2I adapters`                                                                                     | `<unknown>`               |

##### Compiler

|  Change | Delta |           % | Samples | Function                                           | Location       |
| ------: | ----: | ----------: | ------: | -------------------------------------------------- | -------------- |
| +366.7% |   +11 | 0.2% → 1.0% |  3 → 14 | `PhaseIdealLoop::build_loop_late_post_work`        | `libjvm.dylib` |
|     new |    +8 | 0.0% → 0.6% |   0 → 8 | `PhaseIterGVN::add_users_to_worklist`              | `libjvm.dylib` |
| +350.0% |    +7 | 0.2% → 0.7% |   2 → 9 | `IntervalWalker::walk_to`                          | `libjvm.dylib` |
| +120.0% |    +6 | 0.4% → 0.8% |  5 → 11 | `PhaseChaitin::gather_lrg_masks`                   | `libjvm.dylib` |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `LinearScan::build_intervals`                      | `libjvm.dylib` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `PhaseCFG::partial_latency_of_defs`                | `libjvm.dylib` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `PhaseChaitin::build_ifg_virtual`                  | `libjvm.dylib` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `BlockListBuilder::set_leaders`                    | `libjvm.dylib` |
|  +75.0% |    +3 | 0.3% → 0.5% |   4 → 7 | `Compile::identify_useful_nodes`                   | `libjvm.dylib` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `DebugInformationRecorder::serialize_scope_values` | `libjvm.dylib` |
| +100.0% |    +3 | 0.2% → 0.4% |   3 → 6 | `LIR_OpVisitState::visit`                          | `libjvm.dylib` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `PhaseCFG::schedule_late`                          | `libjvm.dylib` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `PhaseIdealLoop::build_loop_tree`                  | `libjvm.dylib` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhiNode::Value`                                   | `libjvm.dylib` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `Scheduling::anti_do_def`                          | `libjvm.dylib` |
| +150.0% |    +3 | 0.2% → 0.4% |   2 → 5 | `ValueStack::values_do`                            | `libjvm.dylib` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `ciMethodData::bci_to_data`                        | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `BoolNode::Ideal`                                  | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `BoolNode::Value`                                  | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `CodeBuffer::relocate_code_to`                     | `libjvm.dylib` |

##### Native

|  Change | Delta |           % | Samples | Function                                         | Location                  |
| ------: | ----: | ----------: | ------: | ------------------------------------------------ | ------------------------- |
| +100.0% |   +20 | 1.5% → 2.9% | 20 → 40 | `tlv_get_addr`                                   | `libdyld.dylib`           |
| +283.3% |   +17 | 0.5% → 1.7% |  6 → 23 | `__psynch_cvwait`                                | `libsystem_kernel.dylib`  |
|  +56.3% |    +9 | 1.2% → 1.8% | 16 → 25 | `__psynch_mutexwait`                             | `libsystem_kernel.dylib`  |
|  +90.0% |    +9 | 0.8% → 1.4% | 10 → 19 | `pthread_jit_write_protect_np`                   | `libsystem_pthread.dylib` |
| +100.0% |    +4 | 0.3% → 0.6% |   4 → 8 | `resource_allocate_bytes`                        | `libjvm.dylib`            |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `BytecodeStream::next`                           | `libjvm.dylib`            |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PackedTableLookup::search`                      | `libjvm.dylib`            |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `VerificationType::is_assignable_from`           | `libjvm.dylib`            |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `__psynch_cvbroad`                               | `libsystem_kernel.dylib`  |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `fwd_copy_drain`                                 | `libjvm.dylib`            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `Block::Block`                                   | `libjvm.dylib`            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ClassFileParser::parse_constant_pool_entries`   | `libjvm.dylib`            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ClassFileParser::verify_legal_field_name`       | `libjvm.dylib`            |
| +100.0% |    +2 | 0.2% → 0.3% |   2 → 4 | `CodeCache::make_marked_nmethods_deoptimized`    | `libjvm.dylib`            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `CodeHeap::block_start`                          | `libjvm.dylib`            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `JNIHandles::make_local`                         | `libjvm.dylib`            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `LinkResolver::runtime_resolve_interface_method` | `libjvm.dylib`            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `MethodData::is_methodData`                      | `libjvm.dylib`            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `MoveResolver::resolve_mappings`                 | `libjvm.dylib`            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `Parse::do_one_block`                            | `libjvm.dylib`            |

##### Ours

| Change | Delta |           % | Samples | Function                                                                                                                                                                                                                                    | Location                                                                                                           |
| -----: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
|    new |    +2 | 0.0% → 0.1% |   0 → 2 | `getNonDispatchParameters(IrFunction)`                                                                                                                                                                                                      | `org.jetbrains.kotlin.ir.util.IrUtilsKt`                                                                           |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>()`                                                                                                                                                                                                                                  | `org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol`                                                          |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>()`                                                                                                                                                                                                                                  | `org.jetbrains.kotlin.ir.expressions.IrExpression`                                                                 |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(CodedInputStream, ExtensionRegistryLite)`                                                                                                                                                                                           | `org.jetbrains.kotlin.metadata.ProtoBuf$Function`                                                                  |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(ConeTypeApproximator, TypeApproximatorConfiguration)`                                                                                                                                                                               | `org.jetbrains.kotlin.fir.types.ConeTypeApproximator$$Lambda.0x000000800168fdb8`                                   |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(FqName, FqName, Name, ClassId, FqName)`                                                                                                                                                                                             | `org.jetbrains.kotlin.name.CallableId`                                                                             |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(NameResolver, TypeTable, VersionRequirementTable, FirModuleData, FqName, FqName, FirTypeDeserializer, AnnotationDeserializer, FirConstDeserializer, FirKDocDeserializer, DeserializedContainerSource, FirRegularClassSymbol, List)` | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext`                                               |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(SmartList$1)`                                                                                                                                                                                                                       | `org.jetbrains.kotlin.utils.SmartList$SingletonIteratorBase`                                                       |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(String, MethodNode, Interpreter, boolean, Function2, int, DefaultConstructorMarker)`                                                                                                                                                | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`                                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(Type, KotlinTypeMarker)`                                                                                                                                                                                                            | `org.jetbrains.kotlin.codegen.StackValue$OnStack`                                                                  |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(int, int)`                                                                                                                                                                                                                          | `org.jetbrains.org.objectweb.asm.tree.analysis.Frame`                                                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `accept(IrVisitor, Object)`                                                                                                                                                                                                                 | `org.jetbrains.kotlin.ir.expressions.IrConst`                                                                      |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `accept(IrVisitor, Object)`                                                                                                                                                                                                                 | `org.jetbrains.kotlin.ir.expressions.IrReturn`                                                                     |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `acceptChildren(FirVisitor, Object)`                                                                                                                                                                                                        | `org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl`                                                |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `addNonLocalTowerDataElements(List)`                                                                                                                                                                                                        | `org.jetbrains.kotlin.fir.declarations.FirTowerDataContext`                                                        |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `addPossibleNewConstraint(TypeVariableMarker, Constraint)`                                                                                                                                                                                  | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `analyze()`                                                                                                                                                                                                                                 | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`                                                    |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `approximateParametrizedType$lambda$0(AbstractTypeApproximator, TypeApproximatorConfiguration, AbstractTypeApproximator$Cache, KotlinTypeMarker, int)`                                                                                      | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                                                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `check(CheckerContext, DiagnosticReporter, FirAnnotationCall)`                                                                                                                                                                              | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker`                             |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `check(CheckerContext, DiagnosticReporter, FirDeclaration)`                                                                                                                                                                                 | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirCyclicTypeBoundsChecker`                                |

##### Standard library

|  Change | Delta |           % | Samples | Function                                      | Location                                         |
| ------: | ----: | ----------: | ------: | --------------------------------------------- | ------------------------------------------------ |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `newNode(int, Object, Object, HashMap$Node)`  | `java.util.LinkedHashMap`                        |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `next()`                                      | `java.util.ArrayList$Itr`                        |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>()`                                    | `java.util.ArrayList`                            |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>()`                                    | `java.util.HashMap`                              |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(InputStream, Object, Charset)`        | `sun.nio.cs.StreamDecoder`                       |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(KClassImpl)`                          | `kotlin.reflect.jvm.internal.KClassImpl$Data`    |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(Label)`                               | `jdk.internal.org.objectweb.asm.Frame`           |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(boolean)`                             | `java.util.zip.Inflater`                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(int, float, int)`                     | `java.util.concurrent.ConcurrentHashMap`         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `addType(String)`                             | `jdk.internal.org.objectweb.asm.SymbolTable`     |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `asTypeCached(MethodType)`                    | `java.lang.invoke.MethodHandle`                  |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `checkIndex(int, int)`                        | `java.util.Objects`                              |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `checkNotNull(Object)`                        | `kotlin.jvm.internal.Intrinsics`                 |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `checkNotNull(Object, String)`                | `kotlin.jvm.internal.Intrinsics`                 |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `checkNotNullExpressionValue(Object, String)` | `kotlin.jvm.internal.Intrinsics`                 |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `copyOfRangeByte(byte[], int, int)`           | `java.util.Arrays`                               |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ensureItemIterator()`                        | `kotlin.sequences.FlatteningSequence$iterator$1` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `equals(Object)`                              | `java.lang.Object`                               |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `filterNot(Sequence, Function1)`              | `kotlin.sequences.SequencesKt___SequencesKt`     |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `findKey(Object)`                             | `kotlin.collections.builders.MapBuilder`         |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                | Location       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------- | -------------- |
| +125.0% |    +5 | 0.3% → 0.7% |   4 → 9 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`  | `libjvm.dylib` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `G1CodeRootSet::add`                                                                                    | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                       | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CMIsAliveClosure::do_object_b`                                                                       | `libjvm.dylib` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `g1_post_barrier_slow`                                                                                  | `<unknown>`    |

##### JIT

|  Change | Delta |           % | Samples | Function                | Location    |
| ------: | ----: | ----------: | ------: | ----------------------- | ----------- |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `I2C/C2I adapters(0xb)` | `<unknown>` |
| +150.0% |    +3 | 0.2% → 0.4% |   2 → 5 | `I2C/C2I adapters`      | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `vtable stub`           | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                                                                                 | Location                   |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
|  -45.8% |   -11 | 1.8% → 1.0% | 24 → 13 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`             |
|  -39.1% |    -9 | 1.8% → 1.0% | 23 → 14 | `PhaseChaitin::Split`                                                                                                                                    | `libjvm.dylib`             |
|  -70.0% |    -7 | 0.8% → 0.2% |  10 → 3 | `PhaseLive::compute`                                                                                                                                     | `libjvm.dylib`             |
|  -85.7% |    -6 | 0.5% → 0.1% |   7 → 1 | `PhaseChaitin::post_allocate_copy_removal`                                                                                                               | `libjvm.dylib`             |
|  -62.5% |    -5 | 0.6% → 0.2% |   8 → 3 | `PhaseIdealLoop::split_if_with_blocks`                                                                                                                   | `libjvm.dylib`             |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `RegionNode::is_CFG`                                                                                                                                     | `libjvm.dylib`             |
|  -41.7% |    -5 | 0.9% → 0.5% |  12 → 7 | `ciObjectFactory::get_metadata`                                                                                                                          | `libjvm.dylib`             |
|  -10.2% |    -5 | 3.7% → 3.2% | 49 → 44 | `inflate_fast`                                                                                                                                           | `libzip.dylib`             |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `Compile::disconnect_useless_nodes`                                                                                                                      | `libjvm.dylib`             |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                                                        | `libjvm.dylib`             |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                                                          | `libjvm.dylib`             |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `IfTrueNode::Opcode`                                                                                                                                     | `libjvm.dylib`             |
|  -16.0% |    -4 | 1.9% → 1.5% | 25 → 21 | `IndexSetIterator::advance_and_next`                                                                                                                     | `libjvm.dylib`             |
|  -25.0% |    -4 | 1.2% → 0.9% | 16 → 12 | `InstanceKlass::find_method_index`                                                                                                                       | `libjvm.dylib`             |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `LIRGenerator::state_for`                                                                                                                                | `libjvm.dylib`             |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `LinearScan::compute_local_live_sets`                                                                                                                    | `libjvm.dylib`             |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `PhaseIdealLoop::Dominators`                                                                                                                             | `libjvm.dylib`             |
|  -14.3% |    -4 | 2.1% → 1.8% | 28 → 24 | `SymbolTable::do_lookup`                                                                                                                                 | `libjvm.dylib`             |
|  -66.7% |    -4 | 0.5% → 0.1% |   6 → 2 | `UTF8::is_legal_utf8`                                                                                                                                    | `libjvm.dylib`             |
|  -33.3% |    -4 | 0.9% → 0.6% |  12 → 8 | `sys_icache_invalidate`                                                                                                                                  | `libsystem_platform.dylib` |

##### Compiler

|  Change | Delta |           % | Samples | Function                                    | Location       |
| ------: | ----: | ----------: | ------: | ------------------------------------------- | -------------- |
|  -39.1% |    -9 | 1.8% → 1.0% | 23 → 14 | `PhaseChaitin::Split`                       | `libjvm.dylib` |
|  -70.0% |    -7 | 0.8% → 0.2% |  10 → 3 | `PhaseLive::compute`                        | `libjvm.dylib` |
|  -85.7% |    -6 | 0.5% → 0.1% |   7 → 1 | `PhaseChaitin::post_allocate_copy_removal`  | `libjvm.dylib` |
|  -62.5% |    -5 | 0.6% → 0.2% |   8 → 3 | `PhaseIdealLoop::split_if_with_blocks`      | `libjvm.dylib` |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `RegionNode::is_CFG`                        | `libjvm.dylib` |
|  -41.7% |    -5 | 0.9% → 0.5% |  12 → 7 | `ciObjectFactory::get_metadata`             | `libjvm.dylib` |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `Compile::disconnect_useless_nodes`         | `libjvm.dylib` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `IfTrueNode::Opcode`                        | `libjvm.dylib` |
|  -16.0% |    -4 | 1.9% → 1.5% | 25 → 21 | `IndexSetIterator::advance_and_next`        | `libjvm.dylib` |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `LIRGenerator::state_for`                   | `libjvm.dylib` |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `LinearScan::compute_local_live_sets`       | `libjvm.dylib` |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `PhaseIdealLoop::Dominators`                | `libjvm.dylib` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `GraphBuilder::append_with_bci`             | `libjvm.dylib` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `LinearScan::compute_oop_map`               | `libjvm.dylib` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `MacroAssembler::pd_patch_instruction_size` | `libjvm.dylib` |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `MultiNode::is_CFG`                         | `libjvm.dylib` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `Node::set_req_X`                           | `libjvm.dylib` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `OopMapValue::write_on`                     | `libjvm.dylib` |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `PhaseAggressiveCoalesce::insert_copies`    | `libjvm.dylib` |
|  -33.3% |    -3 | 0.7% → 0.4% |   9 → 6 | `PhaseIdealLoop::build_loop_early`          | `libjvm.dylib` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                                                                                 | Location                   |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
|  -45.8% |   -11 | 1.8% → 1.0% | 24 → 13 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`             |
|  -10.2% |    -5 | 3.7% → 3.2% | 49 → 44 | `inflate_fast`                                                                                                                                           | `libzip.dylib`             |
|  -25.0% |    -4 | 1.2% → 0.9% | 16 → 12 | `InstanceKlass::find_method_index`                                                                                                                       | `libjvm.dylib`             |
|  -14.3% |    -4 | 2.1% → 1.8% | 28 → 24 | `SymbolTable::do_lookup`                                                                                                                                 | `libjvm.dylib`             |
|  -66.7% |    -4 | 0.5% → 0.1% |   6 → 2 | `UTF8::is_legal_utf8`                                                                                                                                    | `libjvm.dylib`             |
|  -33.3% |    -4 | 0.9% → 0.6% |  12 → 8 | `sys_icache_invalidate`                                                                                                                                  | `libsystem_platform.dylib` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `iRegINoSpOper::type`                                                                                                                                    | `libjvm.dylib`             |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `read`                                                                                                                                                   | `libsystem_kernel.dylib`   |
|  -40.0% |    -2 | 0.4% → 0.2% |   5 → 3 | `ClassFileParser::skip_over_field_signature`                                                                                                             | `libjvm.dylib`             |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `ClassVerifier::verify_method`                                                                                                                           | `libjvm.dylib`             |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `JNIHandleBlock::allocate_handle`                                                                                                                        | `libjvm.dylib`             |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `Mutex::unlock`                                                                                                                                          | `libjvm.dylib`             |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `PcDescContainer::find_pc_desc_internal`                                                                                                                 | `libjvm.dylib`             |
|  -50.0% |    -2 | 0.3% → 0.1% |   4 → 2 | `SymbolTable::lookup_shared`                                                                                                                             | `libjvm.dylib`             |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `_large_arrays_hashcode_boolean`                                                                                                                         | `<unknown>`                |
|  -28.6% |    -2 | 0.5% → 0.4% |   7 → 5 | `_platform_memset`                                                                                                                                       | `libsystem_platform.dylib` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `constantPoolHandle::~constantPoolHandle`                                                                                                                | `libjvm.dylib`             |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `frame::sender_for_compiled_frame`                                                                                                                       | `libjvm.dylib`             |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `methodHandle::~methodHandle`                                                                                                                            | `libjvm.dylib`             |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `posix_madvise`                                                                                                                                          | `libsystem_kernel.dylib`   |

##### Ours

|  Change | Delta |           % | Samples | Function                                                                                                                                                                                                                                    | Location                                                                                                       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `createSubstitutionForScope(List, ConeClassLikeType, FirSession)`                                                                                                                                                                           | `org.jetbrains.kotlin.fir.resolve.SupertypeUtilsKt`                                                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>()`                                                                                                                                                                                                                                  | `org.jetbrains.kotlin.fir.expressions.builder.FirFunctionCallBuilder`                                          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(CommonBackendContext, HeaderInfoBuilder)`                                                                                                                                                                                           | `org.jetbrains.kotlin.backend.common.lower.loops.handlers.ReversedHandler`                                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(DefaultConstructorMarker)`                                                                                                                                                                                                          | `org.jetbrains.kotlin.fir.declarations.FirVariable`                                                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(FirFunction, EffectiveVisibility, FirSession, FirInlineDeclarationChecker$InlineFunctionBodyContext)`                                                                                                                               | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirInlineDeclarationChecker$InlineFunctionBodyContext` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(FqNameUnsafe)`                                                                                                                                                                                                                      | `org.jetbrains.kotlin.name.FqName`                                                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(InsnSequence)`                                                                                                                                                                                                                      | `org.jetbrains.kotlin.codegen.InsnSequence$iterator$1`                                                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirTypeRef, Name, List, FirValueParameterSymbol, FirExpression, FirBasedSymbol, boolean, boolean, boolean, FirValueParameterKind)` | `org.jetbrains.kotlin.fir.declarations.impl.FirValueParameterImpl`                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(MethodNode)`                                                                                                                                                                                                                        | `org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackContext`                                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(String, MethodNode, Interpreter)`                                                                                                                                                                                                   | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`                                          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(String, String)`                                                                                                                                                                                                                    | `org.jetbrains.kotlin.metadata.jvm.deserialization.JvmMemberSignature$Field`                                   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(TypeParameterMappings, ReifiedTypeInliner$IntrinsicsSupport, TypeSystemCommonBackendContext, LanguageVersionSettings, boolean)`                                                                                                     | `org.jetbrains.kotlin.codegen.inline.ReifiedTypeInliner`                                                       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `Implicit(int)`                                                                                                                                                                                                                             | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept(ClassVisitor, int)`                                                                                                                                                                                                                 | `org.jetbrains.org.objectweb.asm.ClassReader`                                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept(FirVisitor, Object)`                                                                                                                                                                                                                | `org.jetbrains.kotlin.fir.FirFunctionTypeParameter`                                                            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `acceptChildren(FirVisitor, Object)`                                                                                                                                                                                                        | `org.jetbrains.kotlin.fir.types.impl.FirUserTypeRefImpl`                                                       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `addValueParametersTo$default(FirMemberDeserializer, List, FirBasedSymbol, FirRegularClassBuilder, MessageLite, AnnotationDeserializer$CallableKind, ProtoBuf$Class, FirValueParameterKind, boolean, List, int, Object)`                    | `org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer`                                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `analyzeContextSensitiveResolutionAlternatives(List, ConstraintSystemCompleter$PostponedAtomAnalyzer)`                                                                                                                                      | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `appendConeType$appendClassLikeType(StringBuilder, Function1, Set, ConeClassLikeType)`                                                                                                                                                      | `org.jetbrains.kotlin.fir.scopes.jvm.SignatureUtilsKt`                                                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `buildDefaultFlow(CFGNode, Function2)`                                                                                                                                                                                                      | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`                                                     |

##### Standard library

|  Change | Delta |           % | Samples | Function                                           | Location                                                                                                 |
| ------: | ----: | ----------: | ------: | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `<init>(int)`                                      | `java.lang.AbstractStringBuilder`                                                                        |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `allocateInstance(Object)`                         | `java.lang.invoke.DirectMethodHandle`                                                                    |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `areEqual(Object, Object)`                         | `kotlin.jvm.internal.Intrinsics`                                                                         |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `getApproximateCommonClassLoader(MethodType)`      | `java.lang.invoke.MethodHandle`                                                                          |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `putVal(int, Object, Object, boolean, boolean)`    | `java.util.HashMap`                                                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>()`                                         | `kotlin.collections.AbstractMutableList`                                                                 |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(PersistentOrderedMap)`                     | `kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMapEntriesIterator` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(int)`                                      | `kotlin.collections.builders.ListBuilder`                                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(int[], int)`                               | `java.math.BigInteger`                                                                                   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `add(Object)`                                      | `java.util.ArrayList`                                                                                    |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `afterNodeRemoval(HashMap$Node)`                   | `java.util.HashMap`                                                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `checkForComodification()`                         | `java.util.ArrayList$Itr`                                                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `compareTo(Enum)`                                  | `java.lang.Enum`                                                                                         |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `emitStaticInvoke(MemberName, LambdaForm$Name)`    | `java.lang.invoke.InvokerBytecodeGenerator`                                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `generateConstructor()`                            | `java.lang.invoke.InnerClassLambdaMetafactory`                                                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `get()`                                            | `java.lang.ThreadLocal`                                                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getDefault(Locale$Category)`                      | `java.util.Locale`                                                                                       |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getNode(Object)`                                  | `java.util.HashMap`                                                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getProxyConstructor(Class, ClassLoader, Class[])` | `java.lang.reflect.Proxy`                                                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getSerializedSize()`                              | `kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$Type`                                                |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                     | Location       |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | -------------- |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `libjvm.dylib` |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `libjvm.dylib` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `G1CMTask::drain_global_stack`                                                                                               | `libjvm.dylib` |
|  -40.0% |    -2 | 0.4% → 0.2% |   5 → 3 | `G1CardSet::add_to_howl`                                                                                                     | `libjvm.dylib` |
|  -40.0% |    -2 | 0.4% → 0.2% |   5 → 3 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                                     | `libjvm.dylib` |
|  -33.3% |    -2 | 0.5% → 0.3% |   6 → 4 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                               | `libjvm.dylib` |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `G1CardSet::add_card`                                                                                                        | `libjvm.dylib` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CardSet::add_to_container`                                                                                                | `libjvm.dylib` |
|  -50.0% |    -1 | 0.2% → 0.1% |   2 → 1 | `G1CardSetHashTable::get_or_add`                                                                                             | `libjvm.dylib` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1RegionsOnNodes::add`                                                                                                      | `libjvm.dylib` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>`                                              | `libjvm.dylib` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void G1CMTask::process_grey_task_entry<true>`                                                                               | `libjvm.dylib` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void G1ScanCardClosure::do_oop_work<narrowOop>`                                                                             | `libjvm.dylib` |
|  -16.7% |    -1 | 0.5% → 0.4% |   6 → 5 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `libjvm.dylib` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void OopOopIterateBoundedDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>`        | `libjvm.dylib` |

##### JIT

|  Change | Delta |           % | Samples | Function      | Location    |
| ------: | ----: | ----------: | ------: | ------------- | ----------- |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `zero_blocks` | `<unknown>` |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `getNonDispatchParameters(IrFunction)` (`org.jetbrains.kotlin.ir.util.IrUtilsKt`)

| Change | Delta |             % | Samples | Location                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `org.jetbrains.kotlin.ir.util.IrUtilsKt:219` |

##### `<init>()` (`org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol`)

| Change | Delta |             % | Samples | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol:27` |

##### `<init>()` (`org.jetbrains.kotlin.ir.expressions.IrExpression`)

| Change | Delta |             % | Samples | Location                                              |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.ir.expressions.IrExpression:19` |

##### `<init>(CodedInputStream, ExtensionRegistryLite)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Function`)

| Change | Delta |             % | Samples | Location                                                |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.metadata.ProtoBuf$Function:16542` |

##### `<init>(FqName, FqName, Name, ClassId, FqName)` (`org.jetbrains.kotlin.name.CallableId`)

| Change | Delta |             % | Samples | Location                                  |
| -----: | ----: | ------------: | ------: | ----------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.name.CallableId:45` |

##### `<init>(NameResolver, TypeTable, VersionRequirementTable, FirModuleData, FqName, FqName, FirTypeDeserializer, AnnotationDeserializer, FirConstDeserializer, FirKDocDeserializer, DeserializedContainerSource, FirRegularClassSymbol, List)` (`org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext`)

| Change | Delta |             % | Samples | Location                                                                |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext:43` |

##### `<init>(SmartList$1)` (`org.jetbrains.kotlin.utils.SmartList$SingletonIteratorBase`)

| Change | Delta |             % | Samples | Location                                                         |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.utils.SmartList$SingletonIteratorBase:238` |

##### `<init>(String, MethodNode, Interpreter, boolean, Function2, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`)

| Change | Delta |             % | Samples | Location                                                                 |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer:47` |

##### `<init>(Type, KotlinTypeMarker)` (`org.jetbrains.kotlin.codegen.StackValue$OnStack`)

| Change | Delta |             % | Samples | Location                                              |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.codegen.StackValue$OnStack:407` |

##### `<init>(int, int)` (`org.jetbrains.org.objectweb.asm.tree.analysis.Frame`)

| Change | Delta |             % | Samples | Location                                                 |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.org.objectweb.asm.tree.analysis.Frame:96` |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrConst`)

| Change | Delta |             % | Samples | Location                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.ir.expressions.IrConst:22` |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrReturn`)

| Change | Delta |             % | Samples | Location                                          |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.ir.expressions.IrReturn:24` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl`)

| Change | Delta |             % | Samples | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl:40` |

##### `addNonLocalTowerDataElements(List)` (`org.jetbrains.kotlin.fir.declarations.FirTowerDataContext`)

| Change | Delta |             % | Samples | Location                                                        |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.fir.declarations.FirTowerDataContext:131` |

##### `addPossibleNewConstraint(TypeVariableMarker, Constraint)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector`)

| Change | Delta |             % | Samples | Location                                                                                                               |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector:289` |

##### `analyze()` (`org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`)

| Change | Delta |             % | Samples | Location                                                           |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer:51` |

##### `approximateParametrizedType$lambda$0(AbstractTypeApproximator, TypeApproximatorConfiguration, AbstractTypeApproximator$Cache, KotlinTypeMarker, int)` (`org.jetbrains.kotlin.types.AbstractTypeApproximator`)

| Change | Delta |             % | Samples | Location                                                  |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.types.AbstractTypeApproximator:763` |

##### `check(CheckerContext, DiagnosticReporter, FirAnnotationCall)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker`)

| Change | Delta |             % | Samples | Location                                                                                  |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker:57` |

##### `check(CheckerContext, DiagnosticReporter, FirDeclaration)` (`org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirCyclicTypeBoundsChecker`)

| Change | Delta |             % | Samples | Location                                                                               |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirCyclicTypeBoundsChecker:23` |

##### `newNode(int, Object, Object, HashMap$Node)` (`java.util.LinkedHashMap`)

| Change | Delta |             % | Samples | Location                      |
| -----: | ----: | ------------: | ------: | ----------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `java.util.LinkedHashMap:281` |

##### `next()` (`java.util.ArrayList$Itr`)

| Change | Delta |             % | Samples | Location                       |
| -----: | ----: | ------------: | ------: | ------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `java.util.ArrayList$Itr:1049` |

##### `<init>()` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `java.util.ArrayList:169` |

##### `<init>()` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Location                |
| -----: | ----: | ------------: | ------: | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `java.util.HashMap:478` |

##### `<init>(InputStream, Object, Charset)` (`sun.nio.cs.StreamDecoder`)

| Change | Delta |             % | Samples | Location                       |
| -----: | ----: | ------------: | ------: | ------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `sun.nio.cs.StreamDecoder:308` |

##### `<init>(KClassImpl)` (`kotlin.reflect.jvm.internal.KClassImpl$Data`)

| Change | Delta |             % | Samples | Location                                          |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `kotlin.reflect.jvm.internal.KClassImpl$Data:234` |

##### `<init>(Label)` (`jdk.internal.org.objectweb.asm.Frame`)

| Change | Delta |             % | Samples | Location                                   |
| -----: | ----: | ------------: | ------: | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `jdk.internal.org.objectweb.asm.Frame:275` |

##### `<init>(boolean)` (`java.util.zip.Inflater`)

| Change | Delta |             % | Samples | Location                     |
| -----: | ----: | ------------: | ------: | ---------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `java.util.zip.Inflater:133` |

##### `<init>(int, float, int)` (`java.util.concurrent.ConcurrentHashMap`)

| Change | Delta |             % | Samples | Location                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `java.util.concurrent.ConcurrentHashMap:900` |

##### `addType(String)` (`jdk.internal.org.objectweb.asm.SymbolTable`)

| Change | Delta |             % | Samples | Location                                          |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `jdk.internal.org.objectweb.asm.SymbolTable:1180` |

##### `asTypeCached(MethodType)` (`java.lang.invoke.MethodHandle`)

| Change | Delta |             % | Samples | Location                            |
| -----: | ----: | ------------: | ------: | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `java.lang.invoke.MethodHandle:874` |

##### `checkIndex(int, int)` (`java.util.Objects`)

| Change | Delta |             % | Samples | Location                |
| -----: | ----: | ------------: | ------: | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `java.util.Objects:385` |

##### `checkNotNull(Object)` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |             % | Samples | Location                            |
| -----: | ----: | ------------: | ------: | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `kotlin.jvm.internal.Intrinsics:24` |

##### `checkNotNull(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |             % | Samples | Location                            |
| -----: | ----: | ------------: | ------: | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `kotlin.jvm.internal.Intrinsics:30` |

##### `checkNotNullExpressionValue(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |             % | Samples | Location                            |
| -----: | ----: | ------------: | ------: | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `kotlin.jvm.internal.Intrinsics:92` |

##### `copyOfRangeByte(byte[], int, int)` (`java.util.Arrays`)

| Change | Delta |             % | Samples | Location                |
| -----: | ----: | ------------: | ------: | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `java.util.Arrays:3863` |

##### `ensureItemIterator()` (`kotlin.sequences.FlatteningSequence$iterator$1`)

| Change | Delta |             % | Samples | Location                                             |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `kotlin.sequences.FlatteningSequence$iterator$1:363` |

##### `equals(Object)` (`java.lang.Object`)

|  Change | Delta |      % | Samples | Location               |
| ------: | ----: | -----: | ------: | ---------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `java.lang.Object:164` |

##### `filterNot(Sequence, Function1)` (`kotlin.sequences.SequencesKt___SequencesKt`)

| Change | Delta |             % | Samples | Location                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `kotlin.sequences.SequencesKt___SequencesKt:503` |

##### `findKey(Object)` (`kotlin.collections.builders.MapBuilder`)

| Change | Delta |             % | Samples | Location                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `kotlin.collections.builders.MapBuilder:304` |

##### `createSubstitutionForScope(List, ConeClassLikeType, FirSession)` (`org.jetbrains.kotlin.fir.resolve.SupertypeUtilsKt`)

|  Change | Delta |            % | Samples | Location                                                |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.resolve.SupertypeUtilsKt:191` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.resolve.SupertypeUtilsKt:203` |

##### `<init>()` (`org.jetbrains.kotlin.fir.expressions.builder.FirFunctionCallBuilder`)

|  Change | Delta |             % | Samples | Location                                                                 |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.expressions.builder.FirFunctionCallBuilder:26` |

##### `<init>(CommonBackendContext, HeaderInfoBuilder)` (`org.jetbrains.kotlin.backend.common.lower.loops.handlers.ReversedHandler`)

|  Change | Delta |             % | Samples | Location                                                                      |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.backend.common.lower.loops.handlers.ReversedHandler:38` |

##### `<init>(FirFunction, EffectiveVisibility, FirSession, FirInlineDeclarationChecker$InlineFunctionBodyContext)` (`org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirInlineDeclarationChecker$InlineFunctionBodyContext`)

|  Change | Delta |             % | Samples | Location                                                                                                          |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirInlineDeclarationChecker$InlineFunctionBodyContext:54` |

##### `<init>(FqNameUnsafe)` (`org.jetbrains.kotlin.name.FqName`)

|  Change | Delta |             % | Samples | Location                              |
| ------: | ----: | ------------: | ------: | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.name.FqName:41` |

##### `<init>(InsnSequence)` (`org.jetbrains.kotlin.codegen.InsnSequence$iterator$1`)

|  Change | Delta |             % | Samples | Location                                                  |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.codegen.InsnSequence$iterator$1:15` |

##### `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirTypeRef, Name, List, FirValueParameterSymbol, FirExpression, FirBasedSymbol, boolean, boolean, boolean, FirValueParameterKind)` (`org.jetbrains.kotlin.fir.declarations.impl.FirValueParameterImpl`)

|  Change | Delta |             % | Samples | Location                                                              |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.declarations.impl.FirValueParameterImpl:32` |

##### `<init>(MethodNode)` (`org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackContext`)

|  Change | Delta |             % | Samples | Location                                                                 |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackContext:114` |

##### `<init>(String, String)` (`org.jetbrains.kotlin.metadata.jvm.deserialization.JvmMemberSignature$Field`)

|  Change | Delta |             % | Samples | Location                                                                        |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.metadata.jvm.deserialization.JvmMemberSignature$Field:23` |

##### `<init>(TypeParameterMappings, ReifiedTypeInliner$IntrinsicsSupport, TypeSystemCommonBackendContext, LanguageVersionSettings, boolean)` (`org.jetbrains.kotlin.codegen.inline.ReifiedTypeInliner`)

|  Change | Delta |             % | Samples | Location                                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.codegen.inline.ReifiedTypeInliner:45` |

##### `Implicit(int)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`)

|  Change | Delta |             % | Samples | Location                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup:201` |

##### `accept(ClassVisitor, int)` (`org.jetbrains.org.objectweb.asm.ClassReader`)

|  Change | Delta |             % | Samples | Location                                          |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.org.objectweb.asm.ClassReader:434` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.FirFunctionTypeParameter`)

|  Change | Delta |             % | Samples | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.FirFunctionTypeParameter:26` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.types.impl.FirUserTypeRefImpl`)

|  Change | Delta |             % | Samples | Location                                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.types.impl.FirUserTypeRefImpl:55` |

##### `addValueParametersTo$default(FirMemberDeserializer, List, FirBasedSymbol, FirRegularClassBuilder, MessageLite, AnnotationDeserializer$CallableKind, ProtoBuf$Class, FirValueParameterKind, boolean, List, int, Object)` (`org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer`)

|  Change | Delta |             % | Samples | Location                                                             |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer:861` |

##### `analyzeContextSensitiveResolutionAlternatives(List, ConstraintSystemCompleter$PostponedAtomAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |             % | Samples | Location                                                                   |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter:322` |

##### `appendConeType$appendClassLikeType(StringBuilder, Function1, Set, ConeClassLikeType)` (`org.jetbrains.kotlin.fir.scopes.jvm.SignatureUtilsKt`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.scopes.jvm.SignatureUtilsKt:135` |

##### `buildDefaultFlow(CFGNode, Function2)` (`org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`)

|  Change | Delta |             % | Samples | Location                                                        |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer:1655` |

##### `<init>(int)` (`java.lang.AbstractStringBuilder`)

|  Change | Delta |            % | Samples | Location                              |
| ------: | ----: | -----------: | ------: | ------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `java.lang.AbstractStringBuilder:99`  |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `java.lang.AbstractStringBuilder:101` |

##### `allocateInstance(Object)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |             % | Samples | Location                                  |
| ------: | ----: | ------------: | ------: | ----------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `java.lang.invoke.DirectMethodHandle:501` |

##### `areEqual(Object, Object)` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |      % | Samples | Location                             |
| -----: | ----: | -----: | ------: | ------------------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `kotlin.jvm.internal.Intrinsics:169` |

##### `getApproximateCommonClassLoader(MethodType)` (`java.lang.invoke.MethodHandle`)

|  Change | Delta |            % | Samples | Location                            |
| ------: | ----: | -----------: | ------: | ----------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `java.lang.invoke.MethodHandle:923` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `java.lang.invoke.MethodHandle:924` |

##### `putVal(int, Object, Object, boolean, boolean)` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Location                |
| ------: | ----: | -----------: | ------: | ----------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `java.util.HashMap:637` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `java.util.HashMap:648` |

##### `<init>()` (`kotlin.collections.AbstractMutableList`)

|  Change | Delta |             % | Samples | Location                                    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `kotlin.collections.AbstractMutableList:15` |

##### `<init>(PersistentOrderedMap)` (`kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMapEntriesIterator`)

|  Change | Delta |             % | Samples | Location                                                                                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMapEntriesIterator:35` |

##### `<init>(int)` (`kotlin.collections.builders.ListBuilder`)

|  Change | Delta |             % | Samples | Location                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `kotlin.collections.builders.ListBuilder:15` |

##### `<init>(int[], int)` (`java.math.BigInteger`)

|  Change | Delta |             % | Samples | Location                    |
| ------: | ----: | ------------: | ------: | --------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.math.BigInteger:1151` |

##### `add(Object)` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Location                  |
| ------: | ----: | ------------: | ------: | ------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.util.ArrayList:495` |

##### `afterNodeRemoval(HashMap$Node)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Location                 |
| ------: | ----: | ------------: | ------: | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.util.HashMap:1943` |

##### `checkForComodification()` (`java.util.ArrayList$Itr`)

|  Change | Delta |             % | Samples | Location                       |
| ------: | ----: | ------------: | ------: | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.util.ArrayList$Itr:1094` |

##### `compareTo(Enum)` (`java.lang.Enum`)

|  Change | Delta |             % | Samples | Location             |
| ------: | ----: | ------------: | ------: | -------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.lang.Enum:218` |

##### `emitStaticInvoke(MemberName, LambdaForm$Name)` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |             % | Samples | Location                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.lang.invoke.InvokerBytecodeGenerator:1046` |

##### `generateConstructor()` (`java.lang.invoke.InnerClassLambdaMetafactory`)

|  Change | Delta |             % | Samples | Location                                           |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.lang.invoke.InnerClassLambdaMetafactory:413` |

##### `get()` (`java.lang.ThreadLocal`)

|  Change | Delta |             % | Samples | Location                    |
| ------: | ----: | ------------: | ------: | --------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.lang.ThreadLocal:172` |

##### `getDefault(Locale$Category)` (`java.util.Locale`)

|  Change | Delta |             % | Samples | Location                |
| ------: | ----: | ------------: | ------: | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.util.Locale:1021` |

##### `getNode(Object)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Location                |
| ------: | ----: | ------------: | ------: | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.util.HashMap:578` |

##### `getProxyConstructor(Class, ClassLoader, Class[])` (`java.lang.reflect.Proxy`)

|  Change | Delta |             % | Samples | Location                      |
| ------: | ----: | ------------: | ------: | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.lang.reflect.Proxy:427` |

##### `getSerializedSize()` (`kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$Type`)

|  Change | Delta |             % | Samples | Location                                                       |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$Type:6271` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `tlv_get_addr` (`libdyld.dylib`)

|  Change | Delta |           % | Samples | Caller                                         | Location       |
| ------: | ----: | ----------: | ------: | ---------------------------------------------- | -------------- |
|     new |    +3 | 0.0% → 7.5% |   0 → 3 | `LinearScan::build_intervals`                  | `libjvm.dylib` |
|     new |    +2 | 0.0% → 5.0% |   0 → 2 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |
|     new |    +2 | 0.0% → 5.0% |   0 → 2 | `GraphBuilder::invoke`                         | `libjvm.dylib` |
| removed |    -1 | 5.0% → 0.0% |   1 → 0 | `BlockBegin::BlockBegin`                       | `libjvm.dylib` |
|     new |    +1 | 0.0% → 2.5% |   0 → 1 | `BlockListBuilder::BlockListBuilder`           | `libjvm.dylib` |

##### `__psynch_cvwait` (`libsystem_kernel.dylib`)

|  Change | Delta |      % | Samples | Caller                  | Location       |
| ------: | ----: | -----: | ------: | ----------------------- | -------------- |
| +283.3% |   +17 | 100.0% |  6 → 23 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                            | Location       |
| ------: | ----: | -----: | ------: | --------------------------------- | -------------- |
| +366.7% |   +11 | 100.0% |  3 → 14 | `PhaseIdealLoop::build_loop_late` | `libjvm.dylib` |

##### `__psynch_mutexwait` (`libsystem_kernel.dylib`)

| Change | Delta |      % | Samples | Caller                              | Location                  |
| -----: | ----: | -----: | ------: | ----------------------------------- | ------------------------- |
| +56.3% |    +9 | 100.0% | 16 → 25 | `_pthread_mutex_firstfit_lock_slow` | `libsystem_pthread.dylib` |

##### `pthread_jit_write_protect_np` (`libsystem_pthread.dylib`)

| Change | Delta |            % | Samples | Caller                                   | Location               |
| -----: | ----: | -----------: | ------: | ---------------------------------------- | ---------------------- |
|    new |    +5 | 0.0% → 26.3% |   0 → 5 | `jni_GetPrimitiveArrayCritical`          | `libjvm.dylib`         |
|    new |    +2 | 0.0% → 10.5% |   0 → 2 | `InterpreterRuntime::anewarray`          | `libjvm.dylib`         |
|    new |    +1 |  0.0% → 5.3% |   0 → 1 | `<init>(String, int)`                    | `java.math.BigInteger` |
|    new |    +1 |  0.0% → 5.3% |   0 → 1 | `InterpreterRuntime::resolve_from_cache` | `libjvm.dylib`         |
|    new |    +1 |  0.0% → 5.3% |   0 → 1 | `JVM_GetProtectionDomain`                | `libjvm.dylib`         |

##### `PhaseIterGVN::add_users_to_worklist` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                        | Location       |
| -----: | ----: | -----------: | ------: | ----------------------------- | -------------- |
|    new |    +3 | 0.0% → 37.5% |   0 → 3 | `PhaseIterGVN::transform_old` | `libjvm.dylib` |
|    new |    +2 | 0.0% → 25.0% |   0 → 2 | `PhaseIterGVN::PhaseIterGVN`  | `libjvm.dylib` |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `Compile::Optimize`           | `libjvm.dylib` |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `IfNode::dominated_by`        | `libjvm.dylib` |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `Node::remove_dead_region`    | `libjvm.dylib` |

##### `IntervalWalker::walk_to` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                           | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------------- |
| +500.0% |    +5 | 50.0% → 66.7% |   1 → 6 | `IntervalWalker::walk_to`        | `libjvm.dylib` |
|     new |    +2 |  0.0% → 22.2% |   0 → 2 | `LinearScan::allocate_registers` | `libjvm.dylib` |

##### `PhaseChaitin::gather_lrg_masks` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                            | Location       |
| ------: | ----: | -----: | ------: | --------------------------------- | -------------- |
| +120.0% |    +6 | 100.0% |  5 → 11 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                                                                         | Location                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `buildParameters()`                                                                                                                                                                                                                                                            | `org.jetbrains.kotlin.codegen.inline.ParametersBuilder`          |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `copy$default(FirDeclarationStatus, Visibility, Modality, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, ReturnValueStatus, int, Object)` | `org.jetbrains.kotlin.fir.UtilsKt`                               |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `equals(Object)`                                                                                                                                                                                                                                                               | `org.jetbrains.kotlin.load.java.structure.impl.JavaElementImpl`  |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `getChild(KtSourceElement, Set, int, int, boolean)`                                                                                                                                                                                                                            | `org.jetbrains.kotlin.fir.analysis.FirSourceUtilsKt`             |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `loadFunction$default(FirMemberDeserializer, ProtoBuf$Function, ProtoBuf$Class, FirClassSymbol, FirDeclarationOrigin, int, Object)`                                                                                                                                            | `org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer` |

##### `LinearScan::build_intervals` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                       | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------- | -------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                                                            | Location       |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------------------- | -------------- |
| +100.0% |    +4 | 100.0% → 88.9% |   4 → 8 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `libjvm.dylib` |
|     new |    +1 |   0.0% → 11.1% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `libjvm.dylib` |

##### `PhaseCFG::partial_latency_of_defs` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                            | Location       |
| -----: | ----: | -----------: | ------: | --------------------------------- | -------------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `PhaseCFG::global_code_motion`    | `libjvm.dylib` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `PhaseCFG::do_global_code_motion` | `libjvm.dylib` |

##### `PhaseChaitin::build_ifg_virtual` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                            | Location       |
| ------: | ----: | -----: | ------: | --------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `resource_allocate_bytes` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                                                                       | Location       |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------- | -------------- |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `BlockBegin::BlockBegin`                                                     | `libjvm.dylib` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `BlockListBuilder::BlockListBuilder`                                         | `libjvm.dylib` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_method`                                              | `libjvm.dylib` |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `CompiledMethod::cleanup_inline_caches_impl`                                 | `libjvm.dylib` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `GrowableArrayWithAllocator<CodeStub*, GrowableArray<CodeStub*>>::expand_to` | `libjvm.dylib` |

##### `BlockListBuilder::set_leaders` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                               | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------------ | -------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `BlockListBuilder::BlockListBuilder` | `libjvm.dylib` |

##### `BytecodeStream::next` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                           | Location       |
| -----: | ----: | -----------: | ------: | -------------------------------- | -------------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `GenerateOopMap::interp_bb`      | `libjvm.dylib` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `Method::compute_has_loops_flag` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `RetTable::compute_ret_table`    | `libjvm.dylib` |

##### `Compile::identify_useful_nodes` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                   | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | -------------- |
| +150.0% |    +3 | 50.0% → 71.4% |   2 → 5 | `PhaseRemoveUseless::PhaseRemoveUseless` | `libjvm.dylib` |

##### `DebugInformationRecorder::serialize_scope_values` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                          | Location       |
| ------: | ----: | -------------: | ------: | ----------------------------------------------- | -------------- |
| +200.0% |    +2 | 100.0% → 75.0% |   1 → 3 | `DebugInformationRecorder::create_scope_values` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 25.0% |   0 → 1 | `IRScopeDebugInfo::record_debug_info`           | `libjvm.dylib` |

##### `G1CodeRootSet::add` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller             | Location       |
| -----: | ----: | ------------: | ------: | ------------------ | -------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `nmethod::oops_do` | `libjvm.dylib` |

##### `I2C/C2I adapters` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                       | Location                                                                                   |
| ------: | ----: | -----------: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `<init>(CheckerContext, DiagnosticReporter)` | `org.jetbrains.kotlin.fir.analysis.checkers.extra.FirUnusedExpressionChecker$UsageVisitor` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `asString()`                                 | `org.jetbrains.kotlin.name.ClassId`                                                        |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `computeIfAbsent(Object, Function)`          | `java.util.concurrent.ConcurrentHashMap`                                                   |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `get(int)`                                   | `org.jetbrains.kotlin.metadata.deserialization.TypeTable`                                  |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `getType(int)`                               | `java.lang.Character`                                                                      |

##### `LIR_OpVisitState::visit` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------- | -------------- |
|     new |    +2 |  0.0% → 33.3% |   0 → 2 | `LinearScan::do_linear_scan`          | `libjvm.dylib` |
|  +50.0% |    +1 | 66.7% → 50.0% |   2 → 3 | `LinearScan::assign_reg_num`          | `libjvm.dylib` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `LinearScan::build_intervals`         | `libjvm.dylib` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `LinearScan::compute_local_live_sets` | `libjvm.dylib` |

##### `PhaseCFG::schedule_late` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                         | Location       |
| ------: | ----: | -----: | ------: | ------------------------------ | -------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `PhaseCFG::global_code_motion` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_tree` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                               | Location       |
| ------: | ----: | -----: | ------: | ------------------------------------ | -------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhiNode::Value` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                        | Location       |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseIterGVN::transform_old` | `libjvm.dylib` |

##### `Scheduling::anti_do_def` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                        | Location       |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | -------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `Scheduling::ComputeRegisterAntidependencies` | `libjvm.dylib` |

##### `ValueStack::values_do` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                           | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------------- |
| +200.0% |    +2 | 50.0% → 60.0% |   1 → 3 | `SubstitutionResolver::block_do` | `libjvm.dylib` |
|     new |    +2 |  0.0% → 40.0% |   0 → 2 | `UseCountComputer::block_do`     | `libjvm.dylib` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `Invoke::state_values_do`        | `libjvm.dylib` |

##### `ciMethodData::bci_to_data` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                                  | Location       |
| -----: | ----: | -----------: | ------: | --------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `LIR_Assembler::emit_profile_call`      | `libjvm.dylib` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `GraphBuilder::args_list_for_profiling` | `libjvm.dylib` |

##### `BoolNode::Ideal` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                           | Location       |
| -----: | ----: | -----------: | ------: | -------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `GraphKit::gen_subtype_check`    | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseGVN::transform_no_reclaim` | `libjvm.dylib` |

##### `BoolNode::Value` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller               | Location       |
| -----: | ----: | ------------: | ------: | -------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseCCP::PhaseCCP` | `libjvm.dylib` |

##### `CodeBuffer::relocate_code_to` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                     | Location       |
| -----: | ----: | ------------: | ------: | -------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `CodeBuffer::copy_code_to` | `libjvm.dylib` |

##### `PackedTableLookup::search` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                 | Location       |
| -----: | ----: | ------------: | ------: | -------------------------------------- | -------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `FieldInfoReader::search_table_lookup` | `libjvm.dylib` |

##### `VerificationType::is_assignable_from` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                            | Location       |
| -----: | ----: | ------------: | ------: | --------------------------------- | -------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `StackMapFrame::is_assignable_to` | `libjvm.dylib` |

##### `__psynch_cvbroad` (`libsystem_kernel.dylib`)

| Change | Delta |             % | Samples | Caller                               | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------------ | -------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `CompileBroker::create_compile_task` | `libjvm.dylib` |

##### `fwd_copy_drain` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                                          | Location       |
| -----: | ----: | -----------: | ------: | ----------------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `G1ParScanThreadState::trim_queue_to_threshold` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `CodeBuffer::copy_code_to`                      | `libjvm.dylib` |

##### `Block::Block` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                | Location       |
| -----: | ----: | ------------: | ------: | --------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseCFG::build_cfg` | `libjvm.dylib` |

##### `ClassFileParser::parse_constant_pool_entries` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                 | Location       |
| -----: | ----: | ------------: | ------: | -------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassFileParser::parse_constant_pool` | `libjvm.dylib` |

##### `ClassFileParser::verify_legal_field_name` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                       | Location       |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassFileParser::parse_localvariable_table` | `libjvm.dylib` |

##### `CodeCache::make_marked_nmethods_deoptimized` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                                  | Location       |
| ------: | ----: | -----: | ------: | --------------------------------------- | -------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `Deoptimization::deoptimize_all_marked` | `libjvm.dylib` |

##### `CodeHeap::block_start` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                                        | Location       |
| -----: | ----: | -----------: | ------: | --------------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `CodeCache::make_marked_nmethods_deoptimized` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `CodeCache::next_blob`                        | `libjvm.dylib` |

##### `JNIHandles::make_local` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                                 | Location       |
| -----: | ----: | -----------: | ------: | -------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ciObjectFactory::create_new_metadata` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ciObjectFactory::create_new_object`   | `libjvm.dylib` |

##### `LinkResolver::runtime_resolve_interface_method` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                 | Location       |
| -----: | ----: | ------------: | ------: | -------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `LinkResolver::resolve_interface_call` | `libjvm.dylib` |

##### `MethodData::is_methodData` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                 | Location       |
| -----: | ----: | ------------: | ------: | ---------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `nmethod::new_nmethod` | `libjvm.dylib` |

##### `MoveResolver::resolve_mappings` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                          | Location       |
| -----: | ----: | -----------: | ------: | ------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LinearScan::do_linear_scan`    | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `LinearScanWalker::insert_move` | `libjvm.dylib` |

##### `Parse::do_one_block` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                 | Location       |
| -----: | ----: | ------------: | ------: | ---------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Parse::do_all_blocks` | `libjvm.dylib` |

##### `getNonDispatchParameters(IrFunction)` (`org.jetbrains.kotlin.ir.util.IrUtilsKt`)

| Change | Delta |             % | Samples | Caller                                                | Location                                                         |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------- | ---------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `mapSignature(IrFunction, boolean, boolean, boolean)` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `<init>()` (`org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol`)

| Change | Delta |             % | Samples | Caller                             | Location                                                  |
| -----: | ----: | ------------: | ------: | ---------------------------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(DefaultConstructorMarker)` | `org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol` |

##### `<init>()` (`org.jetbrains.kotlin.ir.expressions.IrExpression`)

| Change | Delta |             % | Samples | Caller     | Location                                     |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>()` | `org.jetbrains.kotlin.ir.expressions.IrLoop` |

##### `<init>(CodedInputStream, ExtensionRegistryLite)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Function`)

| Change | Delta |             % | Samples | Caller                                                        | Location                                          |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------- | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(CodedInputStream, ExtensionRegistryLite, ProtoBuf$1)` | `org.jetbrains.kotlin.metadata.ProtoBuf$Function` |

##### `<init>(ConeTypeApproximator, TypeApproximatorConfiguration)` (`org.jetbrains.kotlin.fir.types.ConeTypeApproximator$$Lambda.0x000000800168fdb8`)

| Change | Delta |             % | Samples | Caller                                     | Location                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `newInvokeSpecial(Object, Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `<init>(FqName, FqName, Name, ClassId, FqName)` (`org.jetbrains.kotlin.name.CallableId`)

| Change | Delta |             % | Samples | Caller                         | Location                               |
| -----: | ----: | ------------: | ------: | ------------------------------ | -------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(FqName, FqName, Name)` | `org.jetbrains.kotlin.name.CallableId` |

##### `<init>(NameResolver, TypeTable, VersionRequirementTable, FirModuleData, FqName, FqName, FirTypeDeserializer, AnnotationDeserializer, FirConstDeserializer, FirKDocDeserializer, DeserializedContainerSource, FirRegularClassSymbol, List)` (`org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext`)

| Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                                                                                                          | Location                                                                       |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `createRootContext(NameResolver, TypeTable, FirModuleData, VersionRequirementTable, AnnotationDeserializer, FirTypeDeserializer$FlexibleTypeFactory, FirConstDeserializer, FirKDocDeserializer, FqName, FqName, List, DeserializedContainerSource, FirRegularClassSymbol, EffectiveVisibility, FirBasedSymbol)` | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext$Companion` |

##### `<init>(SmartList$1)` (`org.jetbrains.kotlin.utils.SmartList$SingletonIteratorBase`)

| Change | Delta |             % | Samples | Caller              | Location                                                 |
| -----: | ----: | ------------: | ------: | ------------------- | -------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(SmartList)` | `org.jetbrains.kotlin.utils.SmartList$SingletonIterator` |

##### `<init>(String, MethodNode, Interpreter, boolean, Function2, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`)

| Change | Delta |             % | Samples | Caller                          | Location                                                                                   |
| -----: | ----: | ------------: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `transform(String, MethodNode)` | `org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer` |

##### `<init>(Type, KotlinTypeMarker)` (`org.jetbrains.kotlin.codegen.StackValue$OnStack`)

| Change | Delta |             % | Samples | Caller                                                                                                   | Location                                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `genOrGetLocal$org_jetbrains_kotlin_backend_jvm_codegen(IrExpression, Type, IrType, BlockInfo, boolean)` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen` |

##### `<init>(int, int)` (`org.jetbrains.org.objectweb.asm.tree.analysis.Frame`)

| Change | Delta |             % | Samples | Caller                      | Location                                                              |
| -----: | ----: | ------------: | ------: | --------------------------- | --------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `_init_$lambda$0(int, int)` | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer` |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrConst`)

| Change | Delta |             % | Samples | Caller                              | Location                                       |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.expressions.IrBranch` |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrReturn`)

| Change | Delta |             % | Samples | Caller                              | Location                                          |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.expressions.IrBlockBody` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl`)

| Change | Delta |             % | Samples | Caller                          | Location                                                                                                                |
| -----: | ----: | ------------: | ------: | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visitElement(FirElement, Set)` | `org.jetbrains.kotlin.fir.analysis.collectors.components.ControlFlowAnalysisDiagnosticComponent$LocalPropertyCollector` |

##### `addNonLocalTowerDataElements(List)` (`org.jetbrains.kotlin.fir.declarations.FirTowerDataContext`)

| Change | Delta |             % | Samples | Caller                                                                  | Location                                                                        |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `withScopesForClass(FirClass, SessionAndScopeSessionHolder, Function0)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.BodyResolveContext` |

##### `addPossibleNewConstraint(TypeVariableMarker, Constraint)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector`)

| Change | Delta |             % | Samples | Caller                                                                                  | Location                                                                                                           |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `addNewIncorporatedConstraint(TypeVariableMarker, KotlinTypeMarker, ConstraintContext)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |

##### `analyze()` (`org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`)

| Change | Delta |             % | Samples | Caller                                        | Location                                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `preprocessNodeBeforeInline(MethodNode, Map)` | `org.jetbrains.kotlin.codegen.inline.MethodInliner` |

##### `approximateParametrizedType$lambda$0(AbstractTypeApproximator, TypeApproximatorConfiguration, AbstractTypeApproximator$Cache, KotlinTypeMarker, int)` (`org.jetbrains.kotlin.types.AbstractTypeApproximator`)

| Change | Delta |             % | Samples | Caller     | Location                                                                         |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `invoke()` | `org.jetbrains.kotlin.types.AbstractTypeApproximator$$Lambda.0x000000800169fb60` |

##### `check(CheckerContext, DiagnosticReporter, FirAnnotationCall)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker`)

| Change | Delta |             % | Samples | Caller                                                    | Location                                                                               |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `check(CheckerContext, DiagnosticReporter, FirStatement)` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker` |

##### `check(CheckerContext, DiagnosticReporter, FirDeclaration)` (`org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirCyclicTypeBoundsChecker`)

| Change | Delta |             % | Samples | Caller                                                   | Location                                                                                        |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visitValueParameter(FirValueParameter, CheckerContext)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.DeclarationCheckersDiagnosticComponent` |

##### `newNode(int, Object, Object, HashMap$Node)` (`java.util.LinkedHashMap`)

| Change | Delta |             % | Samples | Caller                                          | Location            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `putVal(int, Object, Object, boolean, boolean)` | `java.util.HashMap` |

##### `next()` (`java.util.ArrayList$Itr`)

| Change | Delta |            % | Samples | Caller                                                      | Location                                                           |
| -----: | ----: | -----------: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `convertFunctionContent(IrFunction, FirFunction, FirClass)` | `org.jetbrains.kotlin.fir.backend.generators.ClassMemberGenerator` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `zip(Iterable, Object[])`                                   | `kotlin.collections.CollectionsKt___CollectionsKt`                 |

##### `<init>()` (`java.util.ArrayList`)

| Change | Delta |             % | Samples | Caller                                                                  | Location                                                    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------- | ----------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `traverseOnce(ControlFlowGraph, PathAwareControlFlowGraphVisitor, Map)` | `org.jetbrains.kotlin.fir.analysis.cfa.util.CfgTraverserKt` |

##### `<init>()` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller          | Location                             |
| -----: | ----: | ------------: | ------: | --------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `parse(String)` | `com.intellij.util.lang.JavaVersion` |

##### `<init>(InputStream, Object, Charset)` (`sun.nio.cs.StreamDecoder`)

| Change | Delta |             % | Samples | Caller                                               | Location                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `forInputStreamReader(InputStream, Object, Charset)` | `sun.nio.cs.StreamDecoder` |

##### `<init>(KClassImpl)` (`kotlin.reflect.jvm.internal.KClassImpl$Data`)

| Change | Delta |             % | Samples | Caller                      | Location                                 |
| -----: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `data$lambda$0(KClassImpl)` | `kotlin.reflect.jvm.internal.KClassImpl` |

##### `<init>(Label)` (`jdk.internal.org.objectweb.asm.Frame`)

| Change | Delta |             % | Samples | Caller              | Location                                      |
| -----: | ----: | ------------: | ------: | ------------------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visitLabel(Label)` | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `<init>(boolean)` (`java.util.zip.Inflater`)

| Change | Delta |             % | Samples | Caller                                                                                | Location                                                          |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `contentsToByteArray$lambda$0(ZipEntryDescription, LargeDynamicMappedBuffer$Mapping)` | `org.jetbrains.kotlin.cli.jvm.compiler.jarfs.ZipImplementationKt` |

##### `<init>(int, float, int)` (`java.util.concurrent.ConcurrentHashMap`)

| Change | Delta |             % | Samples | Caller        | Location                                 |
| -----: | ----: | ------------: | ------: | ------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(int)` | `java.util.concurrent.ConcurrentHashMap` |

##### `addType(String)` (`jdk.internal.org.objectweb.asm.SymbolTable`)

| Change | Delta |             % | Samples | Caller                                   | Location                               |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | -------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `execute(int, int, Symbol, SymbolTable)` | `jdk.internal.org.objectweb.asm.Frame` |

##### `asTypeCached(MethodType)` (`java.lang.invoke.MethodHandle`)

| Change | Delta |             % | Samples | Caller               | Location                        |
| -----: | ----: | ------------: | ------: | -------------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `asType(MethodType)` | `java.lang.invoke.MethodHandle` |

##### `checkIndex(int, int)` (`java.util.Objects`)

| Change | Delta |             % | Samples | Caller     | Location              |
| -----: | ----: | ------------: | ------: | ---------- | --------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `get(int)` | `java.util.ArrayList` |

##### `checkNotNull(Object)` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |             % | Samples | Caller                                    | Location                                                                                           |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | -------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `simplifyTrivialInstructions(MethodNode)` | `org.jetbrains.kotlin.codegen.optimization.temporaryVals.TemporaryVariablesEliminationTransformer` |

##### `checkNotNull(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |             % | Samples | Caller     | Location                                        |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>()` | `org.jetbrains.kotlin.util.AttributeArrayOwner` |

##### `checkNotNullExpressionValue(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |             % | Samples | Caller              | Location                                                                            |
| -----: | ----: | ------------: | ------: | ------------------- | ----------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getClassId(Class)` | `kotlin.reflect.jvm.internal.impl.descriptors.runtime.structure.ReflectClassUtilKt` |

##### `copyOfRangeByte(byte[], int, int)` (`java.util.Arrays`)

| Change | Delta |             % | Samples | Caller                          | Location           |
| -----: | ----: | ------------: | ------: | ------------------------------- | ------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `copyOfRange(byte[], int, int)` | `java.util.Arrays` |

##### `ensureItemIterator()` (`kotlin.sequences.FlatteningSequence$iterator$1`)

| Change | Delta |             % | Samples | Caller      | Location                                         |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `hasNext()` | `kotlin.sequences.FlatteningSequence$iterator$1` |

##### `equals(Object)` (`java.lang.Object`)

|  Change | Delta |      % | Samples | Caller                     | Location                         |
| ------: | ----: | -----: | ------: | -------------------------- | -------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `areEqual(Object, Object)` | `kotlin.jvm.internal.Intrinsics` |

##### `filterNot(Sequence, Function1)` (`kotlin.sequences.SequencesKt___SequencesKt`)

| Change | Delta |             % | Samples | Caller                    | Location                                     |
| -----: | ----: | ------------: | ------: | ------------------------- | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `filterNotNull(Sequence)` | `kotlin.sequences.SequencesKt___SequencesKt` |

##### `findKey(Object)` (`kotlin.collections.builders.MapBuilder`)

| Change | Delta |             % | Samples | Caller                | Location                                 |
| -----: | ----: | ------------: | ------: | --------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `containsKey(Object)` | `kotlin.collections.builders.MapBuilder` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                                                             | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `libjvm.dylib` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                               | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------------ | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1ConcurrentMark::scan_root_region` | `libjvm.dylib` |

##### `G1CMIsAliveClosure::do_object_b` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                                                 | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void WeakProcessor::Task::work<G1CMIsAliveClosure, DoNothingClosure>` | `libjvm.dylib` |

##### `g1_post_barrier_slow` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `putVal(int, Object, Object, boolean, boolean)` | `java.util.HashMap` |

##### `vtable stub` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location                                                  |
| -----: | ----: | ------------: | ------: | ------------------------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getHasNoInfer(ConeKotlinType)` | `org.jetbrains.kotlin.fir.types.CompilerConeAttributesKt` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                             | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | -------------- |
|  -29.4% |    -5 | 70.8% → 92.3% | 17 → 12 | `DebugInformationRecorder::describe_scope`         | `libjvm.dylib` |
|  -83.3% |    -5 |  25.0% → 7.7% |   6 → 1 | `DebugInformationRecorder::serialize_scope_values` | `libjvm.dylib` |
| removed |    -1 |   4.2% → 0.0% |   1 → 0 | `LIR_Assembler::record_non_safepoint_debug_info`   | `libjvm.dylib` |

##### `PhaseChaitin::Split` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -39.1% |    -9 | 100.0% | 23 → 14 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseLive::compute` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -70.0% |    -7 | 100.0% |  10 → 3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseChaitin::post_allocate_copy_removal` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseIdealLoop::split_if_with_blocks` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                               | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------ | -------------- |
| -62.5% |    -5 | 100.0% |   8 → 3 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `RegionNode::is_CFG` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                               | Location       |
| ------: | ----: | -----------: | ------: | ------------------------------------ | -------------- |
| removed |    -4 | 80.0% → 0.0% |   4 → 0 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `ProjNode::is_uncommon_trap_proj`    | `libjvm.dylib` |

##### `ciObjectFactory::get_metadata` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                             | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | -------------- |
|  -66.7% |    -4 | 50.0% → 28.6% |   6 → 2 | `ciBytecodeStream::get_method`                     | `libjvm.dylib` |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `ciEnv::get_klass_by_name_impl`                    | `libjvm.dylib` |
|  -33.3% |    -1 | 25.0% → 28.6% |   3 → 2 | `ciEnv::get_klass_by_index_impl`                   | `libjvm.dylib` |
|  -50.0% |    -1 | 16.7% → 14.3% |   2 → 1 | `ciMethod::ensure_method_data`                     | `libjvm.dylib` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `ciReceiverTypeData::translate_receiver_data_from` | `libjvm.dylib` |

##### `inflate_fast` (`libzip.dylib`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| -10.2% |    -5 | 100.0% | 49 → 44 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `libzip.dylib` |

##### `Compile::disconnect_useless_nodes` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                   | Location       |
| ------: | ----: | -------------: | ------: | ---------------------------------------- | -------------- |
| removed |    -2 |   40.0% → 0.0% |   2 → 0 | `PhaseCCP::transform`                    | `libjvm.dylib` |
|  -66.7% |    -2 | 60.0% → 100.0% |   3 → 1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `libjvm.dylib` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `G1ParScanThreadState::trim_queue_to_threshold` | `libjvm.dylib` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                       | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | -------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `G1ScanHRForRegionClosure::scan_memregion`   | `libjvm.dylib` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1ParScanThreadState::steal_and_trim_queue` | `libjvm.dylib` |

##### `IfTrueNode::Opcode` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                                      | Location       |
| ------: | ----: | -----------: | ------: | ------------------------------------------- | -------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `IdealLoopTree::counted_loop`               | `libjvm.dylib` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `PhaseGVN::transform_no_reclaim`            | `libjvm.dylib` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_loop_late_post_work` | `libjvm.dylib` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::split_if_with_blocks_post` | `libjvm.dylib` |

##### `IndexSetIterator::advance_and_next` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                            | Location       |
| ------: | ----: | -----------: | ------: | --------------------------------- | -------------- |
|     new |    +4 | 0.0% → 19.0% |   0 → 4 | `PhaseChaitin::Select`            | `libjvm.dylib` |
|  -80.0% |    -4 | 20.0% → 4.8% |   5 → 1 | `PhaseLive::add_liveout`          | `libjvm.dylib` |
| removed |    -3 | 12.0% → 0.0% |   3 → 0 | `PhaseChaitin::build_ifg_virtual` | `libjvm.dylib` |
| +100.0% |    +2 | 8.0% → 19.0% |   2 → 4 | `PhaseIFG::SquareUp`              | `libjvm.dylib` |
|  -50.0% |    -1 |  8.0% → 4.8% |   2 → 1 | `PhaseChaitin::Simplify`          | `libjvm.dylib` |

##### `InstanceKlass::find_method_index` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                  | Location       |
| ------: | ----: | ------------: | ------: | --------------------------------------- | -------------- |
|  -30.8% |    -4 | 81.3% → 75.0% |  13 → 9 | `InstanceKlass::uncached_lookup_method` | `libjvm.dylib` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `InstanceKlass::find_local_method`      | `libjvm.dylib` |
|  +50.0% |    +1 | 12.5% → 25.0% |   2 → 3 | `InstanceKlass::find_method`            | `libjvm.dylib` |

##### `LIRGenerator::state_for` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                           | Location       |
| ------: | ----: | -------------: | ------: | -------------------------------- | -------------- |
|  -75.0% |    -3 | 80.0% → 100.0% |   4 → 1 | `LIRGenerator::do_ProfileInvoke` | `libjvm.dylib` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `LIRGenerator::do_NewInstance`   | `libjvm.dylib` |

##### `LinearScan::compute_local_live_sets` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                       | Location       |
| -----: | ----: | -----: | ------: | ---------------------------- | -------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `PhaseIdealLoop::Dominators` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                               | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------ | -------------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `SymbolTable::do_lookup` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                     | Location       |
| -----: | ----: | ------------: | ------: | -------------------------- | -------------- |
| -10.0% |    -2 | 71.4% → 75.0% | 20 → 18 | `SymbolTable::lookup_only` | `libjvm.dylib` |
| -50.0% |    -2 |  14.3% → 8.3% |   4 → 2 | `SymbolTable::new_symbol`  | `libjvm.dylib` |

##### `UTF8::is_legal_utf8` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                         | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | -------------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |

##### `sys_icache_invalidate` (`libsystem_platform.dylib`)

|  Change | Delta |             % | Samples | Caller                                        | Location       |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | -------------- |
|  -80.0% |    -4 | 41.7% → 12.5% |   5 → 1 | `nmethod::nmethod`                            | `libjvm.dylib` |
|     new |    +2 |  0.0% → 25.0% |   0 → 2 | `nmethod::oops_do_process_weak`               | `libjvm.dylib` |
|  -50.0% |    -1 | 16.7% → 12.5% |   2 → 1 | `CodeBuffer::copy_code_to`                    | `libjvm.dylib` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `CodeCache::make_marked_nmethods_deoptimized` | `libjvm.dylib` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `CompiledIC::set_to_clean`                    | `libjvm.dylib` |

##### `GraphBuilder::append_with_bci` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                                      | Location       |
| ------: | ----: | -----------: | ------: | ------------------------------------------- | -------------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `GraphBuilder::invoke`                      | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `GraphBuilder::iterate_bytecodes_for_block` | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `GraphBuilder::try_inline`                  | `libjvm.dylib` |

##### `LinearScan::compute_oop_map` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                        | Location       |
| ------: | ----: | -----------: | ------: | ----------------------------- | -------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `LinearScan::compute_oop_map` | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `LinearScan::assign_reg_num`  | `libjvm.dylib` |

##### `MacroAssembler::pd_patch_instruction_size` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                    | Location       |
| ------: | ----: | ------------: | ------: | ------------------------- | -------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `AbstractAssembler::bind` | `libjvm.dylib` |

##### `MultiNode::is_CFG` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                 | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------------- | -------------- |
|  -50.0% |    -1 | 40.0% → 50.0% |   2 → 1 | `PhaseIdealLoop::build_and_optimize`   | `libjvm.dylib` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_loop_late`      | `libjvm.dylib` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::split_if_with_blocks` | `libjvm.dylib` |

##### `Node::set_req_X` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller               | Location       |
| ------: | ----: | ------------: | ------: | -------------------- | -------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `Node::replace_edge` | `libjvm.dylib` |

##### `OopMapValue::write_on` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                             | Location       |
| ------: | ----: | -----------: | ------: | ---------------------------------- | -------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `ImmutableOopMap::ImmutableOopMap` | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `OopMap::OopMap`                   | `libjvm.dylib` |

##### `PhaseAggressiveCoalesce::insert_copies` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_early` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                               | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------ | -------------- |
| -33.3% |    -3 | 100.0% |   9 → 6 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `iRegINoSpOper::type` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                    | Location       |
| ------: | ----: | -----------: | ------: | ------------------------- | -------------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `MachNode::ideal_reg`     | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `MachNode::rematerialize` | `libjvm.dylib` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseCFG::schedule_late` | `libjvm.dylib` |

##### `read` (`libsystem_kernel.dylib`)

| Change | Delta |      % | Samples | Caller      | Location        |
| -----: | ----: | -----: | ------: | ----------- | --------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `readBytes` | `libjava.dylib` |

##### `ClassFileParser::skip_over_field_signature` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                           | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------------ | -------------- |
|  -66.7% |    -2 | 60.0% → 33.3% |   3 → 1 | `ClassFileParser::verify_legal_method_signature` | `libjvm.dylib` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_fields`                  | `libjvm.dylib` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `ClassFileParser::parse_localvariable_table`     | `libjvm.dylib` |

##### `ClassVerifier::verify_method` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                        | Location       |
| -----: | ----: | -----: | ------: | ----------------------------- | -------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `ClassVerifier::verify_class` | `libjvm.dylib` |

##### `JNIHandleBlock::allocate_handle` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                    | Location       |
| ------: | ----: | ------------: | ------: | ------------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Unsafe_AllocateInstance` | `libjvm.dylib` |

##### `Mutex::unlock` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                                | Location       |
| ------: | ----: | -----------: | ------: | ------------------------------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SystemDictionary::check_constraints` | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ciMethod::ciMethod`                  | `libjvm.dylib` |

##### `PcDescContainer::find_pc_desc_internal` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------- | -------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `vframeStreamCommon::fill_from_frame` | `libjvm.dylib` |

##### `SymbolTable::lookup_shared` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                                         | Location       |
| ------: | ----: | -----------: | ------: | ---------------------------------------------- | -------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |
|  -50.0% |    -1 |        50.0% |   2 → 1 | `SymbolTable::lookup_only`                     | `libjvm.dylib` |

##### `_large_arrays_hashcode_boolean` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                 |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `hashCode(byte[])` | `java.lang.StringLatin1` |

##### `_platform_memset` (`libsystem_platform.dylib`)

|  Change | Delta |            % | Samples | Caller                             | Location       |
| ------: | ----: | -----------: | ------: | ---------------------------------- | -------------- |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `Compilation::build_hir`           | `libjvm.dylib` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `Compile::Code_Gen`                | `libjvm.dylib` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `ConstantPool::allocate`           | `libjvm.dylib` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `ConstantPoolCache::allocate`      | `libjvm.dylib` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `GraphBuilder::iterate_all_blocks` | `libjvm.dylib` |

##### `constantPoolHandle::~constantPoolHandle` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                                         | Location       |
| ------: | ----: | -----------: | ------: | ---------------------------------------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ciBytecodeStream::get_declared_method_holder` | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ciBytecodeStream::has_local_signature`        | `libjvm.dylib` |

##### `frame::sender_for_compiled_frame` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                               | Location       |
| ------: | ----: | -----------: | ------: | ------------------------------------ | -------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SharedRuntime::handle_wrong_method` | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `counter_overflow Runtime1 stub`     | `<unknown>`    |

##### `methodHandle::~methodHandle` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                         | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | -------------- |
| removed |    -2 |  66.7% → 0.0% |   2 → 0 | `CompileQueue::get`                            | `libjvm.dylib` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `LinkResolver::runtime_resolve_special_method` | `libjvm.dylib` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `SharedRuntime::resolve_sub_helper`            | `libjvm.dylib` |

##### `posix_madvise` (`libsystem_kernel.dylib`)

| Change | Delta |      % | Samples | Caller        | Location                 |
| -----: | ----: | -----: | ------: | ------------- | ------------------------ |
| -66.7% |    -2 | 100.0% |   3 → 1 | `free_medium` | `libsystem_malloc.dylib` |

##### `createSubstitutionForScope(List, ConeClassLikeType, FirSession)` (`org.jetbrains.kotlin.fir.resolve.SupertypeUtilsKt`)

|  Change | Delta |             % | Samples | Caller                                                                                                             | Location                                        |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `classScope(ConeClassLikeType, FirSession, ScopeSession, FirResolvePhase, ConeClassLikeLookupTag, FirClassSymbol)` | `org.jetbrains.kotlin.fir.resolve.ScopeUtilsKt` |

##### `<init>()` (`org.jetbrains.kotlin.fir.expressions.builder.FirFunctionCallBuilder`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                                                       | Location                                                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `transformIncrementDecrementExpression$buildAndResolveOperatorCall(FirExpressionsResolveTransformer, FirIncrementDecrementExpression, FirExpression, KtFakeSourceElementKind$DesugaredIncrementOrDecrement)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `<init>(CommonBackendContext, HeaderInfoBuilder)` (`org.jetbrains.kotlin.backend.common.lower.loops.handlers.ReversedHandler`)

|  Change | Delta |             % | Samples | Caller                                    | Location                                                           |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(CommonBackendContext, Function0)` | `org.jetbrains.kotlin.backend.common.lower.RangeHeaderInfoBuilder` |

##### `<init>(DefaultConstructorMarker)` (`org.jetbrains.kotlin.fir.declarations.FirVariable`)

|  Change | Delta |             % | Samples | Caller     | Location                                            |
| ------: | ----: | ------------: | ------: | ---------- | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>()` | `org.jetbrains.kotlin.fir.declarations.FirProperty` |

##### `<init>(FirFunction, EffectiveVisibility, FirSession, FirInlineDeclarationChecker$InlineFunctionBodyContext)` (`org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirInlineDeclarationChecker$InlineFunctionBodyContext`)

|  Change | Delta |             % | Samples | Caller                                                                                                            | Location                                                                               |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `createInlineFunctionBodyContext(FirFunction, FirSession, FirInlineDeclarationChecker$InlineFunctionBodyContext)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirInlineDeclarationCheckerKt` |

##### `<init>(FqNameUnsafe)` (`org.jetbrains.kotlin.name.FqName`)

|  Change | Delta |             % | Samples | Caller           | Location                                     |
| ------: | ----: | ------------: | ------: | ---------------- | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `topLevel(Name)` | `org.jetbrains.kotlin.name.FqName$Companion` |

##### `<init>(InsnSequence)` (`org.jetbrains.kotlin.codegen.InsnSequence$iterator$1`)

|  Change | Delta |             % | Samples | Caller              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `break_stack_range` | `<unknown>` |

##### `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirTypeRef, Name, List, FirValueParameterSymbol, FirExpression, FirBasedSymbol, boolean, boolean, boolean, FirValueParameterKind)` (`org.jetbrains.kotlin.fir.declarations.impl.FirValueParameterImpl`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                                                                | Location                                                           |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirTypeRef, Name, List, FirValueParameterSymbol, FirExpression, FirBasedSymbol, boolean, boolean, boolean, FirValueParameterKind, DefaultConstructorMarker)` | `org.jetbrains.kotlin.fir.declarations.impl.FirValueParameterImpl` |

##### `<init>(MethodNode)` (`org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackContext`)

|  Change | Delta |             % | Samples | Caller                          | Location                                                                       |
| ------: | ----: | ------------: | ------: | ------------------------------- | ------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `transform(String, MethodNode)` | `org.jetbrains.kotlin.codegen.optimization.fixStack.FixStackMethodTransformer` |

##### `<init>(String, MethodNode, Interpreter)` (`org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`)

|  Change | Delta |             % | Samples | Caller                                     | Location                                                                  |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `analyze(String, MethodNode, Interpreter)` | `org.jetbrains.kotlin.codegen.optimization.transformer.MethodTransformer` |

##### `<init>(String, String)` (`org.jetbrains.kotlin.metadata.jvm.deserialization.JvmMemberSignature$Field`)

|  Change | Delta |             % | Samples | Caller                                                                      | Location                                                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getJvmFieldSignature(ProtoBuf$Property, NameResolver, TypeTable, boolean)` | `org.jetbrains.kotlin.metadata.jvm.deserialization.JvmProtoBufUtil` |

##### `<init>(TypeParameterMappings, ReifiedTypeInliner$IntrinsicsSupport, TypeSystemCommonBackendContext, LanguageVersionSettings, boolean)` (`org.jetbrains.kotlin.codegen.inline.ReifiedTypeInliner`)

|  Change | Delta |             % | Samples | Caller                                                                                | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getOrCreateCallGenerator(IrFunctionAccessExpression, BlockInfo, JvmMethodSignature)` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen` |

##### `Implicit(int)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerGroup`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                 | Location                                                           |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `processCandidatesWithGivenImplicitReceiverAsValue(ImplicitReceiverValue, CallInfo, TowerGroup, Set, Set, Set, boolean, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask` |

##### `accept(ClassVisitor, int)` (`org.jetbrains.org.objectweb.asm.ClassReader`)

|  Change | Delta |             % | Samples | Caller                                                     | Location                                                |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- | ------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `visitMembers(KotlinJvmBinaryClass$MemberVisitor, byte[])` | `org.jetbrains.kotlin.load.kotlin.FileBasedKotlinClass` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.FirFunctionTypeParameter`)

|  Change | Delta |             % | Samples | Caller                               | Location                                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `acceptChildren(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.types.impl.FirFunctionTypeRefImpl` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.types.impl.FirUserTypeRefImpl`)

|  Change | Delta |             % | Samples | Caller                            | Location                                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------- | --------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `visitNestedElements(FirElement)` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `addValueParametersTo$default(FirMemberDeserializer, List, FirBasedSymbol, FirRegularClassBuilder, MessageLite, AnnotationDeserializer$CallableKind, ProtoBuf$Class, FirValueParameterKind, boolean, List, int, Object)` (`org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer`)

|  Change | Delta |             % | Samples | Caller                                                                                  | Location                                                         |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `loadFunction(ProtoBuf$Function, ProtoBuf$Class, FirClassSymbol, FirDeclarationOrigin)` | `org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer` |

##### `analyzeContextSensitiveResolutionAlternatives(List, ConstraintSystemCompleter$PostponedAtomAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                       | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `runCompletion(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `appendConeType$appendClassLikeType(StringBuilder, Function1, Set, ConeClassLikeType)` (`org.jetbrains.kotlin.fir.scopes.jvm.SignatureUtilsKt`)

|  Change | Delta |             % | Samples | Caller                                                          | Location                                               |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `appendConeType(StringBuilder, ConeKotlinType, Function1, Set)` | `org.jetbrains.kotlin.fir.scopes.jvm.SignatureUtilsKt` |

##### `buildDefaultFlow(CFGNode, Function2)` (`org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`)

|  Change | Delta |             % | Samples | Caller                                  | Location                                                   |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ---------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `mergeIncomingFlow(CFGNode, Function2)` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer` |

##### `<init>(int)` (`java.lang.AbstractStringBuilder`)

|  Change | Delta |             % | Samples | Caller     | Location                  |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `<init>()` | `java.lang.StringBuilder` |

##### `allocateInstance(Object)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |             % | Samples | Caller                             | Location                                     |
| ------: | ----: | ------------: | ------: | ---------------------------------- | -------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `newInvokeSpecial(Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `areEqual(Object, Object)` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |            % | Samples | Caller           | Location                                 |
| ------: | ----: | -----------: | ------: | ---------------- | ---------------------------------------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `equals(Object)` | `org.jetbrains.kotlin.name.FqName`       |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `equals(Object)` | `org.jetbrains.kotlin.name.FqNameUnsafe` |

##### `getApproximateCommonClassLoader(MethodType)` (`java.lang.invoke.MethodHandle`)

|  Change | Delta |             % | Samples | Caller                      | Location                        |
| ------: | ----: | ------------: | ------: | --------------------------- | ------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `isSafeToCache(MethodType)` | `java.lang.invoke.MethodHandle` |

##### `putVal(int, Object, Object, boolean, boolean)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller                | Location            |
| ------: | ----: | ------------: | ------: | --------------------- | ------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `put(Object, Object)` | `java.util.HashMap` |

##### `<init>()` (`kotlin.collections.AbstractMutableList`)

|  Change | Delta |             % | Samples | Caller     | Location                        |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>()` | `kotlin.collections.ArrayDeque` |

##### `<init>(PersistentOrderedMap)` (`kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMapEntriesIterator`)

|  Change | Delta |             % | Samples | Caller       | Location                                                                                         |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `iterator()` | `kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMapEntries` |

##### `<init>(int)` (`kotlin.collections.builders.ListBuilder`)

|  Change | Delta |             % | Samples | Caller                                       | Location                                  |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(int, int, DefaultConstructorMarker)` | `kotlin.collections.builders.ListBuilder` |

##### `<init>(int[], int)` (`java.math.BigInteger`)

|  Change | Delta |             % | Samples | Caller              | Location                      |
| ------: | ----: | ------------: | ------: | ------------------- | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `toBigInteger(int)` | `java.math.MutableBigInteger` |

##### `add(Object)` (`java.util.ArrayList`)

|  Change | Delta |             % | Samples | Caller                                          | Location                                          |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `mapNewInterval(int, int, int, SourcePosition)` | `org.jetbrains.kotlin.codegen.inline.FileMapping` |

##### `afterNodeRemoval(HashMap$Node)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller                                              | Location            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `removeNode(int, Object, Object, boolean, boolean)` | `java.util.HashMap` |

##### `checkForComodification()` (`java.util.ArrayList$Itr`)

|  Change | Delta |             % | Samples | Caller   | Location                  |
| ------: | ----: | ------------: | ------: | -------- | ------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `next()` | `java.util.ArrayList$Itr` |

##### `compareTo(Enum)` (`java.lang.Enum`)

|  Change | Delta |             % | Samples | Caller              | Location         |
| ------: | ----: | ------------: | ------: | ------------------- | ---------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `compareTo(Object)` | `java.lang.Enum` |

##### `emitStaticInvoke(MemberName, LambdaForm$Name)` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |             % | Samples | Caller        | Location                                    |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `addMethod()` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `generateConstructor()` (`java.lang.invoke.InnerClassLambdaMetafactory`)

|  Change | Delta |             % | Samples | Caller                 | Location                                       |
| ------: | ----: | ------------: | ------: | ---------------------- | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `generateInnerClass()` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `get()` (`java.lang.ThreadLocal`)

|  Change | Delta |             % | Samples | Caller            | Location                                                                      |
| ------: | ----: | ------------: | ------: | ----------------- | ----------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `checkCanceled()` | `org.jetbrains.kotlin.progress.ProgressIndicatorAndCompilationCanceledStatus` |

##### `getDefault(Locale$Category)` (`java.util.Locale`)

|  Change | Delta |             % | Samples | Caller           | Location                  |
| ------: | ----: | ------------: | ------: | ---------------- | ------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(String)` | `java.text.MessageFormat` |

##### `getNode(Object)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller        | Location                  |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get(Object)` | `java.util.LinkedHashMap` |

##### `getProxyConstructor(Class, ClassLoader, Class[])` (`java.lang.reflect.Proxy`)

|  Change | Delta |             % | Samples | Caller                                                      | Location                  |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `newProxyInstance(ClassLoader, Class[], InvocationHandler)` | `java.lang.reflect.Proxy` |

##### `getSerializedSize()` (`kotlin.reflect.jvm.internal.impl.metadata.ProtoBuf$Type`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                                      |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `computeMessageSizeNoTag(MessageLite)` | `kotlin.reflect.jvm.internal.impl.protobuf.CodedOutputStream` |

##### `G1CMTask::drain_global_stack` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                      | Location       |
| ------: | ----: | -----------: | ------: | --------------------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `G1CMBitMap::iterate`       | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `G1CMTask::do_marking_step` | `libjvm.dylib` |

##### `G1CardSet::add_to_howl` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                | Location       |
| -----: | ----: | -----: | ------: | --------------------- | -------------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `G1CardSet::add_card` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                                                                             | Location       |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------- | -------------- |
| removed |    -2 | 40.0% → 0.0% |   2 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `libjvm.dylib` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                         | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | -------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `void G1CMTask::process_grey_task_entry<true>` | `libjvm.dylib` |

##### `G1CardSet::add_card` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                                                                                 | Location       |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------ | -------------- |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `G1CardSet::add_card`                                                                                  | `libjvm.dylib` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `G1CardSet::add_to_howl`                                                                               | `libjvm.dylib` |
| +100.0% |    +1 | 33.3% → 100.0% |   1 → 2 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |

##### `G1CardSet::add_to_container` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                   | Location       |
| ------: | ----: | ------------: | ------: | ------------------------ | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CardSet::add_to_howl` | `libjvm.dylib` |

##### `G1CardSetHashTable::get_or_add` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                | Location       |
| -----: | ----: | -----: | ------: | --------------------- | -------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `G1CardSet::add_card` | `libjvm.dylib` |

##### `G1RegionsOnNodes::add` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                         | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1AllocRegion::new_alloc_region_and_allocate` | `libjvm.dylib` |

##### `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                     | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ScanHRForRegionClosure::scan_memregion` | `libjvm.dylib` |

##### `void G1CMTask::process_grey_task_entry<true>` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                | Location       |
| ------: | ----: | ------------: | ------: | --------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CMBitMap::iterate` | `libjvm.dylib` |

##### `void G1ScanCardClosure::do_oop_work<narrowOop>` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                                                                                           | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------- | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `void OopOopIterateBoundedDispatch<G1ScanCardClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` | `libjvm.dylib` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                            | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------------------- | -------------- |
| -16.7% |    -1 | 100.0% |   6 → 5 | `G1ParScanThreadState::do_copy_to_survivor_space` | `libjvm.dylib` |

##### `void OopOopIterateBoundedDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                                                         | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | -------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object` | `libjvm.dylib` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                        |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(int)` | `java.io.ByteArrayOutputStream` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                                                                                                                      | Location                                                |
| ------: | ----: | ------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|   +5.4% |   +43 | 60.8% → 61.3% | 795 → 838 | `JavaThread::thread_main_inner`                                                                                                               | `libjvm.dylib`                                          |
|   +5.0% |   +43 | 66.4% → 66.7% | 868 → 911 | `Thread::call_run`                                                                                                                            | `libjvm.dylib`                                          |
|   +4.9% |   +43 | 66.4% → 66.8% | 869 → 912 | `_pthread_start`                                                                                                                              | `libsystem_pthread.dylib`                               |
|   +5.0% |   +43 | 66.4% → 66.7% | 868 → 911 | `thread_native_entry`                                                                                                                         | `libjvm.dylib`                                          |
|   +4.9% |   +43 | 66.4% → 66.8% | 869 → 912 | `thread_start`                                                                                                                                | `libsystem_pthread.dylib`                               |
|   +5.0% |   +40 | 60.8% → 61.1% | 795 → 835 | `CompileBroker::compiler_thread_loop`                                                                                                         | `libjvm.dylib`                                          |
|   +3.6% |   +28 | 59.9% → 59.4% | 784 → 812 | `CompileBroker::invoke_compiler_on_method`                                                                                                    | `libjvm.dylib`                                          |
| +100.0% |   +20 |   1.5% → 2.9% |   20 → 40 | `tlv_get_addr`                                                                                                                                | `libdyld.dylib`                                         |
|   +8.0% |   +19 | 18.1% → 18.7% | 237 → 256 | `Compilation::compile_method`                                                                                                                 | `libjvm.dylib`                                          |
|   +7.6% |   +18 | 18.2% → 18.7% | 238 → 256 | `Compilation::Compilation`                                                                                                                    | `libjvm.dylib`                                          |
|   +8.5% |   +18 | 16.2% → 16.8% | 212 → 230 | `Compilation::compile_java_method`                                                                                                            | `libjvm.dylib`                                          |
|   +7.5% |   +18 | 18.3% → 18.8% | 239 → 257 | `Compiler::compile_method`                                                                                                                    | `libjvm.dylib`                                          |
|  +23.6% |   +17 |   5.5% → 6.5% |   72 → 89 | `Compilation::build_hir`                                                                                                                      | `libjvm.dylib`                                          |
|  +35.4% |   +17 |   3.7% → 4.8% |   48 → 65 | `Parse::Parse`                                                                                                                                | `libjvm.dylib`                                          |
|  +35.4% |   +17 |   3.7% → 4.8% |   48 → 65 | `ParseGenerator::generate`                                                                                                                    | `libjvm.dylib`                                          |
| +212.5% |   +17 |   0.6% → 1.8% |    8 → 25 | `PlatformMonitor::wait`                                                                                                                       | `libjvm.dylib`                                          |
| +283.3% |   +17 |   0.5% → 1.7% |    6 → 23 | `__psynch_cvwait`                                                                                                                             | `libsystem_kernel.dylib`                                |
|   +5.1% |   +17 | 25.7% → 25.8% | 336 → 353 | `execute(CommonCompilerArguments, Services, MessageCollector)`                                                                                | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|   +5.1% |   +17 | 25.7% → 25.8% | 336 → 353 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|   +5.1% |   +17 | 25.7% → 25.8% | 336 → 353 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)`                                           | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### Compiler

|  Change | Delta |             % |   Samples | Function                                   | Location       |
| ------: | ----: | ------------: | --------: | ------------------------------------------ | -------------- |
|   +5.0% |   +40 | 60.8% → 61.1% | 795 → 835 | `CompileBroker::compiler_thread_loop`      | `libjvm.dylib` |
|   +3.6% |   +28 | 59.9% → 59.4% | 784 → 812 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |
|   +8.0% |   +19 | 18.1% → 18.7% | 237 → 256 | `Compilation::compile_method`              | `libjvm.dylib` |
|   +7.6% |   +18 | 18.2% → 18.7% | 238 → 256 | `Compilation::Compilation`                 | `libjvm.dylib` |
|   +8.5% |   +18 | 16.2% → 16.8% | 212 → 230 | `Compilation::compile_java_method`         | `libjvm.dylib` |
|  +23.6% |   +17 |   5.5% → 6.5% |   72 → 89 | `Compilation::build_hir`                   | `libjvm.dylib` |
|  +18.9% |   +14 |   5.7% → 6.4% |   74 → 88 | `Compilation::emit_lir`                    | `libjvm.dylib` |
|  +87.5% |   +14 |   1.2% → 2.2% |   16 → 30 | `IntervalWalker::walk_to`                  | `libjvm.dylib` |
|  +25.0% |   +14 |   4.3% → 5.1% |   56 → 70 | `LinearScan::do_linear_scan`               | `libjvm.dylib` |
|  +86.7% |   +13 |   1.1% → 2.0% |   15 → 28 | `LinearScan::allocate_registers`           | `libjvm.dylib` |
|  +57.9% |   +11 |   1.5% → 2.2% |   19 → 30 | `Matcher::match_tree`                      | `libjvm.dylib` |
| +220.0% |   +11 |   0.4% → 1.2% |    5 → 16 | `ciBytecodeStream::get_field`              | `libjvm.dylib` |
|  +90.9% |   +10 |   0.8% → 1.5% |   11 → 21 | `CompileQueue::get`                        | `libjvm.dylib` |
|  +16.4% |   +10 |   4.7% → 5.2% |   61 → 71 | `GraphBuilder::GraphBuilder`               | `libjvm.dylib` |
|  +29.4% |   +10 |   2.6% → 3.2% |   34 → 44 | `Matcher::xform`                           | `libjvm.dylib` |
|  +38.5% |   +10 |   2.0% → 2.6% |   26 → 36 | `PhaseIdealLoop::build_loop_late`          | `libjvm.dylib` |
|  +75.0% |    +9 |   0.9% → 1.5% |   12 → 21 | `LinearScanWalker::activate_current`       | `libjvm.dylib` |
| +128.6% |    +9 |   0.5% → 1.2% |    7 → 16 | `Matcher::Label_Root`                      | `libjvm.dylib` |
|     new |    +9 |   0.0% → 0.7% |     0 → 9 | `PhaseIterGVN::add_users_to_worklist`      | `libjvm.dylib` |
|   +1.5% |    +8 | 41.1% → 40.0% | 538 → 546 | `C2Compiler::compile_method`               | `libjvm.dylib` |

##### Native

|  Change | Delta |             % |   Samples | Function                           | Location                  |
| ------: | ----: | ------------: | --------: | ---------------------------------- | ------------------------- |
|   +5.4% |   +43 | 60.8% → 61.3% | 795 → 838 | `JavaThread::thread_main_inner`    | `libjvm.dylib`            |
|   +5.0% |   +43 | 66.4% → 66.7% | 868 → 911 | `Thread::call_run`                 | `libjvm.dylib`            |
|   +4.9% |   +43 | 66.4% → 66.8% | 869 → 912 | `_pthread_start`                   | `libsystem_pthread.dylib` |
|   +5.0% |   +43 | 66.4% → 66.7% | 868 → 911 | `thread_native_entry`              | `libjvm.dylib`            |
|   +4.9% |   +43 | 66.4% → 66.8% | 869 → 912 | `thread_start`                     | `libsystem_pthread.dylib` |
| +100.0% |   +20 |   1.5% → 2.9% |   20 → 40 | `tlv_get_addr`                     | `libdyld.dylib`           |
|   +7.5% |   +18 | 18.3% → 18.8% | 239 → 257 | `Compiler::compile_method`         | `libjvm.dylib`            |
|  +35.4% |   +17 |   3.7% → 4.8% |   48 → 65 | `Parse::Parse`                     | `libjvm.dylib`            |
|  +35.4% |   +17 |   3.7% → 4.8% |   48 → 65 | `ParseGenerator::generate`         | `libjvm.dylib`            |
| +212.5% |   +17 |   0.6% → 1.8% |    8 → 25 | `PlatformMonitor::wait`            | `libjvm.dylib`            |
| +283.3% |   +17 |   0.5% → 1.7% |    6 → 23 | `__psynch_cvwait`                  | `libsystem_kernel.dylib`  |
| +214.3% |   +15 |   0.5% → 1.6% |    7 → 22 | `Monitor::wait`                    | `libjvm.dylib`            |
|  +32.6% |   +15 |   3.5% → 4.5% |   46 → 61 | `Parse::do_one_block`              | `libjvm.dylib`            |
|  +29.8% |   +14 |   3.6% → 4.5% |   47 → 61 | `Parse::do_all_blocks`             | `libjvm.dylib`            |
|  +33.3% |   +14 |   3.2% → 4.1% |   42 → 56 | `Parse::do_call`                   | `libjvm.dylib`            |
|  +16.4% |   +10 |   4.7% → 5.2% |   61 → 71 | `IR::IR`                           | `libjvm.dylib`            |
|  +16.4% |   +10 |   4.7% → 5.2% |   61 → 71 | `IRScope::IRScope`                 | `libjvm.dylib`            |
|  +33.3% |   +10 |   2.3% → 2.9% |   30 → 40 | `PredictedCallGenerator::generate` | `libjvm.dylib`            |
|  +75.0% |    +9 |   0.9% → 1.5% |   12 → 21 | `InterpreterRuntime::_new`         | `libjvm.dylib`            |
|  +56.3% |    +9 |   1.2% → 1.8% |   16 → 25 | `__psynch_mutexwait`               | `libsystem_kernel.dylib`  |

##### Ours

| Change | Delta |             % |   Samples | Function                                                                                                                                      | Location                                                    |
| -----: | ----: | ------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
|  +5.1% |   +17 | 25.7% → 25.8% | 336 → 353 | `execute(CommonCompilerArguments, Services, MessageCollector)`                                                                                | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
|  +5.1% |   +17 | 25.7% → 25.8% | 336 → 353 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
|  +5.1% |   +17 | 25.7% → 25.8% | 336 → 353 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)`                                           | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
|  +5.1% |   +17 | 25.5% → 25.6% | 333 → 350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |
|  +5.1% |   +17 | 25.5% → 25.6% | 333 → 350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`     |
|  +5.1% |   +17 | 25.5% → 25.6% | 333 → 350 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)`                                                                          | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`        |
|  +5.1% |   +17 | 25.5% → 25.6% | 333 → 350 | `phaseBody(LoggingContext, Object)`                                                                                                           | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`           |
|  +5.1% |   +17 | 25.5% → 25.6% | 333 → 350 | `phaseBody(PipelineContext, PipelineArtifact)`                                                                                                | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`           |
|  +4.7% |   +16 | 25.8% → 25.9% | 338 → 354 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)`                                                                        | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
|  +4.7% |   +16 | 25.8% → 25.9% | 338 → 354 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)`                                                                         | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
|  +4.7% |   +16 | 25.8% → 25.9% | 338 → 354 | `execImpl(MessageCollector, Services, CommonCompilerArguments)`                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
|  +4.8% |   +16 | 25.6% → 25.7% | 335 → 351 | `runPhasedPipeline(ArgumentsPipelineArtifact)`                                                                                                | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
|  +4.0% |   +14 | 26.5% → 26.4% | 347 → 361 | `exec(MessageCollector, Services, CommonCompilerArguments)`                                                                                   | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
|  +3.9% |   +14 | 27.1% → 27.0% | 355 → 369 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
|  +3.9% |   +14 | 27.1% → 27.0% | 355 → 369 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`      |
|  +3.7% |   +13 | 27.1% → 26.9% | 354 → 367 | `doMain(CLICompiler, String[])`                                                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
|  +3.7% |   +13 | 27.1% → 26.9% | 354 → 367 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)`                                            | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
|  +3.7% |   +13 | 27.0% → 26.8% | 353 → 366 | `doMainNoExit(CLICompiler, String[], MessageRenderer)`                                                                                        | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
|  +3.7% |   +13 | 27.0% → 26.8% | 353 → 366 | `exec(PrintStream, MessageRenderer, String[])`                                                                                                | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
|  +3.7% |   +13 | 27.0% → 26.8% | 353 → 366 | `exec(PrintStream, Services, MessageRenderer, String[])`                                                                                      | `org.jetbrains.kotlin.cli.common.CLICompiler`               |

##### Standard library

|  Change | Delta |             % |   Samples | Function                                         | Location                                             |
| ------: | ----: | ------------: | --------: | ------------------------------------------------ | ---------------------------------------------------- |
|   +3.9% |   +14 | 27.1% → 27.0% | 355 → 369 | `invoke(Object, Object, Object)`                 | `java.lang.invoke.LambdaForm$MH.0x0000008001009800`  |
|   +3.9% |   +14 | 27.1% → 27.0% | 355 → 369 | `invoke(Object, Object[])`                       | `java.lang.reflect.Method`                           |
|   +3.9% |   +14 | 27.1% → 27.0% | 355 → 369 | `invoke(Object, Object[])`                       | `jdk.internal.reflect.DirectMethodHandleAccessor`    |
|   +3.9% |   +14 | 27.1% → 27.0% | 355 → 369 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder`                   |
|   +3.9% |   +14 | 27.1% → 27.0% | 355 → 369 | `invokeImpl(Object, Object[])`                   | `jdk.internal.reflect.DirectMethodHandleAccessor`    |
|   +3.9% |   +14 | 27.1% → 27.0% | 355 → 369 | `invokeStatic(Object, Object)`                   | `java.lang.invoke.LambdaForm$DMH.0x0000008001008400` |
|  +63.6% |    +7 |   0.8% → 1.3% |   11 → 18 | `getValue()`                                     | `kotlin.SynchronizedLazyImpl`                        |
| +250.0% |    +5 |   0.2% → 0.5% |     2 → 7 | `compileToBytecode()`                            | `java.lang.invoke.LambdaForm`                        |
| +250.0% |    +5 |   0.2% → 0.5% |     2 → 7 | `generateCustomizedCode(LambdaForm, MethodType)` | `java.lang.invoke.InvokerBytecodeGenerator`          |
|     new |    +3 |   0.0% → 0.2% |     0 → 3 | `calcNext()`                                     | `kotlin.sequences.FilteringSequence$iterator$1`      |
|     new |    +3 |   0.0% → 0.2% |     0 → 3 | `clinit(ClassWriter, String, List)`              | `java.lang.invoke.InvokerBytecodeGenerator`          |
| +300.0% |    +3 |   0.1% → 0.3% |     1 → 4 | `generateCustomizedCodeBytes()`                  | `java.lang.invoke.InvokerBytecodeGenerator`          |
|     new |    +3 |   0.0% → 0.2% |     0 → 3 | `getPackageName()`                               | `java.lang.Class`                                    |
|     new |    +3 |   0.0% → 0.2% |     0 → 3 | `hasNext()`                                      | `kotlin.sequences.FilteringSequence$iterator$1`      |
| +150.0% |    +3 |   0.2% → 0.4% |     2 → 5 | `makePreparedLambdaForm(MethodType, int)`        | `java.lang.invoke.DirectMethodHandle`                |
|     new |    +3 |   0.0% → 0.2% |     0 → 3 | `postDefineClass(Class, ProtectionDomain)`       | `java.lang.ClassLoader`                              |
| +150.0% |    +3 |   0.2% → 0.4% |     2 → 5 | `preparedLambdaForm(MemberName, boolean)`        | `java.lang.invoke.DirectMethodHandle`                |
| +150.0% |    +3 |   0.2% → 0.4% |     2 → 5 | `preparedLambdaForm(MethodType, int)`            | `java.lang.invoke.DirectMethodHandle`                |
| +150.0% |    +3 |   0.2% → 0.4% |     2 → 5 | `putVal(int, Object, Object, boolean, boolean)`  | `java.util.HashMap`                                  |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `addLast(Object)`                                | `kotlin.collections.ArrayDeque`                      |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                | Location       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------- | -------------- |
| +116.7% |    +7 | 0.5% → 1.0% |  6 → 13 | `G1ParEvacuateFollowersClosure::do_void`                                                                | `libjvm.dylib` |
| +100.0% |    +6 | 0.5% → 0.9% |  6 → 12 | `G1EvacuateRegionsTask::evacuate_live_objects`                                                          | `libjvm.dylib` |
| +120.0% |    +6 | 0.4% → 0.8% |  5 → 11 | `G1ParScanThreadState::steal_and_trim_queue`                                                            | `libjvm.dylib` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `G1CodeBlobClosure::do_code_blob`                                                                       | `libjvm.dylib` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `G1CodeRootSet::nmethods_do`                                                                            | `libjvm.dylib` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `G1CollectedHeap::par_iterate_regions_array`                                                            | `libjvm.dylib` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `G1RemSet::scan_collection_set_code_roots`                                                              | `libjvm.dylib` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `G1ScanAndCountCodeBlobClosure::do_code_blob`                                                           | `libjvm.dylib` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `G1ScanCodeRootsClosure::do_heap_region`                                                                | `libjvm.dylib` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `G1CodeRootSet::add`                                                                                    | `libjvm.dylib` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `G1CollectedHeap::register_nmethod`                                                                     | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1CMRootRegionScanTask::work`                                                                          | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1CollectedHeap::do_collection_pause_at_safepoint_helper`                                              | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1ConcurrentMark::scan_root_region`                                                                    | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1ParEvacuateFollowersClosure::offer_termination`                                                      | `libjvm.dylib` |
|  +11.1% |    +2 | 1.4% → 1.5% | 18 → 20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                       | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1YoungCollector::collect`                                                                             | `libjvm.dylib` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CMIsAliveClosure::do_object_b`                                                                       | `libjvm.dylib` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSet::transfer_cards_in_howl`                                                                     | `libjvm.dylib` |

##### JIT

|  Change | Delta |           % | Samples | Function                | Location    |
| ------: | ----: | ----------: | ------: | ----------------------- | ----------- |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `I2C/C2I adapters(0xb)` | `<unknown>` |
| +150.0% |    +3 | 0.2% → 0.4% |   2 → 5 | `I2C/C2I adapters`      | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `vtable stub`           | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   Samples | Function                                                                                                                                                 | Location                                                                                 |
| -----: | ----: | ------------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| -16.0% |   -27 | 12.9% → 10.4% | 169 → 142 | `PhaseChaitin::Register_Allocate`                                                                                                                        | `libjvm.dylib`                                                                           |
| -22.6% |   -14 |   4.7% → 3.5% |   62 → 48 | `PhaseIterGVN::optimize`                                                                                                                                 | `libjvm.dylib`                                                                           |
| -20.6% |   -13 |   4.8% → 3.7% |   63 → 50 | `Compilation::emit_code_body`                                                                                                                            | `libjvm.dylib`                                                                           |
| -22.0% |   -13 |   4.5% → 3.4% |   59 → 46 | `PhaseIterGVN::transform_old`                                                                                                                            | `libjvm.dylib`                                                                           |
|  -3.9% |   -11 | 21.5% → 19.8% | 281 → 270 | `Compile::Code_Gen`                                                                                                                                      | `libjvm.dylib`                                                                           |
| -45.8% |   -11 |   1.8% → 1.0% |   24 → 13 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`                                                                           |
| -55.0% |   -11 |   1.5% → 0.7% |    20 → 9 | `G1EvacuateRegionsTask::scan_roots`                                                                                                                      | `libjvm.dylib`                                                                           |
| -34.4% |   -11 |   2.4% → 1.5% |   32 → 21 | `PhaseChaitin::Split`                                                                                                                                    | `libjvm.dylib`                                                                           |
| -66.7% |   -10 |   1.1% → 0.4% |    15 → 5 | `CounterOverflowStub::emit_code`                                                                                                                         | `libjvm.dylib`                                                                           |
| -35.7% |   -10 |   2.1% → 1.3% |   28 → 18 | `consumeCandidate$default(TowerLevelProcessor, FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean, int, Object)`                   | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`                       |
| -35.7% |   -10 |   2.1% → 1.3% |   28 → 18 | `consumeCandidate(FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean)`                                                             | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`                       |
| -35.7% |   -10 |   2.1% → 1.3% |   28 → 18 | `consumeCandidate(TowerGroup, Candidate, ResolutionContext)`                                                                                             | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector`                    |
| -34.5% |   -10 |   2.2% → 1.4% |   29 → 19 | `processCandidate$default(ResolutionStageRunner, Candidate, ResolutionContext, boolean, boolean, int, Object)`                                           | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner`                    |
| -34.5% |   -10 |   2.2% → 1.4% |   29 → 19 | `processCandidate(Candidate, ResolutionContext, boolean, boolean)`                                                                                       | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner`                    |
| -39.1% |    -9 |   1.8% → 1.0% |   23 → 14 | `CodeEmitInfo::record_debug_info`                                                                                                                        | `libjvm.dylib`                                                                           |
| -64.3% |    -9 |   1.1% → 0.4% |    14 → 5 | `IfNode::Ideal`                                                                                                                                          | `libjvm.dylib`                                                                           |
| -69.2% |    -9 |   1.0% → 0.3% |    13 → 4 | `IfNode::Ideal_common`                                                                                                                                   | `libjvm.dylib`                                                                           |
| -32.1% |    -9 |   2.1% → 1.4% |   28 → 19 | `invokeSuspend(Object)`                                                                                                                                  | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1` |
| -61.5% |    -8 |   1.0% → 0.4% |    13 → 5 | `G1CMBitMap::iterate`                                                                                                                                    | `libjvm.dylib`                                                                           |
| -50.0% |    -8 |   1.2% → 0.6% |    16 → 8 | `G1RemSet::scan_heap_roots`                                                                                                                              | `libjvm.dylib`                                                                           |

##### Compiler

|  Change | Delta |             % |   Samples | Function                                   | Location       |
| ------: | ----: | ------------: | --------: | ------------------------------------------ | -------------- |
|  -16.0% |   -27 | 12.9% → 10.4% | 169 → 142 | `PhaseChaitin::Register_Allocate`          | `libjvm.dylib` |
|  -22.6% |   -14 |   4.7% → 3.5% |   62 → 48 | `PhaseIterGVN::optimize`                   | `libjvm.dylib` |
|  -20.6% |   -13 |   4.8% → 3.7% |   63 → 50 | `Compilation::emit_code_body`              | `libjvm.dylib` |
|  -22.0% |   -13 |   4.5% → 3.4% |   59 → 46 | `PhaseIterGVN::transform_old`              | `libjvm.dylib` |
|   -3.9% |   -11 | 21.5% → 19.8% | 281 → 270 | `Compile::Code_Gen`                        | `libjvm.dylib` |
|  -34.4% |   -11 |   2.4% → 1.5% |   32 → 21 | `PhaseChaitin::Split`                      | `libjvm.dylib` |
|  -64.3% |    -9 |   1.1% → 0.4% |    14 → 5 | `IfNode::Ideal`                            | `libjvm.dylib` |
|  -69.2% |    -9 |   1.0% → 0.3% |    13 → 4 | `IfNode::Ideal_common`                     | `libjvm.dylib` |
|  -17.1% |    -7 |   3.1% → 2.5% |   41 → 34 | `LIR_Assembler::emit_code`                 | `libjvm.dylib` |
|  -17.9% |    -7 |   3.0% → 2.3% |   39 → 32 | `LIR_Assembler::emit_lir_list`             | `libjvm.dylib` |
|  -27.3% |    -6 |   1.7% → 1.2% |   22 → 16 | `Compilation::emit_code_epilog`            | `libjvm.dylib` |
|  -85.7% |    -6 |   0.5% → 0.1% |     7 → 1 | `Compile::disconnect_useless_nodes`        | `libjvm.dylib` |
|  -28.6% |    -6 |   1.6% → 1.1% |   21 → 15 | `LIR_Assembler::emit_slow_case_stubs`      | `libjvm.dylib` |
|  -28.6% |    -6 |   1.6% → 1.1% |   21 → 15 | `PhaseChaitin::post_allocate_copy_removal` | `libjvm.dylib` |
|  -30.0% |    -6 |   1.5% → 1.0% |   20 → 14 | `PhaseLive::compute`                       | `libjvm.dylib` |
|  -50.0% |    -6 |   0.9% → 0.4% |    12 → 6 | `PhaseOutput::fill_buffer`                 | `libjvm.dylib` |
|  -20.0% |    -5 |   1.9% → 1.5% |   25 → 20 | `LIR_Assembler::add_call_info`             | `libjvm.dylib` |
|  -71.4% |    -5 |   0.5% → 0.1% |     7 → 2 | `LinearScan::compute_local_live_sets`      | `libjvm.dylib` |
|  -83.3% |    -5 |   0.5% → 0.1% |     6 → 1 | `MachNode::rematerialize`                  | `libjvm.dylib` |
| removed |    -5 |   0.4% → 0.0% |     5 → 0 | `NodeHash::hash_delete`                    | `libjvm.dylib` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                                                                                        | Location        |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
|  -45.8% |   -11 | 1.8% → 1.0% | 24 → 13 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>`        | `libjvm.dylib`  |
|  -66.7% |   -10 | 1.1% → 0.4% |  15 → 5 | `CounterOverflowStub::emit_code`                                                                                                                                | `libjvm.dylib`  |
|  -39.1% |    -9 | 1.8% → 1.0% | 23 → 14 | `CodeEmitInfo::record_debug_info`                                                                                                                               | `libjvm.dylib`  |
|  -50.0% |    -8 | 1.2% → 0.6% |  16 → 8 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `libjvm.dylib`  |
|  -33.3% |    -7 | 1.6% → 1.0% | 21 → 14 | `IRScopeDebugInfo::record_debug_info`                                                                                                                           | `libjvm.dylib`  |
|  -10.4% |    -7 | 5.1% → 4.4% | 67 → 60 | `JVM_DefineClassWithSource`                                                                                                                                     | `libjvm.dylib`  |
|  -10.4% |    -7 | 5.1% → 4.4% | 67 → 60 | `SystemDictionary::resolve_class_from_stream`                                                                                                                   | `libjvm.dylib`  |
|  -10.4% |    -7 | 5.1% → 4.4% | 67 → 60 | `jvm_define_class_common`                                                                                                                                       | `libjvm.dylib`  |
|   -8.1% |    -5 | 4.7% → 4.2% | 62 → 57 | `ClassFileParser::ClassFileParser`                                                                                                                              | `libjvm.dylib`  |
|  -10.6% |    -5 | 3.6% → 3.1% | 47 → 42 | `ClassFileParser::parse_constant_pool`                                                                                                                          | `libjvm.dylib`  |
|   -8.5% |    -5 | 4.5% → 4.0% | 59 → 54 | `ClassFileParser::parse_stream`                                                                                                                                 | `libjvm.dylib`  |
|   -7.7% |    -5 | 5.0% → 4.4% | 65 → 60 | `KlassFactory::create_from_stream`                                                                                                                              | `libjvm.dylib`  |
|  -10.2% |    -5 | 3.7% → 3.2% | 49 → 44 | `inflate_fast`                                                                                                                                                  | `libzip.dylib`  |
|  -83.3% |    -5 | 0.5% → 0.1% |   6 → 1 | `readBytes`                                                                                                                                                     | `libjava.dylib` |
|  -25.0% |    -4 | 1.2% → 0.9% | 16 → 12 | `InstanceKlass::find_method_index`                                                                                                                              | `libjvm.dylib`  |
|  -30.8% |    -4 | 1.0% → 0.7% |  13 → 9 | `InstanceKlass::uncached_lookup_method`                                                                                                                         | `libjvm.dylib`  |
|   -6.1% |    -4 | 5.0% → 4.5% | 66 → 62 | `Java_java_lang_ClassLoader_defineClass1`                                                                                                                       | `libjava.dylib` |
|  -14.3% |    -4 | 2.1% → 1.8% | 28 → 24 | `SymbolTable::do_lookup`                                                                                                                                        | `libjvm.dylib`  |
|  -66.7% |    -4 | 0.5% → 0.1% |   6 → 2 | `UTF8::is_legal_utf8`                                                                                                                                           | `libjvm.dylib`  |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `nmethod::unlink`                                                                                                                                               | `libjvm.dylib`  |

##### Ours

| Change | Delta |           % | Samples | Function                                                                                                                                                            | Location                                                                                                 |
| -----: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| -35.7% |   -10 | 2.1% → 1.3% | 28 → 18 | `consumeCandidate$default(TowerLevelProcessor, FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean, int, Object)`                              | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`                                       |
| -35.7% |   -10 | 2.1% → 1.3% | 28 → 18 | `consumeCandidate(FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean)`                                                                        | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`                                       |
| -35.7% |   -10 | 2.1% → 1.3% | 28 → 18 | `consumeCandidate(TowerGroup, Candidate, ResolutionContext)`                                                                                                        | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector`                                    |
| -34.5% |   -10 | 2.2% → 1.4% | 29 → 19 | `processCandidate$default(ResolutionStageRunner, Candidate, ResolutionContext, boolean, boolean, int, Object)`                                                      | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner`                                    |
| -34.5% |   -10 | 2.2% → 1.4% | 29 → 19 | `processCandidate(Candidate, ResolutionContext, boolean, boolean)`                                                                                                  | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner`                                    |
| -32.1% |    -9 | 2.1% → 1.4% | 28 → 19 | `invokeSuspend(Object)`                                                                                                                                             | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`                 |
| -38.1% |    -8 | 1.6% → 1.0% | 21 → 13 | `consumeCallableCandidate(FirCallableSymbol, CallInfo, TowerLevelProcessor)`                                                                                        | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`                                      |
| -38.1% |    -8 | 1.6% → 1.0% | 21 → 13 | `invoke(Object)`                                                                                                                                                    | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel$$Lambda`                              |
| -57.1% |    -8 | 1.1% → 0.4% |  14 → 6 | `resolveQualifiedAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)`                                              | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`            |
| -57.1% |    -8 | 1.1% → 0.4% |  14 → 6 | `resolveVariableAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)`                                               | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                                 |
| -63.6% |    -7 | 0.8% → 0.3% |  11 → 4 | `invoke()`                                                                                                                                                          | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x000000800168ed90`                      |
| -38.9% |    -7 | 1.4% → 0.8% | 18 → 11 | `invoke(Object, Object)`                                                                                                                                            | `org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel$$Lambda`             |
| -63.6% |    -7 | 0.8% → 0.3% |  11 → 4 | `resolveVariableAccessAndSelectCandidateImpl$lambda$0(FirCallResolver, FirQualifiedAccessExpression, FirSimpleNamedReference, boolean, FirElement, ResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                                 |
| -63.6% |    -7 | 0.8% → 0.3% |  11 → 4 | `resolveVariableAccessAndSelectCandidateImpl$lambda$1(Lazy)`                                                                                                        | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                                 |
| -53.8% |    -7 | 1.0% → 0.4% |  13 → 6 | `resolveVariableAccessAndSelectCandidateImpl(FirQualifiedAccessExpression, boolean, ResolutionMode, boolean, FirElement, Function1)`                                | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                                 |
| -41.2% |    -7 | 1.3% → 0.7% | 17 → 10 | `transformPropertyAccessExpression(FirPropertyAccessExpression, Object)`                                                                                            | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher` |
| -41.2% |    -7 | 1.3% → 0.7% | 17 → 10 | `transformPropertyAccessExpression(FirPropertyAccessExpression, ResolutionMode)`                                                                                    | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher` |
| -12.8% |    -6 | 3.6% → 3.0% | 47 → 41 | `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)`                                                | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`                                   |
| -33.3% |    -6 | 1.4% → 0.9% | 18 → 12 | `processFunctionsByName$lambda$0(FirLookupTrackerComponent, CallInfo, Ref$BooleanRef, ScopeBasedTowerLevel, TowerLevelProcessor, FirCallableSymbol)`                | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`                                      |
| -12.8% |    -6 | 3.6% → 3.0% | 47 → 41 | `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)`                                                                                | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`                                   |

##### Standard library

|  Change | Delta |           % | Samples | Function                                                                        | Location                                              |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------- | ----------------------------------------------------- |
| removed |    -6 | 0.5% → 0.0% |   6 → 0 | `fill()`                                                                        | `java.io.BufferedInputStream`                         |
|  -40.0% |    -6 | 1.1% → 0.7% |  15 → 9 | `getValue()`                                                                    | `kotlin.UnsafeLazyImpl`                               |
| removed |    -6 | 0.5% → 0.0% |   6 → 0 | `read(byte[], int, int)`                                                        | `java.io.FileInputStream`                             |
| removed |    -6 | 0.5% → 0.0% |   6 → 0 | `readBytes(byte[], int, int)`                                                   | `java.io.FileInputStream`                             |
|  -11.1% |    -6 | 4.1% → 3.5% | 54 → 48 | `resumeWith(Object)`                                                            | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `fill()`                                                                        | `java.util.zip.InflaterInputStream`                   |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `read(byte[], int, int)`                                                        | `java.io.BufferedInputStream`                         |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `read(byte[], int, int)`                                                        | `java.io.FilterInputStream`                           |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `read(byte[], int, int)`                                                        | `java.io.PushbackInputStream`                         |
|   -6.1% |    -4 | 5.0% → 4.5% | 66 → 62 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader`                               |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `doPrivileged(PrivilegedAction)`                                                | `java.security.AccessController`                      |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `implRead(byte[], int, int)`                                                    | `java.io.BufferedInputStream`                         |
|  -30.8% |    -4 | 1.0% → 0.7% |  13 → 9 | `invoke(Class, MethodHandle, String, Object, Object, Class)`                    | `java.lang.invoke.BootstrapMethodInvoker`             |
|  -30.8% |    -4 | 1.0% → 0.7% |  13 → 9 | `linkCallSite(Object, Object, Object, Object, Object, Object[])`                | `java.lang.invoke.MethodHandleNatives`                |
|  -30.8% |    -4 | 1.0% → 0.7% |  13 → 9 | `linkCallSiteImpl(Class, MethodHandle, String, MethodType, Object, Object[])`   | `java.lang.invoke.MethodHandleNatives`                |
|  -30.8% |    -4 | 1.0% → 0.7% |  13 → 9 | `makeSite(MethodHandle, String, MethodType, Object, Class)`                     | `java.lang.invoke.CallSite`                           |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `read1(byte[], int, int)`                                                       | `java.io.BufferedInputStream`                         |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `spinInnerClass()`                                                              | `java.lang.invoke.InnerClassLambdaMetafactory`        |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `add(Object)`                                                                   | `java.util.HashSet`                                   |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `allocateInstance(Object)`                                                      | `java.lang.invoke.DirectMethodHandle`                 |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                           | Location       |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------- | -------------- |
|  -55.0% |   -11 | 1.5% → 0.7% |  20 → 9 | `G1EvacuateRegionsTask::scan_roots`                                                | `libjvm.dylib` |
|  -61.5% |    -8 | 1.0% → 0.4% |  13 → 5 | `G1CMBitMap::iterate`                                                              | `libjvm.dylib` |
|  -50.0% |    -8 | 1.2% → 0.6% |  16 → 8 | `G1RemSet::scan_heap_roots`                                                        | `libjvm.dylib` |
|  -50.0% |    -8 | 1.2% → 0.6% |  16 → 8 | `G1ScanHRForRegionClosure::do_heap_region`                                         | `libjvm.dylib` |
|  -50.0% |    -8 | 1.2% → 0.6% |  16 → 8 | `G1ScanHRForRegionClosure::scan_heap_roots`                                        | `libjvm.dylib` |
|  -46.7% |    -7 | 1.1% → 0.6% |  15 → 8 | `G1ScanHRForRegionClosure::scan_memregion`                                         | `libjvm.dylib` |
|  -42.9% |    -6 | 1.1% → 0.6% |  14 → 8 | `G1CMConcurrentMarkingTask::work`                                                  | `libjvm.dylib` |
|  -42.9% |    -6 | 1.1% → 0.6% |  14 → 8 | `G1CMTask::do_marking_step`                                                        | `libjvm.dylib` |
|  -50.0% |    -6 | 0.9% → 0.4% |  12 → 6 | `G1CardSet::add_card`                                                              | `libjvm.dylib` |
|  -22.7% |    -5 | 1.7% → 1.2% | 22 → 17 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`           | `libjvm.dylib` |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `G1CardSet::add_to_howl`                                                           | `libjvm.dylib` |
|  -36.4% |    -4 | 0.8% → 0.5% |  11 → 7 | `G1ParScanThreadState::do_copy_to_survivor_space`                                  | `libjvm.dylib` |
|  -18.2% |    -4 | 1.7% → 1.3% | 22 → 18 | `G1ParScanThreadState::trim_queue_to_threshold`                                    | `libjvm.dylib` |
|  -36.4% |    -4 | 0.8% → 0.5% |  11 → 7 | `void G1CMTask::process_grey_task_entry<true>`                                     | `libjvm.dylib` |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `G1RootProcessor::evacuate_roots`                                                  | `libjvm.dylib` |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `G1RootProcessor::process_java_roots`                                              | `libjvm.dylib` |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `G1CMTask::drain_global_stack`                                                     | `libjvm.dylib` |
|  -33.3% |    -2 | 0.5% → 0.3% |   6 → 4 | `G1CMTask::drain_local_queue`                                                      | `libjvm.dylib` |
|   -9.1% |    -2 | 1.7% → 1.5% | 22 → 20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `libjvm.dylib` |
|   -9.1% |    -2 | 1.7% → 1.5% | 22 → 20 | `G1RebuildRSAndScrubTask::work`                                                    | `libjvm.dylib` |

##### JIT

|  Change | Delta |           % | Samples | Function      | Location    |
| ------: | ----: | ----------: | ------: | ------------- | ----------- |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `zero_blocks` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller             | Location       |
| -----: | ----: | -----: | --------: | ------------------ | -------------- |
|  +5.4% |   +43 | 100.0% | 795 → 838 | `Thread::call_run` | `libjvm.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller                | Location       |
| -----: | ----: | -----: | --------: | --------------------- | -------------- |
|  +5.0% |   +43 | 100.0% | 868 → 911 | `thread_native_entry` | `libjvm.dylib` |

##### `_pthread_start` (`libsystem_pthread.dylib`)

| Change | Delta |      % |   Samples | Caller         | Location                  |
| -----: | ----: | -----: | --------: | -------------- | ------------------------- |
|  +4.9% |   +43 | 100.0% | 869 → 912 | `thread_start` | `libsystem_pthread.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller           | Location                  |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------- |
|  +5.0% |   +43 | 100.0% | 868 → 911 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller                          | Location       |
| -----: | ----: | -----: | --------: | ------------------------------- | -------------- |
|  +5.0% |   +40 | 100.0% | 795 → 835 | `JavaThread::thread_main_inner` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller                                | Location       |
| -----: | ----: | -----: | --------: | ------------------------------------- | -------------- |
|  +3.6% |   +28 | 100.0% | 784 → 812 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `tlv_get_addr` (`libdyld.dylib`)

|  Change | Delta |           % | Samples | Caller                                         | Location       |
| ------: | ----: | ----------: | ------: | ---------------------------------------------- | -------------- |
|     new |    +3 | 0.0% → 7.5% |   0 → 3 | `LinearScan::build_intervals`                  | `libjvm.dylib` |
|     new |    +2 | 0.0% → 5.0% |   0 → 2 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |
|     new |    +2 | 0.0% → 5.0% |   0 → 2 | `GraphBuilder::invoke`                         | `libjvm.dylib` |
| removed |    -1 | 5.0% → 0.0% |   1 → 0 | `BlockBegin::BlockBegin`                       | `libjvm.dylib` |
|     new |    +1 | 0.0% → 2.5% |   0 → 1 | `BlockListBuilder::BlockListBuilder`           | `libjvm.dylib` |

##### `Compilation::compile_method` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller                     | Location       |
| -----: | ----: | -----: | --------: | -------------------------- | -------------- |
|  +8.0% |   +19 | 100.0% | 237 → 256 | `Compilation::Compilation` | `libjvm.dylib` |

##### `Compilation::Compilation` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller                     | Location       |
| -----: | ----: | -----: | --------: | -------------------------- | -------------- |
|  +7.6% |   +18 | 100.0% | 238 → 256 | `Compiler::compile_method` | `libjvm.dylib` |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller                        | Location       |
| -----: | ----: | -----: | --------: | ----------------------------- | -------------- |
|  +8.5% |   +18 | 100.0% | 212 → 230 | `Compilation::compile_method` | `libjvm.dylib` |

##### `Compiler::compile_method` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller                                     | Location       |
| -----: | ----: | -----: | --------: | ------------------------------------------ | -------------- |
|  +7.5% |   +18 | 100.0% | 239 → 257 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `Compilation::build_hir` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                             | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------- | -------------- |
| +23.6% |   +17 | 100.0% | 72 → 89 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `Parse::Parse` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                     | Location       |
| -----: | ----: | -----: | ------: | -------------------------- | -------------- |
| +35.4% |   +17 | 100.0% | 48 → 65 | `ParseGenerator::generate` | `libjvm.dylib` |

##### `ParseGenerator::generate` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                 | Location       |
| ------: | ----: | -------------: | ------: | -------------------------------------- | -------------- |
|  +41.3% |   +19 | 95.8% → 100.0% | 46 → 65 | `Compile::Compile`                     | `libjvm.dylib` |
|  +34.6% |    +9 |  54.2% → 53.8% | 26 → 35 | `PredictedCallGenerator::generate`     | `libjvm.dylib` |
|  +30.8% |    +8 |  54.2% → 52.3% | 26 → 34 | `Parse::do_call`                       | `libjvm.dylib` |
| removed |    -2 |    4.2% → 0.0% |   2 → 0 | `CallGenerator::do_late_inline_helper` | `libjvm.dylib` |

##### `PlatformMonitor::wait` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                  | Location       |
| ------: | ----: | ------------: | ------: | --------------------------------------- | -------------- |
| +214.3% |   +15 | 87.5% → 88.0% |  7 → 22 | `Monitor::wait`                         | `libjvm.dylib` |
| +200.0% |    +2 | 12.5% → 12.0% |   1 → 3 | `Monitor::wait_without_safepoint_check` | `libjvm.dylib` |

##### `__psynch_cvwait` (`libsystem_kernel.dylib`)

|  Change | Delta |      % | Samples | Caller                  | Location       |
| ------: | ----: | -----: | ------: | ----------------------- | -------------- |
| +283.3% |   +17 | 100.0% |  6 → 23 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller                                                                | Location                                     |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------- | -------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 336 → 353 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller                                                         | Location                                                |
| -----: | ----: | -----: | --------: | -------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 336 → 353 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller                                                                                                                                        | Location                                                |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 336 → 353 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                             | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------- | -------------- |
| +18.9% |   +14 | 100.0% | 74 → 88 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `IntervalWalker::walk_to` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                           | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------------- |
|  +86.7% |   +13 | 93.8% → 93.3% | 15 → 28 | `LinearScan::allocate_registers` | `libjvm.dylib` |
| +500.0% |    +5 |  6.3% → 20.0% |   1 → 6 | `IntervalWalker::walk_to`        | `libjvm.dylib` |
| +100.0% |    +1 |   6.3% → 6.7% |   1 → 2 | `LinearScan::compute_oop_map`    | `libjvm.dylib` |

##### `LinearScan::do_linear_scan` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                  | Location       |
| -----: | ----: | -----: | ------: | ----------------------- | -------------- |
| +25.0% |   +14 | 100.0% | 56 → 70 | `Compilation::emit_lir` | `libjvm.dylib` |

##### `LinearScan::allocate_registers` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                       | Location       |
| -----: | ----: | -----: | ------: | ---------------------------- | -------------- |
| +86.7% |   +13 | 100.0% | 15 → 28 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `Matcher::match_tree` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                | Location       |
| ------: | ----: | ------------: | ------: | --------------------- | -------------- |
|  +50.0% |    +9 | 94.7% → 90.0% | 18 → 27 | `Matcher::xform`      | `libjvm.dylib` |
| +100.0% |    +1 |   5.3% → 6.7% |   1 → 2 | `Matcher::match_sfpt` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 3.3% |   0 → 1 | `PhaseCFG::PhaseCFG`  | `libjvm.dylib` |

##### `ciBytecodeStream::get_field` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                  | Location       |
| ------: | ----: | ------------: | ------: | --------------------------------------- | -------------- |
| +166.7% |    +5 | 60.0% → 50.0% |   3 → 8 | `GraphBuilder::access_field`            | `libjvm.dylib` |
| +300.0% |    +3 | 20.0% → 25.0% |   1 → 4 | `Parse::do_field_access`                | `libjvm.dylib` |
| +200.0% |    +2 | 20.0% → 18.8% |   1 → 3 | `ciTypeFlow::StateVector::do_getstatic` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 6.3% |   0 → 1 | `ciTypeFlow::StateVector::do_putfield`  | `libjvm.dylib` |

##### `CompileQueue::get` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------- | -------------- |
| +90.9% |   +10 | 100.0% | 11 → 21 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `GraphBuilder::GraphBuilder` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller             | Location       |
| -----: | ----: | -----: | ------: | ------------------ | -------------- |
| +16.4% |   +10 | 100.0% | 61 → 71 | `IRScope::IRScope` | `libjvm.dylib` |

##### `Matcher::xform` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller           | Location       |
| -----: | ----: | -----: | ------: | ---------------- | -------------- |
| +29.4% |   +10 | 100.0% | 34 → 44 | `Matcher::match` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                               | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------ | -------------- |
| +38.5% |   +10 | 100.0% | 26 → 36 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `LinearScanWalker::activate_current` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                    | Location       |
| -----: | ----: | -----: | ------: | ------------------------- | -------------- |
| +75.0% |    +9 | 100.0% | 12 → 21 | `IntervalWalker::walk_to` | `libjvm.dylib` |

##### `Matcher::Label_Root` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                | Location       |
| ------: | ----: | ------------: | ------: | --------------------- | -------------- |
| +300.0% |    +9 | 42.9% → 75.0% |  3 → 12 | `Matcher::Label_Root` | `libjvm.dylib` |
| +128.6% |    +9 |        100.0% |  7 → 16 | `Matcher::match_tree` | `libjvm.dylib` |

##### `PhaseIterGVN::add_users_to_worklist` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                        | Location       |
| -----: | ----: | -----------: | ------: | ----------------------------- | -------------- |
|    new |    +3 | 0.0% → 33.3% |   0 → 3 | `PhaseIterGVN::PhaseIterGVN`  | `libjvm.dylib` |
|    new |    +3 | 0.0% → 33.3% |   0 → 3 | `PhaseIterGVN::transform_old` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 11.1% |   0 → 1 | `Compile::Optimize`           | `libjvm.dylib` |
|    new |    +1 | 0.0% → 11.1% |   0 → 1 | `IfNode::dominated_by`        | `libjvm.dylib` |
|    new |    +1 | 0.0% → 11.1% |   0 → 1 | `Node::remove_dead_region`    | `libjvm.dylib` |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller                                     | Location       |
| -----: | ----: | -----: | --------: | ------------------------------------------ | -------------- |
|  +1.5% |    +8 | 100.0% | 538 → 546 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `Monitor::wait` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                          | Location       |
| ------: | ----: | -------------: | ------: | ------------------------------- | -------------- |
| +200.0% |   +14 | 100.0% → 95.5% |  7 → 21 | `CompileQueue::get`             | `libjvm.dylib` |
|     new |    +1 |    0.0% → 4.5% |   0 → 1 | `VMThread::wait_until_executed` | `libjvm.dylib` |

##### `Parse::do_one_block` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                 | Location       |
| -----: | ----: | -----: | ------: | ---------------------- | -------------- |
| +32.6% |   +15 | 100.0% | 46 → 61 | `Parse::do_all_blocks` | `libjvm.dylib` |

##### `Parse::do_all_blocks` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller         | Location       |
| -----: | ----: | -----: | ------: | -------------- | -------------- |
| +29.8% |   +14 | 100.0% | 47 → 61 | `Parse::Parse` | `libjvm.dylib` |

##### `Parse::do_call` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                | Location       |
| -----: | ----: | -----: | ------: | --------------------- | -------------- |
| +33.3% |   +14 | 100.0% | 42 → 56 | `Parse::do_one_block` | `libjvm.dylib` |

##### `IR::IR` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                   | Location       |
| -----: | ----: | -----: | ------: | ------------------------ | -------------- |
| +16.4% |   +10 | 100.0% | 61 → 71 | `Compilation::build_hir` | `libjvm.dylib` |

##### `IRScope::IRScope` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller   | Location       |
| -----: | ----: | -----: | ------: | -------- | -------------- |
| +16.4% |   +10 | 100.0% | 61 → 71 | `IR::IR` | `libjvm.dylib` |

##### `PredictedCallGenerator::generate` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                             | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------------- | -------------- |
| +33.3% |   +10 |        100.0% | 30 → 40 | `Parse::do_call`                   | `libjvm.dylib` |
|  +7.7% |    +1 | 43.3% → 35.0% | 13 → 14 | `PredictedCallGenerator::generate` | `libjvm.dylib` |

##### `InterpreterRuntime::_new` (`libjvm.dylib`)

|  Change | Delta |           % | Samples | Caller                             | Location                                                                |
| ------: | ----: | ----------: | ------: | ---------------------------------- | ----------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 4.8% |   0 → 1 | `<clinit>()`                       | `org.jetbrains.kotlin.fir.builder.ConversionUtilsKt`                    |
| removed |    -1 | 8.3% → 0.0% |   1 → 0 | `<clinit>()`                       | `org.jetbrains.kotlin.types.error.ErrorUtils`                           |
| removed |    -1 | 8.3% → 0.0% |   1 → 0 | `<clinit>()`                       | `sun.security.util.SecurityConstants`                                   |
|     new |    +1 | 0.0% → 4.8% |   0 → 1 | `<init>(FirSession)`               | `org.jetbrains.kotlin.fir.types.TypeComponents`                         |
|     new |    +1 | 0.0% → 4.8% |   0 → 1 | `<init>(FirSession, ScopeSession)` | `org.jetbrains.kotlin.fir.resolve.transformers.FirTypeResolveProcessor` |

##### `__psynch_mutexwait` (`libsystem_kernel.dylib`)

| Change | Delta |      % | Samples | Caller                              | Location                  |
| -----: | ----: | -----: | ------: | ----------------------------------- | ------------------------- |
| +56.3% |    +9 | 100.0% | 16 → 25 | `_pthread_mutex_firstfit_lock_slow` | `libsystem_pthread.dylib` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

| Change | Delta |      % |   Samples | Caller                                                               | Location                                             |
| -----: | ----: | -----: | --------: | -------------------------------------------------------------------- | ---------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 333 → 350 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

| Change | Delta |           % |   Samples | Caller                                                                | Location                                                          |
| -----: | ----: | ----------: | --------: | --------------------------------------------------------------------- | ----------------------------------------------------------------- |
|  +5.1% |   +17 |      100.0% | 333 → 350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`            | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
| +40.0% |    +2 | 1.5% → 2.0% |     5 → 7 | `runPhase(NamedCompilerPhase, Object, boolean)`                       | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |
|  +5.3% |    +1 |        5.7% |   19 → 20 | `invoke(PhaseConfig, PhaserState, LoweringContext, IrModuleFragment)` | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |

##### `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

| Change | Delta |      % |   Samples | Caller                                         | Location                                                |
| -----: | ----: | -----: | --------: | ---------------------------------------------- | ------------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 333 → 350 | `runPhasedPipeline(ArgumentsPipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `phaseBody(LoggingContext, Object)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

| Change | Delta |      % |   Samples | Caller                                                     | Location                                                |
| -----: | ----: | -----: | --------: | ---------------------------------------------------------- | ------------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 333 → 350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `phaseBody(PipelineContext, PipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

| Change | Delta |      % |   Samples | Caller                              | Location                                          |
| -----: | ----: | -----: | --------: | ----------------------------------- | ------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 333 → 350 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase` |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Caller                                                          | Location                                      |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------- | --------------------------------------------- |
|  +4.7% |   +16 | 100.0% | 338 → 354 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Caller                                                                 | Location                                     |
| -----: | ----: | -----: | --------: | ---------------------------------------------------------------------- | -------------------------------------------- |
|  +4.7% |   +16 | 100.0% | 338 → 354 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Caller                                                      | Location                                      |
| -----: | ----: | -----: | --------: | ----------------------------------------------------------- | --------------------------------------------- |
|  +4.7% |   +16 | 100.0% | 338 → 354 | `exec(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller                                                                                              | Location                                                |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +4.8% |   +16 | 100.0% | 335 → 351 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Caller                                                   | Location                                      |
| -----: | ----: | -----: | --------: | -------------------------------------------------------- | --------------------------------------------- |
|  +4.0% |   +14 | 100.0% | 347 → 361 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Caller                         | Location                                             |
| -----: | ----: | -----: | --------: | ------------------------------ | ---------------------------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invokeStatic(Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000008001008400` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

| Change | Delta |      % |   Samples | Caller           | Location                                     |
| -----: | ----: | -----: | --------: | ---------------- | -------------------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Caller           | Location                                               |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------------------ |
|  +3.7% |   +13 | 100.0% | 354 → 367 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Caller                          | Location                                                |
| -----: | ----: | -----: | --------: | ------------------------------- | ------------------------------------------------------- |
|  +3.7% |   +13 | 100.0% | 354 → 367 | `doMain(CLICompiler, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Caller                                                                                             | Location                                                |
| -----: | ----: | -----: | --------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +3.7% |   +13 | 100.0% | 353 → 366 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Caller                                                 | Location                                                |
| -----: | ----: | -----: | --------: | ------------------------------------------------------ | ------------------------------------------------------- |
|  +3.7% |   +13 | 100.0% | 353 → 366 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Caller                                         | Location                                      |
| -----: | ----: | -----: | --------: | ---------------------------------------------- | --------------------------------------------- |
|  +3.7% |   +13 | 100.0% | 353 → 366 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000008001009800`)

| Change | Delta |      % |   Samples | Caller                                           | Location                           |
| -----: | ----: | -----: | --------: | ------------------------------------------------ | ---------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `invoke(Object, Object[])` (`java.lang.reflect.Method`)

| Change | Delta |           % |   Samples | Caller                                                                            | Location                                                                                  |
| -----: | ----: | ----------: | --------: | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  +3.9% |   +14 |      100.0% | 355 → 369 | `run(String[])`                                                                   | `org.jetbrains.kotlin.preloading.Preloader`                                               |
|    new |    +1 | 0.0% → 0.3% |     0 → 1 | `loadGetRecordComponents(Class)`                                                  | `kotlin.reflect.jvm.internal.impl.descriptors.runtime.structure.Java16SealedRecordLoader` |
|    new |    +1 | 0.0% → 0.3% |     0 → 1 | `parsePreprocessedCommandLineArguments(List, CommonToolArguments, Lazy, boolean)` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt`                   |

##### `invoke(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Caller                     | Location                   |
| -----: | ----: | -----: | --------: | -------------------------- | -------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invoke(Object, Object[])` | `java.lang.reflect.Method` |

##### `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |      % |   Samples | Caller                         | Location                                          |
| -----: | ----: | -----: | --------: | ------------------------------ | ------------------------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invokeImpl(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Caller                     | Location                                          |
| -----: | ----: | -----: | --------: | -------------------------- | ------------------------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invoke(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000008001008400`)

| Change | Delta |      % |   Samples | Caller                           | Location                                            |
| -----: | ----: | -----: | --------: | -------------------------------- | --------------------------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invoke(Object, Object, Object)` | `java.lang.invoke.LambdaForm$MH.0x0000008001009800` |

##### `getValue()` (`kotlin.SynchronizedLazyImpl`)

|  Change | Delta |             % | Samples | Caller                              | Location                                                           |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ------------------------------------------------------------------ |
| +200.0% |    +4 | 18.2% → 33.3% |   2 → 6 | `getSuperTypeRefs()`                | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass`          |
|     new |    +2 |  0.0% → 11.1% |   0 → 2 | `getAnnotations()`                  | `org.jetbrains.kotlin.ir.descriptors.IrBasedDeclarationDescriptor` |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `getConfiguredExtensionFactories()` | `org.jetbrains.kotlin.fir.extensions.FirExtensionRegistrar`        |
|  -50.0% |    -1 |  18.2% → 5.6% |   2 → 1 | `getDefaultPerformanceManager()`    | `org.jetbrains.kotlin.cli.common.CLICompiler`                      |
|  -50.0% |    -1 |  18.2% → 5.6% |   2 → 1 | `getInstance()`                     | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$Companion`          |

##### `compileToBytecode()` (`java.lang.invoke.LambdaForm`)

|  Change | Delta |              % | Samples | Caller                                       | Location                              |
| ------: | ----: | -------------: | ------: | -------------------------------------------- | ------------------------------------- |
| +150.0% |    +3 | 100.0% → 71.4% |   2 → 5 | `makePreparedLambdaForm(MethodType, int)`    | `java.lang.invoke.DirectMethodHandle` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `invokeHandleForm(MethodType, boolean, int)` | `java.lang.invoke.Invokers`           |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `prepare()`                                  | `java.lang.invoke.LambdaForm`         |

##### `generateCustomizedCode(LambdaForm, MethodType)` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |      % | Samples | Caller                | Location                      |
| ------: | ----: | -----: | ------: | --------------------- | ----------------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `compileToBytecode()` | `java.lang.invoke.LambdaForm` |

##### `calcNext()` (`kotlin.sequences.FilteringSequence$iterator$1`)

| Change | Delta |             % | Samples | Caller      | Location                                        |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `hasNext()` | `kotlin.sequences.FilteringSequence$iterator$1` |

##### `clinit(ClassWriter, String, List)` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |             % | Samples | Caller                          | Location                                    |
| -----: | ----: | ------------: | ------: | ------------------------------- | ------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `generateCustomizedCodeBytes()` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `generateCustomizedCodeBytes()` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |      % | Samples | Caller                                           | Location                                    |
| ------: | ----: | -----: | ------: | ------------------------------------------------ | ------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `generateCustomizedCode(LambdaForm, MethodType)` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `getPackageName()` (`java.lang.Class`)

| Change | Delta |             % | Samples | Caller                                     | Location                |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | ----------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `postDefineClass(Class, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `hasNext()` (`kotlin.sequences.FilteringSequence$iterator$1`)

| Change | Delta |            % | Samples | Caller                                           | Location                                                     |
| -----: | ----: | -----------: | ------: | ------------------------------------------------ | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `computeDefaultRootModules(CliJavaModuleFinder)` | `org.jetbrains.kotlin.cli.jvm.compiler.CliJavaModuleUtilsKt` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `firstOrNull(Sequence)`                          | `kotlin.sequences.SequencesKt___SequencesKt`                 |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `toList(Sequence)`                               | `kotlin.sequences.SequencesKt___SequencesKt`                 |

##### `makePreparedLambdaForm(MethodType, int)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |      % | Samples | Caller                                | Location                              |
| ------: | ----: | -----: | ------: | ------------------------------------- | ------------------------------------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `preparedLambdaForm(MethodType, int)` | `java.lang.invoke.DirectMethodHandle` |

##### `postDefineClass(Class, ProtectionDomain)` (`java.lang.ClassLoader`)

| Change | Delta |             % | Samples | Caller                                                    | Location                |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- | ----------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `preparedLambdaForm(MemberName, boolean)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |              % | Samples | Caller                                 | Location                              |
| ------: | ----: | -------------: | ------: | -------------------------------------- | ------------------------------------- |
| +100.0% |    +2 | 100.0% → 80.0% |   2 → 4 | `preparedLambdaForm(MemberName)`       | `java.lang.invoke.DirectMethodHandle` |
|     new |    +1 |   0.0% → 20.0% |   0 → 1 | `make(byte, Class, MemberName, Class)` | `java.lang.invoke.DirectMethodHandle` |

##### `preparedLambdaForm(MethodType, int)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |      % | Samples | Caller                                    | Location                              |
| ------: | ----: | -----: | ------: | ----------------------------------------- | ------------------------------------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `preparedLambdaForm(MemberName, boolean)` | `java.lang.invoke.DirectMethodHandle` |

##### `putVal(int, Object, Object, boolean, boolean)` (`java.util.HashMap`)

|  Change | Delta |      % | Samples | Caller                | Location            |
| ------: | ----: | -----: | ------: | --------------------- | ------------------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `put(Object, Object)` | `java.util.HashMap` |

##### `addLast(Object)` (`kotlin.collections.ArrayDeque`)

| Change | Delta |            % | Samples | Caller                                                                                          | Location                                                                                           |
| -----: | ----: | -----------: | ------: | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `add(Object)`                                                                                   | `kotlin.collections.ArrayDeque`                                                                    |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `visitBlock(FirBlock, FirLocalVariableAssignmentAnalyzer$Companion$MiniCfgBuilder$MiniCfgData)` | `org.jetbrains.kotlin.fir.resolve.dfa.FirLocalVariableAssignmentAnalyzer$Companion$MiniCfgBuilder` |

##### `G1ParEvacuateFollowersClosure::do_void` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                         | Location       |
| ------: | ----: | -------------: | ------: | ---------------------------------------------- | -------------- |
| +100.0% |    +6 | 100.0% → 92.3% |  6 → 12 | `G1EvacuateRegionsTask::evacuate_live_objects` | `libjvm.dylib` |
|     new |    +1 |    0.0% → 7.7% |   0 → 1 | `RefProcPhantomPhaseTask::rp_work`             | `libjvm.dylib` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                            | Location       |
| ------: | ----: | -----: | ------: | --------------------------------- | -------------- |
| +100.0% |    +6 | 100.0% |  6 → 12 | `G1EvacuateRegionsBaseTask::work` | `libjvm.dylib` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                                   | Location       |
| ------: | ----: | -----: | ------: | ---------------------------------------- | -------------- |
| +120.0% |    +6 | 100.0% |  5 → 11 | `G1ParEvacuateFollowersClosure::do_void` | `libjvm.dylib` |

##### `G1CodeBlobClosure::do_code_blob` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                                        | Location       |
| ------: | ----: | -----: | ------: | --------------------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `G1ScanAndCountCodeBlobClosure::do_code_blob` | `libjvm.dylib` |

##### `G1CodeRootSet::nmethods_do` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                                   | Location       |
| ------: | ----: | -----: | ------: | ---------------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `G1ScanCodeRootsClosure::do_heap_region` | `libjvm.dylib` |

##### `G1CollectedHeap::par_iterate_regions_array` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                                     | Location       |
| ------: | ----: | -----: | ------: | ------------------------------------------ | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `G1RemSet::scan_collection_set_code_roots` | `libjvm.dylib` |

##### `G1RemSet::scan_collection_set_code_roots` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                            | Location       |
| ------: | ----: | -----: | ------: | --------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `G1EvacuateRegionsBaseTask::work` | `libjvm.dylib` |

##### `G1ScanAndCountCodeBlobClosure::do_code_blob` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                                                                                                                                                                                  | Location       |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>` | `libjvm.dylib` |

##### `G1ScanCodeRootsClosure::do_heap_region` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller                                       | Location       |
| ------: | ----: | -----: | ------: | -------------------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `G1CollectedHeap::par_iterate_regions_array` | `libjvm.dylib` |

##### `G1CodeRootSet::add` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller             | Location       |
| -----: | ----: | ------------: | ------: | ------------------ | -------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `nmethod::oops_do` | `libjvm.dylib` |

##### `G1CollectedHeap::register_nmethod` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Caller             | Location       |
| ------: | ----: | -----: | ------: | ------------------ | -------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `nmethod::nmethod` | `libjvm.dylib` |

##### `G1CMRootRegionScanTask::work` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller              | Location       |
| -----: | ----: | ------------: | ------: | ------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `WorkerThread::run` | `libjvm.dylib` |

##### `G1CollectedHeap::do_collection_pause_at_safepoint_helper` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Caller                                                         | Location       |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `G1CollectedHeap::do_collection_pause_at_safepoint`            | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `G1CollectedHeap::start_concurrent_gc_for_metadata_allocation` | `libjvm.dylib` |

##### `G1ConcurrentMark::scan_root_region` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                         | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------ | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1CMRootRegionScanTask::work` | `libjvm.dylib` |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                   | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1ParEvacuateFollowersClosure::do_void` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                                                             | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------- | -------------- |
| +11.1% |    +2 | 100.0% | 18 → 20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `libjvm.dylib` |

##### `G1YoungCollector::collect` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                                     | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1CollectedHeap::do_collection_pause_at_safepoint_helper` | `libjvm.dylib` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                               | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------------ | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1ConcurrentMark::scan_root_region` | `libjvm.dylib` |

##### `G1CMIsAliveClosure::do_object_b` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                                                 | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void WeakProcessor::Task::work<G1CMIsAliveClosure, DoNothingClosure>` | `libjvm.dylib` |

##### `G1CardSet::transfer_cards_in_howl` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                   | Location       |
| -----: | ----: | ------------: | ------: | ------------------------ | -------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_to_howl` | `libjvm.dylib` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                                                                         | Location                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `buildParameters()`                                                                                                                                                                                                                                                            | `org.jetbrains.kotlin.codegen.inline.ParametersBuilder`          |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `copy$default(FirDeclarationStatus, Visibility, Modality, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean, ReturnValueStatus, int, Object)` | `org.jetbrains.kotlin.fir.UtilsKt`                               |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `equals(Object)`                                                                                                                                                                                                                                                               | `org.jetbrains.kotlin.load.java.structure.impl.JavaElementImpl`  |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `getChild(KtSourceElement, Set, int, int, boolean)`                                                                                                                                                                                                                            | `org.jetbrains.kotlin.fir.analysis.FirSourceUtilsKt`             |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `loadFunction$default(FirMemberDeserializer, ProtoBuf$Function, ProtoBuf$Class, FirClassSymbol, FirDeclarationOrigin, int, Object)`                                                                                                                                            | `org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer` |

##### `I2C/C2I adapters` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                       | Location                                                                                   |
| ------: | ----: | -----------: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `<init>(CheckerContext, DiagnosticReporter)` | `org.jetbrains.kotlin.fir.analysis.checkers.extra.FirUnusedExpressionChecker$UsageVisitor` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `asString()`                                 | `org.jetbrains.kotlin.name.ClassId`                                                        |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `computeIfAbsent(Object, Function)`          | `java.util.concurrent.ConcurrentHashMap`                                                   |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `get(int)`                                   | `org.jetbrains.kotlin.metadata.deserialization.TypeTable`                                  |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `getType(int)`                               | `java.lang.Character`                                                                      |

##### `vtable stub` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                          | Location                                                  |
| -----: | ----: | ------------: | ------: | ------------------------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getHasNoInfer(ConeKotlinType)` | `org.jetbrains.kotlin.fir.types.CompilerConeAttributesKt` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller              | Location       |
| -----: | ----: | -----: | --------: | ------------------- | -------------- |
| -16.0% |   -27 | 100.0% | 169 → 142 | `Compile::Code_Gen` | `libjvm.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                     | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | -------------- |
| -29.7% |   -11 | 59.7% → 54.2% | 37 → 26 | `Compile::Optimize`                        | `libjvm.dylib` |
| -42.9% |    -3 |  11.3% → 8.3% |   7 → 4 | `PhaseMacroExpand::expand_macro_nodes`     | `libjvm.dylib` |
| +50.0% |    +1 |   3.2% → 6.3% |   2 → 3 | `Compile::process_for_post_loop_opts_igvn` | `libjvm.dylib` |
|  -7.1% |    -1 | 22.6% → 27.1% | 14 → 13 | `PhaseIdealLoop::optimize`                 | `libjvm.dylib` |

##### `Compilation::emit_code_body` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                             | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------- | -------------- |
| -20.6% |   -13 | 100.0% | 63 → 50 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `PhaseIterGVN::transform_old` (`libjvm.dylib`)

| Change | Delta |           % | Samples | Caller                   | Location       |
| -----: | ----: | ----------: | ------: | ------------------------ | -------------- |
| -22.0% |   -13 |      100.0% | 59 → 46 | `PhaseIterGVN::optimize` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 2.2% |   0 → 1 | `split_if`               | `libjvm.dylib` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Caller             | Location       |
| -----: | ----: | -----: | --------: | ------------------ | -------------- |
|  -3.9% |   -11 | 100.0% | 281 → 270 | `Compile::Compile` | `libjvm.dylib` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                             | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | -------------- |
|  -29.4% |    -5 | 70.8% → 92.3% | 17 → 12 | `DebugInformationRecorder::describe_scope`         | `libjvm.dylib` |
|  -83.3% |    -5 |  25.0% → 7.7% |   6 → 1 | `DebugInformationRecorder::serialize_scope_values` | `libjvm.dylib` |
| removed |    -1 |   4.2% → 0.0% |   1 → 0 | `LIR_Assembler::record_non_safepoint_debug_info`   | `libjvm.dylib` |

##### `G1EvacuateRegionsTask::scan_roots` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -55.0% |   -11 | 100.0% |  20 → 9 | `G1EvacuateRegionsBaseTask::work` | `libjvm.dylib` |

##### `PhaseChaitin::Split` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -34.4% |   -11 | 100.0% | 32 → 21 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `CounterOverflowStub::emit_code` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------- | -------------- |
| -66.7% |   -10 | 100.0% |  15 → 5 | `LIR_Assembler::emit_slow_case_stubs` | `libjvm.dylib` |

##### `consumeCandidate$default(TowerLevelProcessor, FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`)

| Change | Delta |             % | Samples | Caller                                                                       | Location                                                                                                                         |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| -36.8% |    -7 | 67.9% → 66.7% | 19 → 12 | `consumeCallableCandidate(FirCallableSymbol, CallInfo, TowerLevelProcessor)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`                                                              |
| -30.0% |    -3 | 35.7% → 38.9% |  10 → 7 | `invoke(FirCallableSymbol)`                                                  | `org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel$processMembers$$inlined$processCandidates$1` |

##### `consumeCandidate(FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`)

| Change | Delta |      % | Samples | Caller                                                                                                                                 | Location                                                           |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| -35.7% |   -10 | 100.0% | 28 → 18 | `consumeCandidate$default(TowerLevelProcessor, FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor` |

##### `consumeCandidate(TowerGroup, Candidate, ResolutionContext)` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector`)

| Change | Delta |      % | Samples | Caller                                                                                       | Location                                                           |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| -35.7% |   -10 | 100.0% | 28 → 18 | `consumeCandidate(FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor` |

##### `processCandidate$default(ResolutionStageRunner, Candidate, ResolutionContext, boolean, boolean, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner`)

| Change | Delta |             % | Samples | Caller                                                       | Location                                                              |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------- |
| -35.7% |   -10 | 96.6% → 94.7% | 28 → 18 | `consumeCandidate(TowerGroup, Candidate, ResolutionContext)` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector` |

##### `processCandidate(Candidate, ResolutionContext, boolean, boolean)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner`)

| Change | Delta |      % | Samples | Caller                                                                                                         | Location                                                              |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| -34.5% |   -10 | 100.0% | 29 → 19 | `processCandidate$default(ResolutionStageRunner, Candidate, ResolutionContext, boolean, boolean, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |

##### `CodeEmitInfo::record_debug_info` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                     | Location       |
| ------: | ----: | -------------: | ------: | ------------------------------------------ | -------------- |
|  -36.4% |    -8 | 95.7% → 100.0% | 22 → 14 | `LIR_Assembler::add_call_info`             | `libjvm.dylib` |
| removed |    -1 |    4.3% → 0.0% |   1 → 0 | `LIR_Assembler::add_debug_info_for_branch` | `libjvm.dylib` |

##### `IfNode::Ideal` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                        | Location       |
| -----: | ----: | -----: | ------: | ----------------------------- | -------------- |
| -64.3% |    -9 | 100.0% |  14 → 5 | `PhaseIterGVN::transform_old` | `libjvm.dylib` |

##### `IfNode::Ideal_common` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller          | Location       |
| -----: | ----: | -----: | ------: | --------------- | -------------- |
| -69.2% |    -9 | 100.0% |  13 → 4 | `IfNode::Ideal` | `libjvm.dylib` |

##### `invokeSuspend(Object)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`)

| Change | Delta |      % | Samples | Caller               | Location                                              |
| -----: | ----: | -----: | ------: | -------------------- | ----------------------------------------------------- |
| -32.1% |    -9 | 100.0% | 28 → 19 | `resumeWith(Object)` | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |

##### `G1CMBitMap::iterate` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                      | Location       |
| -----: | ----: | -----: | ------: | --------------------------- | -------------- |
| -61.5% |    -8 | 100.0% |  13 → 5 | `G1CMTask::do_marking_step` | `libjvm.dylib` |

##### `G1RemSet::scan_heap_roots` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                              | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------- | -------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `G1EvacuateRegionsTask::scan_roots` | `libjvm.dylib` |

##### `LIR_Assembler::emit_code` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                             | Location       |
| ------: | ----: | -------------: | ------: | ---------------------------------- | -------------- |
|  -15.0% |    -6 | 97.6% → 100.0% | 40 → 34 | `Compilation::emit_code_body`      | `libjvm.dylib` |
| removed |    -1 |    2.4% → 0.0% |   1 → 0 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `LIR_Assembler::emit_lir_list` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                     | Location       |
| -----: | ----: | -----: | ------: | -------------------------- | -------------- |
| -17.9% |    -7 | 100.0% | 39 → 32 | `LIR_Assembler::emit_code` | `libjvm.dylib` |

##### `Compilation::emit_code_epilog` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                        | Location       |
| -----: | ----: | -----: | ------: | ----------------------------- | -------------- |
| -27.3% |    -6 | 100.0% | 22 → 16 | `Compilation::emit_code_body` | `libjvm.dylib` |

##### `Compile::disconnect_useless_nodes` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                   | Location       |
| ------: | ----: | -------------: | ------: | ---------------------------------------- | -------------- |
| removed |    -3 |   42.9% → 0.0% |   3 → 0 | `PhaseCCP::transform`                    | `libjvm.dylib` |
|  -75.0% |    -3 | 57.1% → 100.0% |   4 → 1 | `PhaseRemoveUseless::PhaseRemoveUseless` | `libjvm.dylib` |

##### `LIR_Assembler::emit_slow_case_stubs` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                          | Location       |
| -----: | ----: | -----: | ------: | ------------------------------- | -------------- |
| -28.6% |    -6 | 100.0% | 21 → 15 | `Compilation::emit_code_epilog` | `libjvm.dylib` |

##### `PhaseChaitin::post_allocate_copy_removal` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -28.6% |    -6 | 100.0% | 21 → 15 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseLive::compute` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -30.0% |    -6 | 100.0% | 20 → 14 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseOutput::fill_buffer` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                | Location       |
| -----: | ----: | -----: | ------: | --------------------- | -------------- |
| -50.0% |    -6 | 100.0% |  12 → 6 | `PhaseOutput::Output` | `libjvm.dylib` |

##### `LIR_Assembler::add_call_info` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                   | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | -------------- |
|  -75.0% |    -9 | 48.0% → 15.0% |  12 → 3 | `CounterOverflowStub::emit_code`         | `libjvm.dylib` |
|     new |    +4 |  0.0% → 20.0% |   0 → 4 | `SimpleExceptionStub::emit_code`         | `libjvm.dylib` |
|  +25.0% |    +1 | 16.0% → 25.0% |   4 → 5 | `ImplicitNullCheckStub::emit_code`       | `libjvm.dylib` |
|  +14.3% |    +1 | 28.0% → 40.0% |   7 → 8 | `LIR_Assembler::call`                    | `libjvm.dylib` |
| removed |    -1 |   4.0% → 0.0% |   1 → 0 | `LIR_Assembler::klass2reg_with_patching` | `libjvm.dylib` |

##### `LinearScan::compute_local_live_sets` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                       | Location       |
| -----: | ----: | -----: | ------: | ---------------------------- | -------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `MachNode::rematerialize` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                             | Location       |
| ------: | ----: | -------------: | ------: | ---------------------------------- | -------------- |
|  -75.0% |    -3 | 66.7% → 100.0% |   4 → 1 | `PhaseChaitin::Split`              | `libjvm.dylib` |
| removed |    -2 |   33.3% → 0.0% |   2 → 0 | `PhaseChaitin::build_ifg_physical` | `libjvm.dylib` |

##### `NodeHash::hash_delete` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                              | Location       |
| ------: | ----: | -----------: | ------: | ----------------------------------- | -------------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `PhaseIdealLoop::do_split_if`       | `libjvm.dylib` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `PhaseIterGVN::rehash_node_delayed` | `libjvm.dylib` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `RegionNode::Ideal`                 | `libjvm.dylib` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                      | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------------- | -------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `G1ScanHRForRegionClosure::scan_heap_roots` | `libjvm.dylib` |

##### `IRScopeDebugInfo::record_debug_info` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                                | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------------- | -------------- |
| -33.3% |    -7 |        100.0% | 21 → 14 | `CodeEmitInfo::record_debug_info`     | `libjvm.dylib` |
| -50.0% |    -7 | 66.7% → 50.0% |  14 → 7 | `IRScopeDebugInfo::record_debug_info` | `libjvm.dylib` |

##### `JVM_DefineClassWithSource` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                    | Location        |
| ------: | ----: | -------------: | ------: | ----------------------------------------- | --------------- |
|   -9.1% |    -6 | 98.5% → 100.0% | 66 → 60 | `Java_java_lang_ClassLoader_defineClass1` | `libjava.dylib` |
| removed |    -1 |    1.5% → 0.0% |   1 → 0 | `Java_java_lang_ClassLoader_defineClass2` | `libjava.dylib` |

##### `SystemDictionary::resolve_class_from_stream` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                    | Location       |
| -----: | ----: | -----: | ------: | ------------------------- | -------------- |
| -10.4% |    -7 | 100.0% | 67 → 60 | `jvm_define_class_common` | `libjvm.dylib` |

##### `jvm_define_class_common` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                      | Location       |
| -----: | ----: | -----: | ------: | --------------------------- | -------------- |
| -10.4% |    -7 | 100.0% | 67 → 60 | `JVM_DefineClassWithSource` | `libjvm.dylib` |

##### `ClassFileParser::ClassFileParser` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                             | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------- | -------------- |
|  -8.1% |    -5 | 100.0% | 62 → 57 | `KlassFactory::create_from_stream` | `libjvm.dylib` |

##### `ClassFileParser::parse_constant_pool` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                          | Location       |
| -----: | ----: | -----: | ------: | ------------------------------- | -------------- |
| -10.6% |    -5 | 100.0% | 47 → 42 | `ClassFileParser::parse_stream` | `libjvm.dylib` |

##### `ClassFileParser::parse_stream` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                             | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------- | -------------- |
|  -8.5% |    -5 | 100.0% | 59 → 54 | `ClassFileParser::ClassFileParser` | `libjvm.dylib` |

##### `KlassFactory::create_from_stream` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                               | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | -------------- |
|  -12.5% |    -8 | 98.5% → 93.3% | 64 → 56 | `SystemDictionary::resolve_class_from_stream`        | `libjvm.dylib` |
|     new |    +2 |   0.0% → 3.3% |   0 → 2 | `ClassLoader::load_class`                            | `libjvm.dylib` |
| +100.0% |    +1 |   1.5% → 3.3% |   1 → 2 | `SystemDictionary::resolve_hidden_class_from_stream` | `libjvm.dylib` |

##### `inflate_fast` (`libzip.dylib`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| -10.2% |    -5 | 100.0% | 49 → 44 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `libzip.dylib` |

##### `readBytes` (`libjava.dylib`)

|  Change | Delta |             % | Samples | Caller                         | Location                   |
| ------: | ----: | ------------: | ------: | ------------------------------ | -------------------------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `readBytes(byte[], int, int)`  | `java.io.FileInputStream`  |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `readBytes0(byte[], int, int)` | `java.io.RandomAccessFile` |

##### `InstanceKlass::find_method_index` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                  | Location       |
| ------: | ----: | ------------: | ------: | --------------------------------------- | -------------- |
|  -30.8% |    -4 | 81.3% → 75.0% |  13 → 9 | `InstanceKlass::uncached_lookup_method` | `libjvm.dylib` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `InstanceKlass::find_local_method`      | `libjvm.dylib` |
|  +50.0% |    +1 | 12.5% → 25.0% |   2 → 3 | `InstanceKlass::find_method`            | `libjvm.dylib` |

##### `InstanceKlass::uncached_lookup_method` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                            | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | -------------- |
| removed |    -2 |  15.4% → 0.0% |   2 → 0 | `LinkResolver::lookup_instance_method_in_klasses` | `libjvm.dylib` |
|  -22.2% |    -2 | 69.2% → 77.8% |   9 → 7 | `LinkResolver::resolve_method`                    | `libjvm.dylib` |
|  -50.0% |    -1 | 15.4% → 11.1% |   2 → 1 | `LinkResolver::resolve_interface_method`          | `libjvm.dylib` |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `LinkResolver::runtime_resolve_interface_method`  | `libjvm.dylib` |

##### `Java_java_lang_ClassLoader_defineClass1` (`libjava.dylib`)

| Change | Delta |      % | Samples | Caller                                                                          | Location                |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------- | ----------------------- |
|  -6.1% |    -4 | 100.0% | 66 → 62 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader` |

##### `SymbolTable::do_lookup` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                     | Location       |
| -----: | ----: | ------------: | ------: | -------------------------- | -------------- |
| -10.0% |    -2 | 71.4% → 75.0% | 20 → 18 | `SymbolTable::lookup_only` | `libjvm.dylib` |
| -50.0% |    -2 |  14.3% → 8.3% |   4 → 2 | `SymbolTable::new_symbol`  | `libjvm.dylib` |

##### `UTF8::is_legal_utf8` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                         | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | -------------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |

##### `nmethod::unlink` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                         | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------ | -------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `CodeCacheUnloadingTask::work` | `libjvm.dylib` |

##### `consumeCallableCandidate(FirCallableSymbol, CallInfo, TowerLevelProcessor)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

| Change | Delta |             % | Samples | Caller                                                                                                                                                | Location                                                            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| -33.3% |    -6 | 85.7% → 92.3% | 18 → 12 | `processFunctionsByName$lambda$0(FirLookupTrackerComponent, CallInfo, Ref$BooleanRef, ScopeBasedTowerLevel, TowerLevelProcessor, FirCallableSymbol)`  | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |
| -66.7% |    -2 |  14.3% → 7.7% |   3 → 1 | `processPropertiesByName$lambda$0(FirLookupTrackerComponent, CallInfo, Ref$BooleanRef, ScopeBasedTowerLevel, TowerLevelProcessor, FirVariableSymbol)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |

##### `invoke(Object)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel$$Lambda`)

| Change | Delta |             % | Samples | Caller                                                                        | Location                                                            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| -57.1% |    -4 | 33.3% → 23.1% |   7 → 3 | `processFunctionsByName(Name, Function1)`                                     | `org.jetbrains.kotlin.fir.scopes.impl.FirPackageMemberScope`        |
| -66.7% |    -2 |  14.3% → 7.7% |   3 → 1 | `processPropertiesByName(Name, Function1)`                                    | `org.jetbrains.kotlin.fir.scopes.impl.FirLocalScope`                |
| -50.0% |    -1 |   9.5% → 7.7% |   2 → 1 | `processFunctionsByName(Name, List, Function1)`                               | `org.jetbrains.kotlin.fir.scopes.impl.FirAbstractImportingScope`    |
| -11.1% |    -1 | 42.9% → 61.5% |   9 → 8 | `processSymbolsByName$lambda$0(Ref$BooleanRef, Function1, FirCallableSymbol)` | `org.jetbrains.kotlin.fir.scopes.impl.FirDefaultStarImportingScope` |

##### `resolveQualifiedAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`)

| Change | Delta |      % | Samples | Caller                                                                                                        | Location                                                                                      |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| -57.1% |    -8 | 100.0% |  14 → 6 | `transformQualifiedAccessExpression(FirQualifiedAccessExpression, ResolutionMode, boolean, boolean, boolean)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `resolveVariableAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Caller                                                                                                                 | Location                                                                                      |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| -57.1% |    -8 | 100.0% |  14 → 6 | `resolveQualifiedAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `invoke()` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x000000800168ed90`)

| Change | Delta |      % | Samples | Caller       | Location                |
| -----: | ----: | -----: | ------: | ------------ | ----------------------- |
| -63.6% |    -7 | 100.0% |  11 → 4 | `getValue()` | `kotlin.UnsafeLazyImpl` |

##### `invoke(Object, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel$$Lambda`)

| Change | Delta |      % | Samples | Caller                                                     | Location                                                                             |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| -38.9% |    -7 | 100.0% | 18 → 11 | `processMembers(CallInfo, TowerLevelProcessor, Function2)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel` |

##### `resolveVariableAccessAndSelectCandidateImpl$lambda$0(FirCallResolver, FirQualifiedAccessExpression, FirSimpleNamedReference, boolean, FirElement, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Caller     | Location                                                                            |
| -----: | ----: | -----: | ------: | ---------- | ----------------------------------------------------------------------------------- |
| -63.6% |    -7 | 100.0% |  11 → 4 | `invoke()` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x000000800168ed90` |

##### `resolveVariableAccessAndSelectCandidateImpl$lambda$1(Lazy)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Caller                                                                                                                               | Location                                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| -63.6% |    -7 | 100.0% |  11 → 4 | `resolveVariableAccessAndSelectCandidateImpl(FirQualifiedAccessExpression, boolean, ResolutionMode, boolean, FirElement, Function1)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `resolveVariableAccessAndSelectCandidateImpl(FirQualifiedAccessExpression, boolean, ResolutionMode, boolean, FirElement, Function1)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Caller                                                                                                                | Location                                                 |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| -53.8% |    -7 | 100.0% |  13 → 6 | `resolveVariableAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `transformPropertyAccessExpression(FirPropertyAccessExpression, Object)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`)

| Change | Delta |      % | Samples | Caller                              | Location                                                           |
| -----: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------ |
| -41.2% |    -7 | 100.0% | 17 → 10 | `transform(FirTransformer, Object)` | `org.jetbrains.kotlin.fir.expressions.FirPropertyAccessExpression` |

##### `transformPropertyAccessExpression(FirPropertyAccessExpression, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`)

| Change | Delta |      % | Samples | Caller                                                                   | Location                                                                                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| -41.2% |    -7 | 100.0% | 17 → 10 | `transformPropertyAccessExpression(FirPropertyAccessExpression, Object)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher` |

##### `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

| Change | Delta |           % | Samples | Caller                                                                                                                                 | Location                                                                 |
| -----: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| -50.0% |    -2 | 8.5% → 4.9% |   4 → 2 | `runResolverForExpressionReceiver(CallInfo, FirExpression, TowerGroup, Continuation)`                                                  | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`       |
| -66.7% |    -2 | 6.4% → 2.4% |   3 → 1 | `runResolverForNoReceiver(CallInfo, boolean, Continuation)`                                                                            | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`       |
| -33.3% |    -1 | 6.4% → 4.9% |   3 → 2 | `processCandidatesWithGivenImplicitReceiverAsValue(ImplicitReceiverValue, CallInfo, TowerGroup, Set, Set, Set, boolean, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`       |
| -25.0% |    -1 | 8.5% → 7.3% |   4 → 3 | `processLevelForRegularInvoke(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)`                                   | `org.jetbrains.kotlin.fir.resolve.calls.tower.InvokeFunctionResolveTask` |

##### `processFunctionsByName$lambda$0(FirLookupTrackerComponent, CallInfo, Ref$BooleanRef, ScopeBasedTowerLevel, TowerLevelProcessor, FirCallableSymbol)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

| Change | Delta |      % | Samples | Caller           | Location                                                                    |
| -----: | ----: | -----: | ------: | ---------------- | --------------------------------------------------------------------------- |
| -33.3% |    -6 | 100.0% | 18 → 12 | `invoke(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel$$Lambda` |

##### `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

| Change | Delta |      % | Samples | Caller                                                                                                               | Location                                                               |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| -12.8% |    -6 | 100.0% | 47 → 41 | `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |

##### `fill()` (`java.io.BufferedInputStream`)

|  Change | Delta |            % | Samples | Caller                    | Location                      |
| ------: | ----: | -----------: | ------: | ------------------------- | ----------------------------- |
| removed |    -4 | 66.7% → 0.0% |   4 → 0 | `read1(byte[], int, int)` | `java.io.BufferedInputStream` |
| removed |    -2 | 33.3% → 0.0% |   2 → 0 | `implRead()`              | `java.io.BufferedInputStream` |

##### `getValue()` (`kotlin.UnsafeLazyImpl`)

|  Change | Delta |             % | Samples | Caller                                                       | Location                                                                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
|  -63.6% |    -7 | 73.3% → 44.4% |  11 → 4 | `resolveVariableAccessAndSelectCandidateImpl$lambda$1(Lazy)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                           |
|     new |    +4 |  0.0% → 44.4% |   0 → 4 | `getClassifierResolverResult()`                              | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.PlainJavaClassifierType` |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `approximateParametrizedType$lambda$1(Lazy)`                 | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                              |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `getClassifierResolutionResult()`                            | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryJavaAnnotation`    |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `getContextQualifiers()`                                     | `org.jetbrains.kotlin.fir.java.enhancement.FirSignatureEnhancement`                |

##### `read(byte[], int, int)` (`java.io.FileInputStream`)

|  Change | Delta |             % | Samples | Caller   | Location                      |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `fill()` | `java.io.BufferedInputStream` |

##### `readBytes(byte[], int, int)` (`java.io.FileInputStream`)

|  Change | Delta |             % | Samples | Caller                   | Location                  |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `read(byte[], int, int)` | `java.io.FileInputStream` |

##### `resumeWith(Object)` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|  Change | Delta |             % | Samples | Caller                                                             | Location                                                              |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------- |
|  -32.1% |    -9 | 51.9% → 39.6% | 28 → 19 | `processCandidate(Candidate, ResolutionContext, boolean, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |
|   -9.8% |    -5 | 94.4% → 95.8% | 51 → 46 | `resumeTask(TowerResolveManager$SuspendedResolverTask)`            | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`    |
| removed |    -1 |   1.9% → 0.0% |   1 → 0 | `run()`                                                            | `kotlinx.coroutines.DispatchedTask`                                   |

##### `fill()` (`java.util.zip.InflaterInputStream`)

|  Change | Delta |             % | Samples | Caller                   | Location                            |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `read(byte[], int, int)` | `java.util.zip.InflaterInputStream` |

##### `read(byte[], int, int)` (`java.io.BufferedInputStream`)

|  Change | Delta |             % | Samples | Caller                   | Location                    |
| ------: | ----: | ------------: | ------: | ------------------------ | --------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `read(byte[], int, int)` | `java.io.FilterInputStream` |

##### `read(byte[], int, int)` (`java.io.FilterInputStream`)

|  Change | Delta |             % | Samples | Caller                   | Location                      |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `read(byte[], int, int)` | `java.io.PushbackInputStream` |

##### `read(byte[], int, int)` (`java.io.PushbackInputStream`)

|  Change | Delta |             % | Samples | Caller   | Location                            |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `fill()` | `java.util.zip.InflaterInputStream` |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Caller                                                    | Location                |
| -----: | ----: | -----: | ------: | --------------------------------------------------------- | ----------------------- |
|  -6.1% |    -4 | 100.0% | 66 → 62 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `doPrivileged(PrivilegedAction)` (`java.security.AccessController`)

|  Change | Delta |            % | Samples | Caller                         | Location                                  |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------------------------------------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `annotationForMap(Class, Map)` | `sun.reflect.annotation.AnnotationParser` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `installedProviders()`         | `java.nio.file.spi.FileSystemProvider`    |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `loadNativeLib()`              | `java.lang.management.ManagementFactory`  |

##### `implRead(byte[], int, int)` (`java.io.BufferedInputStream`)

|  Change | Delta |             % | Samples | Caller                   | Location                      |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `read(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `invoke(Class, MethodHandle, String, Object, Object, Class)` (`java.lang.invoke.BootstrapMethodInvoker`)

| Change | Delta |      % | Samples | Caller                                                      | Location                    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------- | --------------------------- |
| -30.8% |    -4 | 100.0% |  13 → 9 | `makeSite(MethodHandle, String, MethodType, Object, Class)` | `java.lang.invoke.CallSite` |

##### `linkCallSite(Object, Object, Object, Object, Object, Object[])` (`java.lang.invoke.MethodHandleNatives`)

|  Change | Delta |            % | Samples | Caller                                                                                     | Location                                                                                      |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| removed |    -1 |  7.7% → 0.0% |   1 → 0 | `<clinit>()`                                                                               | `com.intellij.psi.impl.PsiJavaParserFacadeImpl`                                               |
| removed |    -1 |  7.7% → 0.0% |   1 → 0 | `<clinit>()`                                                                               | `org.jetbrains.kotlin.asJava.classes.ImplUtilsKt`                                             |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `<init>(ClassId, JavaAnnotation, FirSession, ConeClassLikeLookupTagImpl, KtSourceElement)` | `org.jetbrains.kotlin.fir.java.JavaAnnotationsMappingKt$buildFirAnnotation$argumentMapping$1` |
| removed |    -1 |  7.7% → 0.0% |   1 → 0 | `<init>(FirSession)`                                                                       | `org.jetbrains.kotlin.fir.resolve.FirSamConstructorStorage`                                   |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `<init>(FirSession)`                                                                       | `org.jetbrains.kotlin.fir.scopes.impl.FirEnumEntriesSupport`                                  |

##### `linkCallSiteImpl(Class, MethodHandle, String, MethodType, Object, Object[])` (`java.lang.invoke.MethodHandleNatives`)

| Change | Delta |      % | Samples | Caller                                                           | Location                               |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------- | -------------------------------------- |
| -30.8% |    -4 | 100.0% |  13 → 9 | `linkCallSite(Object, Object, Object, Object, Object, Object[])` | `java.lang.invoke.MethodHandleNatives` |

##### `makeSite(MethodHandle, String, MethodType, Object, Class)` (`java.lang.invoke.CallSite`)

| Change | Delta |      % | Samples | Caller                                                                        | Location                               |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------- | -------------------------------------- |
| -30.8% |    -4 | 100.0% |  13 → 9 | `linkCallSiteImpl(Class, MethodHandle, String, MethodType, Object, Object[])` | `java.lang.invoke.MethodHandleNatives` |

##### `read1(byte[], int, int)` (`java.io.BufferedInputStream`)

|  Change | Delta |             % | Samples | Caller                       | Location                      |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `implRead(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `spinInnerClass()` (`java.lang.invoke.InnerClassLambdaMetafactory`)

| Change | Delta |      % | Samples | Caller            | Location                                       |
| -----: | ----: | -----: | ------: | ----------------- | ---------------------------------------------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `buildCallSite()` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `add(Object)` (`java.util.HashSet`)

|  Change | Delta |            % | Samples | Caller                                                                                                                                 | Location                                                                    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `processCandidate(FirBasedSymbol, ConeSubstitutor, FirResolvedSymbolOrigin)`                                                           | `org.jetbrains.kotlin.fir.resolve.providers.impl.FirTypeCandidateCollector` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `processCandidatesWithGivenImplicitReceiverAsValue(ImplicitReceiverValue, CallInfo, TowerGroup, Set, Set, Set, boolean, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`          |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `toCollection(Iterable, Collection)`                                                                                                   | `kotlin.collections.CollectionsKt___CollectionsKt`                          |

##### `allocateInstance(Object)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |              % | Samples | Caller                                     | Location                                     |
| ------: | ----: | -------------: | ------: | ------------------------------------------ | -------------------------------------------- |
|  -50.0% |    -2 | 80.0% → 100.0% |   4 → 2 | `newInvokeSpecial(Object, Object)`         | `java.lang.invoke.DirectMethodHandle$Holder` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `newInvokeSpecial(Object, Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                      | Location       |
| -----: | ----: | -----: | ------: | --------------------------- | -------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `G1RemSet::scan_heap_roots` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::scan_heap_roots` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                     | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------------ | -------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `G1ScanHRForRegionClosure::do_heap_region` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                                                                                                                                          | Location       |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| -46.7% |    -7 | 100.0% |  15 → 8 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `libjvm.dylib` |

##### `G1CMConcurrentMarkingTask::work` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller              | Location       |
| -----: | ----: | -----: | ------: | ------------------- | -------------- |
| -42.9% |    -6 | 100.0% |  14 → 8 | `WorkerThread::run` | `libjvm.dylib` |

##### `G1CMTask::do_marking_step` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -42.9% |    -6 | 100.0% |  14 → 8 | `G1CMConcurrentMarkingTask::work` | `libjvm.dylib` |

##### `G1CardSet::add_card` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                                                                                 | Location       |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------ | -------------- |
|  -45.5% |    -5 | 91.7% → 100.0% |  11 → 6 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |
| removed |    -1 |    8.3% → 0.0% |   1 → 0 | `G1CardSet::add_to_howl`                                                                               | `libjvm.dylib` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `G1CardSet::transfer_cards_in_howl`                                                                    | `libjvm.dylib` |
| removed |    -1 |    8.3% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Caller                                                                             | Location       |
| ------: | ----: | -------------: | ------: | ---------------------------------------------------------------------------------- | -------------- |
| removed |    -4 |   18.2% → 0.0% |   4 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `libjvm.dylib` |
|   -5.6% |    -1 | 81.8% → 100.0% | 18 → 17 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`  | `libjvm.dylib` |

##### `G1CardSet::add_to_howl` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                | Location       |
| -----: | ----: | -----: | ------: | --------------------- | -------------- |
| -57.1% |    -4 | 100.0% |   7 → 3 | `G1CardSet::add_card` | `libjvm.dylib` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                                          | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------- |
| -36.4% |    -4 | 100.0% |  11 → 7 | `G1ParScanThreadState::trim_queue_to_threshold` | `libjvm.dylib` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Caller                                                              | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | -------------- |
| +100.0% |    +5 | 22.7% → 55.6% |  5 → 10 | `G1ParScanThreadState::steal_and_trim_queue`                        | `libjvm.dylib` |
|  -38.5% |    -5 | 59.1% → 44.4% |  13 → 8 | `G1ScanHRForRegionClosure::scan_memregion`                          | `libjvm.dylib` |
| removed |    -1 |   4.5% → 0.0% |   1 → 0 | `G1ParEvacuateFollowersClosure::do_void`                            | `libjvm.dylib` |
| removed |    -1 |   4.5% → 0.0% |   1 → 0 | `void G1ParCopyClosure<(G1Barrier)0, false>::do_oop_work<oopDesc*>` | `libjvm.dylib` |
| removed |    -1 |   4.5% → 0.0% |   1 → 0 | `void G1ParCopyClosure<(G1Barrier)0, true>::do_oop_work<oopDesc*>`  | `libjvm.dylib` |

##### `void G1CMTask::process_grey_task_entry<true>` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Caller                        | Location       |
| -----: | ----: | ------------: | ------: | ----------------------------- | -------------- |
| -40.0% |    -2 | 45.5% → 42.9% |   5 → 3 | `G1CMBitMap::iterate`         | `libjvm.dylib` |
| -33.3% |    -2 | 54.5% → 57.1% |   6 → 4 | `G1CMTask::drain_local_queue` | `libjvm.dylib` |

##### `G1RootProcessor::evacuate_roots` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                              | Location       |
| -----: | ----: | -----: | ------: | ----------------------------------- | -------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `G1EvacuateRegionsTask::scan_roots` | `libjvm.dylib` |

##### `G1RootProcessor::process_java_roots` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                            | Location       |
| -----: | ----: | -----: | ------: | --------------------------------- | -------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `G1RootProcessor::evacuate_roots` | `libjvm.dylib` |

##### `G1CMTask::drain_global_stack` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Caller                      | Location       |
| ------: | ----: | -----------: | ------: | --------------------------- | -------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `G1CMBitMap::iterate`       | `libjvm.dylib` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `G1CMTask::do_marking_step` | `libjvm.dylib` |

##### `G1CMTask::drain_local_queue` (`libjvm.dylib`)

| Change | Delta |              % | Samples | Caller                      | Location       |
| -----: | ----: | -------------: | ------: | --------------------------- | -------------- |
| -83.3% |    -5 | 100.0% → 25.0% |   6 → 1 | `G1CMBitMap::iterate`       | `libjvm.dylib` |
|    new |    +3 |   0.0% → 75.0% |   0 → 3 | `G1CMTask::do_marking_step` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller                           | Location       |
| -----: | ----: | -----: | ------: | -------------------------------- | -------------- |
|  -9.1% |    -2 | 100.0% | 22 → 20 | `HeapRegionManager::par_iterate` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::work` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Caller              | Location       |
| -----: | ----: | -----: | ------: | ------------------- | -------------- |
|  -9.1% |    -2 | 100.0% | 22 → 20 | `WorkerThread::run` | `libjvm.dylib` |

##### `zero_blocks` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                        |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(int)` | `java.io.ByteArrayOutputStream` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

| Change | Delta |              % |   Samples | Callee                                | Location       |
| -----: | ----: | -------------: | --------: | ------------------------------------- | -------------- |
|  +5.0% |   +40 | 100.0% → 99.6% | 795 → 835 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |
|    new |    +3 |    0.0% → 0.4% |     0 → 3 | `ServiceThread::service_thread_entry` | `libjvm.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

|  Change | Delta |             % |   Samples | Callee                          | Location       |
| ------: | ----: | ------------: | --------: | ------------------------------- | -------------- |
|   +5.4% |   +43 | 91.6% → 92.0% | 795 → 838 | `JavaThread::thread_main_inner` | `libjvm.dylib` |
| +400.0% |    +4 |   0.1% → 0.5% |     1 → 5 | `VMThread::run`                 | `libjvm.dylib` |
|   -4.2% |    -3 |   8.2% → 7.5% |   71 → 68 | `WorkerThread::run`             | `libjvm.dylib` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `ConcurrentGCThread::run`       | `libjvm.dylib` |

##### `_pthread_start` (`libsystem_pthread.dylib`)

| Change | Delta |     % |   Samples | Callee                | Location       |
| -----: | ----: | ----: | --------: | --------------------- | -------------- |
|  +5.0% |   +43 | 99.9% | 868 → 911 | `thread_native_entry` | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Callee             | Location       |
| -----: | ----: | -----: | --------: | ------------------ | -------------- |
|  +5.0% |   +43 | 100.0% | 868 → 911 | `Thread::call_run` | `libjvm.dylib` |

##### `thread_start` (`libsystem_pthread.dylib`)

| Change | Delta |      % |   Samples | Callee           | Location                  |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------- |
|  +4.9% |   +43 | 100.0% | 869 → 912 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

| Change | Delta |             % |   Samples | Callee                                     | Location                   |
| -----: | ----: | ------------: | --------: | ------------------------------------------ | -------------------------- |
|  +3.6% |   +28 | 98.6% → 97.2% | 784 → 812 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib`             |
| +90.9% |   +10 |   1.4% → 2.5% |   11 → 21 | `CompileQueue::get`                        | `libjvm.dylib`             |
|    new |    +1 |   0.0% → 0.1% |     0 → 1 | `CompileTaskWrapper::~CompileTaskWrapper`  | `libjvm.dylib`             |
|    new |    +1 |   0.0% → 0.1% |     0 → 1 | `_platform_strlen`                         | `libsystem_platform.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

|  Change | Delta |             % |   Samples | Callee                                    | Location       |
| ------: | ----: | ------------: | --------: | ----------------------------------------- | -------------- |
|   +7.5% |   +18 | 30.5% → 31.7% | 239 → 257 | `Compiler::compile_method`                | `libjvm.dylib` |
|   +1.5% |    +8 | 68.6% → 67.2% | 538 → 546 | `C2Compiler::compile_method`              | `libjvm.dylib` |
|     new |    +2 |   0.0% → 0.2% |     0 → 2 | `CompileBroker::update_compile_perf_data` | `libjvm.dylib` |
| +200.0% |    +2 |   0.1% → 0.4% |     1 → 3 | `ciEnv::ciEnv`                            | `libjvm.dylib` |
| removed |    -2 |   0.3% → 0.0% |     2 → 0 | `ciEnv::~ciEnv`                           | `libjvm.dylib` |

##### `Compilation::compile_method` (`libjvm.dylib`)

|  Change | Delta |             % |   Samples | Callee                             | Location       |
| ------: | ----: | ------------: | --------: | ---------------------------------- | -------------- |
|   +8.5% |   +18 | 89.5% → 89.8% | 212 → 230 | `Compilation::compile_java_method` | `libjvm.dylib` |
|   +8.3% |    +2 | 10.1% → 10.2% |   24 → 26 | `ciEnv::register_method`           | `libjvm.dylib` |
| removed |    -1 |   0.4% → 0.0% |     1 → 0 | `Dependencies::assert_common_1`    | `libjvm.dylib` |

##### `Compilation::Compilation` (`libjvm.dylib`)

|  Change | Delta |              % |   Samples | Callee                                               | Location       |
| ------: | ----: | -------------: | --------: | ---------------------------------------------------- | -------------- |
|   +8.0% |   +19 | 99.6% → 100.0% | 237 → 256 | `Compilation::compile_method`                        | `libjvm.dylib` |
| removed |    -1 |    0.4% → 0.0% |     1 → 0 | `DebugInformationRecorder::DebugInformationRecorder` | `libjvm.dylib` |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                        | Location       |
| ------: | ----: | ------------: | ------: | ----------------------------- | -------------- |
|  +23.6% |   +17 | 34.0% → 38.7% | 72 → 89 | `Compilation::build_hir`      | `libjvm.dylib` |
|  +18.9% |   +14 | 34.9% → 38.3% | 74 → 88 | `Compilation::emit_lir`       | `libjvm.dylib` |
|  -20.6% |   -13 | 29.7% → 21.7% | 63 → 50 | `Compilation::emit_code_body` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 0.4% |   0 → 1 | `FrameMap::FrameMap`          | `libjvm.dylib` |
| removed |    -1 |   0.5% → 0.0% |   1 → 0 | `LIR_Assembler::emit_code`    | `libjvm.dylib` |

##### `Compiler::compile_method` (`libjvm.dylib`)

|  Change | Delta |           % |   Samples | Callee                                         | Location       |
| ------: | ----: | ----------: | --------: | ---------------------------------------------- | -------------- |
|   +7.6% |   +18 |       99.6% | 238 → 256 | `Compilation::Compilation`                     | `libjvm.dylib` |
| removed |    -1 | 0.4% → 0.0% |     1 → 0 | `Chunk::next_chop`                             | `libjvm.dylib` |
|     new |    +1 | 0.0% → 0.4% |     0 → 1 | `ExceptionHandlerTable::ExceptionHandlerTable` | `libjvm.dylib` |

##### `Compilation::build_hir` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                      | Location                   |
| ------: | ----: | ------------: | ------: | --------------------------- | -------------------------- |
|  +16.4% |   +10 | 84.7% → 79.8% | 61 → 71 | `IR::IR`                    | `libjvm.dylib`             |
| +250.0% |    +5 |   2.8% → 7.9% |   2 → 7 | `IR::compute_use_counts`    | `libjvm.dylib`             |
|  +33.3% |    +1 |   4.2% → 4.5% |   3 → 4 | `IR::eliminate_null_checks` | `libjvm.dylib`             |
|     new |    +1 |   0.0% → 1.1% |   0 → 1 | `_platform_memset`          | `libsystem_platform.dylib` |

##### `Parse::Parse` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                          | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------- | -------------- |
|  +29.8% |   +14 | 97.9% → 93.8% | 47 → 61 | `Parse::do_all_blocks`          | `libjvm.dylib` |
|     new |    +2 |   0.0% → 3.1% |   0 → 2 | `Parse::do_exits`               | `libjvm.dylib` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `Parse::create_entry_map`       | `libjvm.dylib` |
|     new |    +1 |   0.0% → 1.5% |   0 → 1 | `Parse::load_interpreter_state` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 1.5% |   0 → 1 | `ciMethod::has_loops`           | `libjvm.dylib` |

##### `ParseGenerator::generate` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee         | Location       |
| -----: | ----: | -----: | ------: | -------------- | -------------- |
| +35.4% |   +17 | 100.0% | 48 → 65 | `Parse::Parse` | `libjvm.dylib` |

##### `PlatformMonitor::wait` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee            | Location                 |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------------ |
| +283.3% |   +17 | 75.0% → 92.0% |  6 → 23 | `__psynch_cvwait` | `libsystem_kernel.dylib` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Callee                                                                                                                                        | Location                                                |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 336 → 353 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Callee                                                                                              | Location                                                |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 336 → 353 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |             % |   Samples | Callee                                                                                                | Location                                                      |
| -----: | ----: | ------------: | --------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
|  +4.8% |   +16 | 99.7% → 99.4% | 335 → 351 | `runPhasedPipeline(ArgumentsPipelineArtifact)`                                                        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`       |
|    new |    +1 |   0.0% → 0.3% |     0 → 1 | `<init>(CommonCompilerArguments, Services, Disposable, GroupingMessageCollector, PerformanceManager)` | `org.jetbrains.kotlin.cli.pipeline.ArgumentsPipelineArtifact` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                           | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------------- |
|  +25.0% |   +14 | 75.7% → 79.5% | 56 → 70 | `LinearScan::do_linear_scan`     | `libjvm.dylib` |
|   +5.9% |    +1 | 23.0% → 20.5% | 17 → 18 | `BlockList::iterate_forward`     | `libjvm.dylib` |
| removed |    -1 |   1.4% → 0.0% |   1 → 0 | `ControlFlowOptimizer::optimize` | `libjvm.dylib` |

##### `IntervalWalker::walk_to` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                        | Location       |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | -------------- |
|  +75.0% |    +9 | 75.0% → 70.0% | 12 → 21 | `LinearScanWalker::activate_current`          | `libjvm.dylib` |
| +500.0% |    +5 |  6.3% → 20.0% |   1 → 6 | `IntervalWalker::walk_to`                     | `libjvm.dylib` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `LIRGenerator::is_vreg_flag_set`              | `libjvm.dylib` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `LinearScanWalker::combine_spilled_intervals` | `libjvm.dylib` |

##### `LinearScan::do_linear_scan` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------- | -------------- |
|  +86.7% |   +13 | 26.8% → 40.0% | 15 → 28 | `LinearScan::allocate_registers`      | `libjvm.dylib` |
| +116.7% |    +7 | 10.7% → 18.6% |  6 → 13 | `LinearScan::build_intervals`         | `libjvm.dylib` |
|  -71.4% |    -5 |  12.5% → 2.9% |   7 → 2 | `LinearScan::compute_local_live_sets` | `libjvm.dylib` |
|  -50.0% |    -3 |  10.7% → 4.3% |   6 → 3 | `LinearScan::resolve_data_flow`       | `libjvm.dylib` |
|     new |    +2 |   0.0% → 2.9% |   0 → 2 | `LIR_OpVisitState::visit`             | `libjvm.dylib` |

##### `LinearScan::allocate_registers` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                    | Location       |
| -----: | ----: | -----: | ------: | ------------------------- | -------------- |
| +86.7% |   +13 | 100.0% | 15 → 28 | `IntervalWalker::walk_to` | `libjvm.dylib` |

##### `Matcher::match_tree` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                    | Location       |
| ------: | ----: | ------------: | ------: | ------------------------- | -------------- |
| +128.6% |    +9 | 36.8% → 53.3% |  7 → 16 | `Matcher::Label_Root`     | `libjvm.dylib` |
|  +50.0% |    +1 | 10.5% → 10.0% |   2 → 3 | `Chunk::next_chop`        | `libjvm.dylib` |
|     new |    +1 |   0.0% → 3.3% |   0 → 1 | `HaltNode::match_edge`    | `libjvm.dylib` |
|     new |    +1 |   0.0% → 3.3% |   0 → 1 | `ReturnNode::match_edge`  | `libjvm.dylib` |
|     new |    +1 |   0.0% → 3.3% |   0 → 1 | `TypeKlassPtr::singleton` | `libjvm.dylib` |

##### `ciBytecodeStream::get_field` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Callee                      | Location        |
| ------: | ----: | -------------: | ------: | --------------------------- | --------------- |
| +160.0% |    +8 | 100.0% → 81.3% |  5 → 13 | `ciEnv::get_field_by_index` | `libjvm.dylib`  |
|     new |    +2 |   0.0% → 12.5% |   0 → 2 | `ciField::will_link`        | `libjvm.dylib`  |
|     new |    +1 |    0.0% → 6.3% |   0 → 1 | `tlv_get_addr`              | `libdyld.dylib` |

##### `CompileQueue::get` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Callee                           | Location       |
| ------: | ----: | -------------: | ------: | -------------------------------- | -------------- |
| +200.0% |   +14 | 63.6% → 100.0% |  7 → 21 | `Monitor::wait`                  | `libjvm.dylib` |
| removed |    -2 |   18.2% → 0.0% |   2 → 0 | `CompilationPolicy::select_task` | `libjvm.dylib` |
| removed |    -2 |   18.2% → 0.0% |   2 → 0 | `methodHandle::~methodHandle`    | `libjvm.dylib` |

##### `GraphBuilder::GraphBuilder` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                               | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------ | -------------- |
|   +6.8% |    +4 | 96.7% → 88.7% | 59 → 63 | `GraphBuilder::iterate_all_blocks`   | `libjvm.dylib` |
|     new |    +3 |   0.0% → 4.2% |   0 → 3 | `BlockBegin::iterate_preorder`       | `libjvm.dylib` |
| +150.0% |    +3 |   3.3% → 7.0% |   2 → 5 | `BlockListBuilder::BlockListBuilder` | `libjvm.dylib` |

##### `Matcher::xform` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                        | Location       |
| ------: | ----: | ------------: | ------: | ----------------------------- | -------------- |
|  +50.0% |    +9 | 52.9% → 61.4% | 18 → 27 | `Matcher::match_tree`         | `libjvm.dylib` |
| +200.0% |    +2 |   2.9% → 6.8% |   1 → 3 | `Matcher::match_sfpt`         | `libjvm.dylib` |
|     new |    +1 |   0.0% → 2.3% |   0 → 1 | `CallNode::match`             | `libjvm.dylib` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `CmpPNode::Opcode`            | `libjvm.dylib` |
|     new |    +1 |   0.0% → 2.3% |   0 → 1 | `Compile::copy_node_notes_to` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                      | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | -------------- |
|  +40.0% |    +8 | 76.9% → 77.8% | 20 → 28 | `PhaseIdealLoop::build_loop_late_post_work` | `libjvm.dylib` |
| removed |    -1 |   3.8% → 0.0% |   1 → 0 | `MultiNode::is_CFG`                         | `libjvm.dylib` |
|     new |    +1 |   0.0% → 2.8% |   0 → 1 | `RangeCheckNode::Opcode`                    | `libjvm.dylib` |

##### `LinearScanWalker::activate_current` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                        | Location       |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | -------------- |
|  +85.7% |    +6 | 58.3% → 61.9% |  7 → 13 | `LinearScanWalker::alloc_free_reg`            | `libjvm.dylib` |
|     new |    +2 |   0.0% → 9.5% |   0 → 2 | `LinearScanWalker::combine_spilled_intervals` | `libjvm.dylib` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `LIRGenerator::is_vreg_flag_set`              | `libjvm.dylib` |
|     new |    +1 |   0.0% → 4.8% |   0 → 1 | `LinearScanWalker::alloc_locked_reg`          | `libjvm.dylib` |
|  -33.3% |    -1 |  25.0% → 9.5% |   3 → 2 | `LinearScanWalker::split_and_spill_interval`  | `libjvm.dylib` |

##### `Matcher::Label_Root` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                  | Location       |
| ------: | ----: | ------------: | ------: | ----------------------- | -------------- |
| +300.0% |    +9 | 42.9% → 75.0% |  3 → 12 | `Matcher::Label_Root`   | `libjvm.dylib` |
| +125.0% |    +5 | 57.1% → 56.3% |   4 → 9 | `State::DFA`            | `libjvm.dylib` |
| +300.0% |    +3 | 14.3% → 25.0% |   1 → 4 | `Arena::grow`           | `libjvm.dylib` |
|     new |    +1 |   0.0% → 6.3% |   0 → 1 | `CallNode::match_edge`  | `libjvm.dylib` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `LoadNode::bottom_type` | `libjvm.dylib` |

##### `PhaseIterGVN::add_users_to_worklist` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Callee                                | Location       |
| -----: | ----: | -----------: | ------: | ------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 11.1% |   0 → 1 | `BoolNode::Opcode`                    | `libjvm.dylib` |
|    new |    +1 | 0.0% → 11.1% |   0 → 1 | `PhaseIterGVN::add_users_to_worklist` | `libjvm.dylib` |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

| Change | Delta |      % |   Samples | Callee             | Location       |
| -----: | ----: | -----: | --------: | ------------------ | -------------- |
|  +1.5% |    +8 | 100.0% | 538 → 546 | `Compile::Compile` | `libjvm.dylib` |

##### `Monitor::wait` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Callee                  | Location       |
| ------: | ----: | -----: | ------: | ----------------------- | -------------- |
| +214.3% |   +15 | 100.0% |  7 → 22 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `Parse::do_one_block` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                               | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | -------------- |
|  +33.3% |   +14 | 91.3% → 91.8% | 42 → 56 | `Parse::do_call`                                     | `libjvm.dylib` |
|  +77.8% |    +7 | 19.6% → 26.2% |  9 → 16 | `Parse::do_field_access`                             | `libjvm.dylib` |
| removed |    -2 |   4.3% → 0.0% |   2 → 0 | `Parse::array_load`                                  | `libjvm.dylib` |
|     new |    +1 |   0.0% → 1.6% |   0 → 1 | `GraphKit::record_profiled_receiver_for_speculation` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 1.6% |   0 → 1 | `MergeMemNode::iteration_setup`                      | `libjvm.dylib` |

##### `Parse::do_all_blocks` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Callee                           | Location       |
| ------: | ----: | -------------: | ------: | -------------------------------- | -------------- |
|  +32.6% |   +15 | 97.9% → 100.0% | 46 → 61 | `Parse::do_one_block`            | `libjvm.dylib` |
| removed |    -1 |    2.1% → 0.0% |   1 → 0 | `GraphKit::add_parse_predicates` | `libjvm.dylib` |
| removed |    -1 |    2.1% → 0.0% |   1 → 0 | `Parse::merge_common`            | `libjvm.dylib` |

##### `Parse::do_call` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                             | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------- | -------------- |
|  +33.3% |   +10 |         71.4% | 30 → 40 | `PredictedCallGenerator::generate` | `libjvm.dylib` |
|  +30.8% |    +8 | 61.9% → 60.7% | 26 → 34 | `ParseGenerator::generate`         | `libjvm.dylib` |
|  +40.0% |    +4 | 23.8% → 25.0% | 10 → 14 | `Compile::call_generator`          | `libjvm.dylib` |
| removed |    -3 |   7.1% → 0.0% |   3 → 0 | `Compile::optimize_inlining`       | `libjvm.dylib` |
|     new |    +2 |   0.0% → 3.6% |   0 → 2 | `GraphKit::kill_dead_locals`       | `libjvm.dylib` |

##### `IR::IR` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee             | Location       |
| -----: | ----: | -----: | ------: | ------------------ | -------------- |
| +16.4% |   +10 | 100.0% | 61 → 71 | `IRScope::IRScope` | `libjvm.dylib` |

##### `IRScope::IRScope` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                       | Location       |
| -----: | ----: | -----: | ------: | ---------------------------- | -------------- |
| +16.4% |   +10 | 100.0% | 61 → 71 | `GraphBuilder::GraphBuilder` | `libjvm.dylib` |

##### `PredictedCallGenerator::generate` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                          | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------- | -------------- |
|  +34.6% |    +9 | 86.7% → 87.5% | 26 → 35 | `ParseGenerator::generate`      | `libjvm.dylib` |
|     new |    +3 |   0.0% → 7.5% |   0 → 3 | `GraphKit::type_check_receiver` | `libjvm.dylib` |
| removed |    -2 |   6.7% → 0.0% |   2 → 0 | `DirectCallGenerator::generate` | `libjvm.dylib` |
| +200.0% |    +2 |   3.3% → 7.5% |   1 → 3 | `GraphKit::null_check_common`   | `libjvm.dylib` |
|     new |    +2 |   0.0% → 5.0% |   0 → 2 | `GraphKit::replace_in_map`      | `libjvm.dylib` |

##### `InterpreterRuntime::_new` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Callee                             | Location       |
| ------: | ----: | -------------: | ------: | ---------------------------------- | -------------- |
|  +90.9% |   +10 | 91.7% → 100.0% | 11 → 21 | `InstanceKlass::initialize_impl`   | `libjvm.dylib` |
| removed |    -1 |    8.3% → 0.0% |   1 → 0 | `InstanceKlass::allocate_instance` | `libjvm.dylib` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

| Change | Delta |      % |   Samples | Callee                                                     | Location                                                |
| -----: | ----: | -----: | --------: | ---------------------------------------------------------- | ------------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 333 → 350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|  Change | Delta |           % |   Samples | Callee                              | Location                                                         |
| ------: | ----: | ----------: | --------: | ----------------------------------- | ---------------------------------------------------------------- |
|   +5.1% |   +17 |      100.0% | 333 → 350 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
|  +11.1% |    +2 | 5.4% → 5.7% |   18 → 20 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|  +40.0% |    +2 | 1.5% → 2.0% |     5 → 7 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |
| removed |    -1 | 0.3% → 0.0% |     1 → 0 | `isVerbose(NamedCompilerPhase)`     | `org.jetbrains.kotlin.config.phaser.PhaseConfig`                 |

##### `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

| Change | Delta |      % |   Samples | Callee                                                     | Location                                                    |
| -----: | ----: | -----: | --------: | ---------------------------------------------------------- | ----------------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 333 → 350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |

##### `phaseBody(LoggingContext, Object)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

| Change | Delta |      % |   Samples | Callee                                         | Location                                          |
| -----: | ----: | -----: | --------: | ---------------------------------------------- | ------------------------------------------------- |
|  +5.1% |   +17 | 100.0% | 333 → 350 | `phaseBody(PipelineContext, PipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase` |

##### `phaseBody(PipelineContext, PipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.PipelinePhase`)

|  Change | Delta |             % |   Samples | Callee                           | Location                                                         |
| ------: | ----: | ------------: | --------: | -------------------------------- | ---------------------------------------------------------------- |
|  +14.5% |   +11 | 22.8% → 24.9% |   76 → 87 | `executePhase(PipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase`  |
|   +4.5% |   +10 | 67.3% → 66.9% | 224 → 234 | `executePhase(PipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase` |
|  -10.7% |    -3 |   8.4% → 7.1% |   28 → 25 | `executePhase(PipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmFir2IrPipelinePhase`   |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `executePhase(PipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmWriteOutputsPhase`     |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Callee                                                                | Location                                     |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------- | -------------------------------------------- |
|  +4.7% |   +16 | 100.0% | 338 → 354 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |             % |   Samples | Callee                                                         | Location                                                |
| -----: | ----: | ------------: | --------: | -------------------------------------------------------------- | ------------------------------------------------------- |
|  +5.1% |   +17 | 99.4% → 99.7% | 336 → 353 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
| -50.0% |    -1 |   0.6% → 0.3% |     2 → 1 | `getDefaultPerformanceManager()`                               | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Callee                                                                 | Location                                     |
| -----: | ----: | -----: | --------: | ---------------------------------------------------------------------- | -------------------------------------------- |
|  +4.7% |   +16 | 100.0% | 338 → 354 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|  Change | Delta |             % |   Samples | Callee                                                                          | Location                                                                    |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
|   +5.1% |   +17 | 99.4% → 99.7% | 333 → 350 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)`            | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`                        |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `createCompoundPhase(CommonCompilerArguments)`                                  | `org.jetbrains.kotlin.cli.pipeline.jvm.JvmCliPipeline`                      |
|     new |    +1 |   0.0% → 0.3% |     0 → 1 | `loadClass(String)`                                                             | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                    |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `reportToMessageCollector(BaseDiagnosticsCollector, MessageCollector, boolean)` | `org.jetbrains.kotlin.cli.common.fir.FirDiagnosticsCompilerResultsReporter` |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |             % |   Samples | Callee                                                          | Location                                      |
| -----: | ----: | ------------: | --------: | --------------------------------------------------------------- | --------------------------------------------- |
|  +4.7% |   +16 | 97.4% → 98.1% | 338 → 354 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |
| -22.2% |    -2 |   2.6% → 1.9% |     9 → 7 | `<clinit>()`                                                    | `org.jetbrains.kotlin.cli.common.ArgumentsKt` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Callee           | Location                                               |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------------------ |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|  Change | Delta |             % |   Samples | Callee                          | Location                                                |
| ------: | ----: | ------------: | --------: | ------------------------------- | ------------------------------------------------------- |
|   +3.7% |   +13 | 99.7% → 99.5% | 354 → 367 | `doMain(CLICompiler, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
| +100.0% |    +1 |   0.3% → 0.5% |     1 → 2 | `<init>()`                      | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Callee                                                                                             | Location                                                |
| -----: | ----: | -----: | --------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  +3.7% |   +13 | 100.0% | 354 → 367 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |     % |   Samples | Callee                                                 | Location                                                |
| -----: | ----: | ----: | --------: | ------------------------------------------------------ | ------------------------------------------------------- |
|  +3.7% |   +13 | 99.7% | 353 → 366 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Callee                                         | Location                                      |
| -----: | ----: | -----: | --------: | ---------------------------------------------- | --------------------------------------------- |
|  +3.7% |   +13 | 100.0% | 353 → 366 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Callee                                                   | Location                                      |
| -----: | ----: | -----: | --------: | -------------------------------------------------------- | --------------------------------------------- |
|  +3.7% |   +13 | 100.0% | 353 → 366 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|  Change | Delta |             % |   Samples | Callee                                                                               | Location                                                                |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
|   +4.0% |   +14 | 98.3% → 98.6% | 347 → 361 | `exec(MessageCollector, Services, CommonCompilerArguments)`                          | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
| removed |    -1 |   0.3% → 0.0% |     1 → 0 | `createArguments()`                                                                  | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                            |
|     new |    +1 |   0.0% → 0.3% |     0 → 1 | `loadClass(String)`                                                                  | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                |
|  -20.0% |    -1 |   1.4% → 1.1% |     5 → 4 | `parseCommandLineArguments$default(List, CommonToolArguments, boolean, int, Object)` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |

##### `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000008001009800`)

| Change | Delta |      % |   Samples | Callee                         | Location                                             |
| -----: | ----: | -----: | --------: | ------------------------------ | ---------------------------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invokeStatic(Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000008001008400` |

##### `invoke(Object, Object[])` (`java.lang.reflect.Method`)

| Change | Delta |           % |   Samples | Callee                     | Location                                          |
| -----: | ----: | ----------: | --------: | -------------------------- | ------------------------------------------------- |
|  +3.9% |   +14 |      100.0% | 355 → 369 | `invoke(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|    new |    +1 | 0.0% → 0.3% |     0 → 1 | `acquireMethodAccessor()`  | `java.lang.reflect.Method`                        |
|    new |    +1 | 0.0% → 0.3% |     0 → 1 | `isCallerSensitive()`      | `java.lang.reflect.Method`                        |

##### `invoke(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Callee                         | Location                                          |
| -----: | ----: | -----: | --------: | ------------------------------ | ------------------------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invokeImpl(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |      % |   Samples | Callee                           | Location                                            |
| -----: | ----: | -----: | --------: | -------------------------------- | --------------------------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invoke(Object, Object, Object)` | `java.lang.invoke.LambdaForm$MH.0x0000008001009800` |

##### `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Callee                                           | Location                           |
| -----: | ----: | -----: | --------: | ------------------------------------------------ | ---------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000008001008400`)

| Change | Delta |      % |   Samples | Callee           | Location                                     |
| -----: | ----: | -----: | --------: | ---------------- | -------------------------------------------- |
|  +3.9% |   +14 | 100.0% | 355 → 369 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `getValue()` (`kotlin.SynchronizedLazyImpl`)

|  Change | Delta |             % | Samples | Callee     | Location                                                                           |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------------------- |
| +200.0% |    +4 | 18.2% → 33.3% |   2 → 6 | `invoke()` | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass$$Lambda`                  |
|     new |    +2 |  0.0% → 11.1% |   0 → 2 | `invoke()` | `org.jetbrains.kotlin.ir.descriptors.IrBasedDeclarationDescriptor$annotations$2`   |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `invoke()` | `org.jetbrains.kotlin.backend.jvm.JvmIrCodegenFactory$$Lambda.0x000000040181c200`  |
|     new |    +1 |   0.0% → 5.6% |   0 → 1 | `invoke()` | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen$$Lambda.0x0000008001892e98` |
|  -50.0% |    -1 |  18.2% → 5.6% |   2 → 1 | `invoke()` | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$$Lambda.0x0000008001758638`         |

##### `compileToBytecode()` (`java.lang.invoke.LambdaForm`)

|  Change | Delta |      % | Samples | Callee                                           | Location                                    |
| ------: | ----: | -----: | ------: | ------------------------------------------------ | ------------------------------------------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `generateCustomizedCode(LambdaForm, MethodType)` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `generateCustomizedCode(LambdaForm, MethodType)` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |             % | Samples | Callee                          | Location                                    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ------------------------------------------- |
| +300.0% |    +3 | 50.0% → 57.1% |   1 → 4 | `generateCustomizedCodeBytes()` | `java.lang.invoke.InvokerBytecodeGenerator` |
| +200.0% |    +2 | 50.0% → 42.9% |   1 → 3 | `loadMethod(byte[])`            | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `calcNext()` (`kotlin.sequences.FilteringSequence$iterator$1`)

| Change | Delta |            % | Samples | Callee      | Location                                           |
| -----: | ----: | -----------: | ------: | ----------- | -------------------------------------------------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `next()`    | `kotlin.sequences.TransformingSequence$iterator$1` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `hasNext()` | `kotlin.sequences.FlatteningSequence$iterator$1`   |

##### `clinit(ClassWriter, String, List)` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |            % | Samples | Callee                                               | Location                                      |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `visitLdcInsn(Object)`                               | `jdk.internal.org.objectweb.asm.MethodWriter` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `visitMethod(int, String, String, String, String[])` | `jdk.internal.org.objectweb.asm.ClassWriter`  |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `visitTypeInsn(int, String)`                         | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `generateCustomizedCodeBytes()` (`java.lang.invoke.InvokerBytecodeGenerator`)

|  Change | Delta |             % | Samples | Callee                              | Location                                    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ------------------------------------------- |
|     new |    +3 |  0.0% → 75.0% |   0 → 3 | `clinit(ClassWriter, String, List)` | `java.lang.invoke.InvokerBytecodeGenerator` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `addMethod()`                       | `java.lang.invoke.InvokerBytecodeGenerator` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `classFilePrologue()`               | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `getPackageName()` (`java.lang.Class`)

| Change | Delta |            % | Samples | Callee      | Location           |
| -----: | ----: | -----------: | ------: | ----------- | ------------------ |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `getName()` | `java.lang.Class`  |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `intern()`  | `java.lang.String` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `isArray()` | `java.lang.Class`  |

##### `hasNext()` (`kotlin.sequences.FilteringSequence$iterator$1`)

| Change | Delta |             % | Samples | Callee       | Location                                        |
| -----: | ----: | ------------: | ------: | ------------ | ----------------------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `calcNext()` | `kotlin.sequences.FilteringSequence$iterator$1` |

##### `makePreparedLambdaForm(MethodType, int)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |      % | Samples | Callee                | Location                      |
| ------: | ----: | -----: | ------: | --------------------- | ----------------------------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `compileToBytecode()` | `java.lang.invoke.LambdaForm` |

##### `postDefineClass(Class, ProtectionDomain)` (`java.lang.ClassLoader`)

| Change | Delta |             % | Samples | Callee             | Location          |
| -----: | ----: | ------------: | ------: | ------------------ | ----------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `getPackageName()` | `java.lang.Class` |

##### `preparedLambdaForm(MemberName, boolean)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |      % | Samples | Callee                                | Location                              |
| ------: | ----: | -----: | ------: | ------------------------------------- | ------------------------------------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `preparedLambdaForm(MethodType, int)` | `java.lang.invoke.DirectMethodHandle` |

##### `preparedLambdaForm(MethodType, int)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |      % | Samples | Callee                                    | Location                              |
| ------: | ----: | -----: | ------: | ----------------------------------------- | ------------------------------------- |
| +150.0% |    +3 | 100.0% |   2 → 5 | `makePreparedLambdaForm(MethodType, int)` | `java.lang.invoke.DirectMethodHandle` |

##### `putVal(int, Object, Object, boolean, boolean)` (`java.util.HashMap`)

| Change | Delta |            % | Samples | Callee                                       | Location                  |
| -----: | ----: | -----------: | ------: | -------------------------------------------- | ------------------------- |
|    new |    +2 | 0.0% → 40.0% |   0 → 2 | `newNode(int, Object, Object, HashMap$Node)` | `java.util.LinkedHashMap` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `g1_post_barrier_slow`                       | `<unknown>`               |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `ic_miss_stub`                               | `<unknown>`               |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `resize()`                                   | `java.util.HashMap`       |

##### `addLast(Object)` (`kotlin.collections.ArrayDeque`)

| Change | Delta |            % | Samples | Callee                   | Location                        |
| -----: | ----: | -----------: | ------: | ------------------------ | ------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ensureCapacity(int)`    | `kotlin.collections.ArrayDeque` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `registerModification()` | `kotlin.collections.ArrayDeque` |

##### `G1ParEvacuateFollowersClosure::do_void` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                             | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | -------------- |
| +120.0% |    +6 | 83.3% → 84.6% |  5 → 11 | `G1ParScanThreadState::steal_and_trim_queue`       | `libjvm.dylib` |
|     new |    +2 |  0.0% → 15.4% |   0 → 2 | `G1ParEvacuateFollowersClosure::offer_termination` | `libjvm.dylib` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `G1ParScanThreadState::trim_queue_to_threshold`    | `libjvm.dylib` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Callee                                   | Location       |
| ------: | ----: | -----: | ------: | ---------------------------------------- | -------------- |
| +100.0% |    +6 | 100.0% |  6 → 12 | `G1ParEvacuateFollowersClosure::do_void` | `libjvm.dylib` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Callee                                                                                                    | Location       |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------------------------------------------- | -------------- |
| +100.0% |    +5 | 100.0% → 90.9% |  5 → 10 | `G1ParScanThreadState::trim_queue_to_threshold`                                                           | `libjvm.dylib` |
|     new |    +1 |    0.0% → 9.1% |   0 → 1 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `libjvm.dylib` |

##### `G1CodeBlobClosure::do_code_blob` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Callee                          | Location       |
| ------: | ----: | -----: | ------: | ------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `nmethod::oops_do_process_weak` | `libjvm.dylib` |

##### `G1CodeRootSet::nmethods_do` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Callee                                                                                                                                                                                  | Location       |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>` | `libjvm.dylib` |

##### `G1CollectedHeap::par_iterate_regions_array` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Callee                                   | Location       |
| ------: | ----: | -----: | ------: | ---------------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `G1ScanCodeRootsClosure::do_heap_region` | `libjvm.dylib` |

##### `G1RemSet::scan_collection_set_code_roots` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Callee                                       | Location       |
| ------: | ----: | -----: | ------: | -------------------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `G1CollectedHeap::par_iterate_regions_array` | `libjvm.dylib` |

##### `G1ScanAndCountCodeBlobClosure::do_code_blob` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Callee                            | Location       |
| ------: | ----: | -----: | ------: | --------------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `G1CodeBlobClosure::do_code_blob` | `libjvm.dylib` |

##### `G1ScanCodeRootsClosure::do_heap_region` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Callee                       | Location       |
| ------: | ----: | -----: | ------: | ---------------------------- | -------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `G1CodeRootSet::nmethods_do` | `libjvm.dylib` |

##### `G1CollectedHeap::register_nmethod` (`libjvm.dylib`)

|  Change | Delta |      % | Samples | Callee             | Location       |
| ------: | ----: | -----: | ------: | ------------------ | -------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `nmethod::oops_do` | `libjvm.dylib` |

##### `G1CMRootRegionScanTask::work` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                               | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------------ | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1ConcurrentMark::scan_root_region` | `libjvm.dylib` |

##### `G1CollectedHeap::do_collection_pause_at_safepoint_helper` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                      | Location       |
| -----: | ----: | ------------: | ------: | --------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1YoungCollector::collect` | `libjvm.dylib` |

##### `G1ConcurrentMark::scan_root_region` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                                                                                                  | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------- | -------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |

##### `G1ParEvacuateFollowersClosure::offer_termination` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Callee                              | Location       |
| -----: | ----: | -----------: | ------: | ----------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `TaskTerminator::offer_termination` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `os::elapsedTime`                   | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`libjvm.dylib`)

| Change | Delta |              % | Samples | Callee                                                                                                 | Location       |
| -----: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------ | -------------- |
|  -5.6% |    -1 | 100.0% → 85.0% | 18 → 17 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                               | `libjvm.dylib` |
|    new |    +1 |    0.0% → 5.0% |   0 → 1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |

##### `G1YoungCollector::collect` (`libjvm.dylib`)

| Change | Delta |            % | Samples | Callee                                              | Location       |
| -----: | ----: | -----------: | ------: | --------------------------------------------------- | -------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `G1YoungCollector::evacuate_initial_collection_set` | `libjvm.dylib` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `G1YoungCollector::post_evacuate_collection_set`    | `libjvm.dylib` |

##### `G1CardSet::transfer_cards_in_howl` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                | Location       |
| -----: | ----: | ------------: | ------: | --------------------- | -------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card` | `libjvm.dylib` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                     | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | -------------- |
|  -34.4% |   -11 | 18.9% → 14.8% | 32 → 21 | `PhaseChaitin::Split`                      | `libjvm.dylib` |
|  -28.6% |    -6 | 12.4% → 10.6% | 21 → 15 | `PhaseChaitin::post_allocate_copy_removal` | `libjvm.dylib` |
|  -30.0% |    -6 |  11.8% → 9.9% | 20 → 14 | `PhaseLive::compute`                       | `libjvm.dylib` |
|  -16.7% |    -5 | 17.8% → 17.6% | 30 → 25 | `PhaseChaitin::build_ifg_physical`         | `libjvm.dylib` |
| +100.0% |    +4 |   2.4% → 5.6% |   4 → 8 | `PhaseIFG::SquareUp`                       | `libjvm.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                    | Location       |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | -------------- |
|  -22.0% |   -13 | 95.2% → 95.8% | 59 → 46 | `PhaseIterGVN::transform_old`             | `libjvm.dylib` |
| removed |    -1 |   1.6% → 0.0% |   1 → 0 | `AddNode::hash`                           | `libjvm.dylib` |
| removed |    -1 |   1.6% → 0.0% |   1 → 0 | `CProjNode::hash`                         | `libjvm.dylib` |
|     new |    +1 |   0.0% → 2.1% |   0 → 1 | `MultiNode::hash`                         | `libjvm.dylib` |
|     new |    +1 |   0.0% → 2.1% |   0 → 1 | `PhaseIterGVN::remove_globally_dead_node` | `libjvm.dylib` |

##### `Compilation::emit_code_body` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                          | Location       |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | -------------- |
|  -27.3% |    -6 | 34.9% → 32.0% | 22 → 16 | `Compilation::emit_code_epilog`                 | `libjvm.dylib` |
|  -15.0% |    -6 | 63.5% → 68.0% | 40 → 34 | `LIR_Assembler::emit_code`                      | `libjvm.dylib` |
| removed |    -1 |   1.6% → 0.0% |   1 → 0 | `Compilation::generate_exception_handler_table` | `libjvm.dylib` |

##### `PhaseIterGVN::transform_old` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------- | -------------- |
|  -64.3% |    -9 | 23.7% → 10.9% |  14 → 5 | `IfNode::Ideal`                       | `libjvm.dylib` |
|     new |    +3 |   0.0% → 6.5% |   0 → 3 | `PhaseIterGVN::add_users_to_worklist` | `libjvm.dylib` |
|  +75.0% |    +3 |  6.8% → 15.2% |   4 → 7 | `RegionNode::Ideal`                   | `libjvm.dylib` |
| removed |    -2 |   3.4% → 0.0% |   2 → 0 | `CallDynamicJavaNode::Ideal`          | `libjvm.dylib` |
| removed |    -2 |   3.4% → 0.0% |   2 → 0 | `CheckCastPPNode::Value`              | `libjvm.dylib` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

| Change | Delta |             % |   Samples | Callee                               | Location       |
| -----: | ----: | ------------: | --------: | ------------------------------------ | -------------- |
| -16.0% |   -27 | 60.1% → 52.6% | 169 → 142 | `PhaseChaitin::Register_Allocate`    | `libjvm.dylib` |
| +28.6% |    +6 |  7.5% → 10.0% |   21 → 27 | `PhaseCFG::do_global_code_motion`    | `libjvm.dylib` |
|  +6.0% |    +3 | 17.8% → 19.6% |   50 → 53 | `Matcher::match`                     | `libjvm.dylib` |
|    new |    +3 |   0.0% → 1.1% |     0 → 3 | `PhaseBlockLayout::PhaseBlockLayout` | `libjvm.dylib` |
|    new |    +3 |   0.0% → 1.1% |     0 → 3 | `PhaseCFG::PhaseCFG`                 | `libjvm.dylib` |

##### `G1EvacuateRegionsTask::scan_roots` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                            | Location       |
| -----: | ----: | ------------: | ------: | --------------------------------- | -------------- |
| -50.0% |    -8 | 80.0% → 88.9% |  16 → 8 | `G1RemSet::scan_heap_roots`       | `libjvm.dylib` |
| -75.0% |    -3 | 20.0% → 11.1% |   4 → 1 | `G1RootProcessor::evacuate_roots` | `libjvm.dylib` |

##### `PhaseChaitin::Split` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Callee                         | Location       |
| ------: | ----: | -----------: | ------: | ------------------------------ | -------------- |
|  -75.0% |    -3 | 12.5% → 4.8% |   4 → 1 | `MachNode::rematerialize`      | `libjvm.dylib` |
|     new |    +1 |  0.0% → 4.8% |   0 → 1 | `MachCallJavaNode::in_RegMask` | `libjvm.dylib` |
|     new |    +1 |  0.0% → 4.8% |   0 → 1 | `MachIdealNode::rule`          | `libjvm.dylib` |
| removed |    -1 |  3.1% → 0.0% |   1 → 0 | `Node::disconnect_inputs`      | `libjvm.dylib` |
|  +50.0% |    +1 | 6.3% → 14.3% |   2 → 3 | `PhaseChaitin::split_DEF`      | `libjvm.dylib` |

##### `CounterOverflowStub::emit_code` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                           | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------------- |
|  -75.0% |    -9 | 80.0% → 60.0% |  12 → 3 | `LIR_Assembler::add_call_info`   | `libjvm.dylib` |
| removed |    -2 |  13.3% → 0.0% |   2 → 0 | `LIR_Assembler::store_parameter` | `libjvm.dylib` |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `AbstractAssembler::bind`        | `libjvm.dylib` |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `MacroAssembler::mov_metadata`   | `libjvm.dylib` |

##### `consumeCandidate$default(TowerLevelProcessor, FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`)

| Change | Delta |      % | Samples | Callee                                                                                       | Location                                                           |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| -35.7% |   -10 | 100.0% | 28 → 18 | `consumeCandidate(FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor` |

##### `consumeCandidate(FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`)

| Change | Delta |      % | Samples | Callee                                                       | Location                                                              |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------- |
| -35.7% |   -10 | 100.0% | 28 → 18 | `consumeCandidate(TowerGroup, Candidate, ResolutionContext)` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector` |

##### `consumeCandidate(TowerGroup, Candidate, ResolutionContext)` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateCollector`)

| Change | Delta |      % | Samples | Callee                                                                                                         | Location                                                              |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| -35.7% |   -10 | 100.0% | 28 → 18 | `processCandidate$default(ResolutionStageRunner, Candidate, ResolutionContext, boolean, boolean, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |

##### `processCandidate$default(ResolutionStageRunner, Candidate, ResolutionContext, boolean, boolean, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner`)

| Change | Delta |      % | Samples | Callee                                                             | Location                                                              |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| -34.5% |   -10 | 100.0% | 29 → 19 | `processCandidate(Candidate, ResolutionContext, boolean, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |

##### `processCandidate(Candidate, ResolutionContext, boolean, boolean)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner`)

| Change | Delta |              % | Samples | Callee               | Location                                              |
| -----: | ----: | -------------: | ------: | -------------------- | ----------------------------------------------------- |
| -32.1% |    -9 | 96.6% → 100.0% | 28 → 19 | `resumeWith(Object)` | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |

##### `CodeEmitInfo::record_debug_info` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Callee                                | Location       |
| ------: | ----: | -------------: | ------: | ------------------------------------- | -------------- |
|  -33.3% |    -7 | 91.3% → 100.0% | 21 → 14 | `IRScopeDebugInfo::record_debug_info` | `libjvm.dylib` |
| removed |    -2 |    8.7% → 0.0% |   2 → 0 | `OopMap::OopMap`                      | `libjvm.dylib` |

##### `IfNode::Ideal` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                 | Location       |
| -----: | ----: | ------------: | ------: | ---------------------- | -------------- |
| -69.2% |    -9 | 92.9% → 80.0% |  13 → 4 | `IfNode::Ideal_common` | `libjvm.dylib` |

##### `IfNode::Ideal_common` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                       | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------- | -------------- |
| -81.8% |    -9 | 84.6% → 50.0% |  11 → 2 | `PhaseIterGVN::subsume_node` | `libjvm.dylib` |

##### `invokeSuspend(Object)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`)

|  Change | Delta |             % | Samples | Callee                                                           | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ---------------------------------------------------------------------- |
|  -40.0% |    -4 | 35.7% → 31.6% |  10 → 6 | `check(CheckerSink, ResolutionContext, Candidate, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckArguments`         |
|  -60.0% |    -3 | 17.9% → 10.5% |   5 → 2 | `check(CheckerSink, ResolutionContext, Candidate, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckExtensionReceiver` |
| +200.0% |    +2 |  3.6% → 15.8% |   1 → 3 | `check(CheckerSink, ResolutionContext, Candidate, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckShadowedImplicits` |
|  -66.7% |    -2 |  10.7% → 5.3% |   3 → 1 | `check(CheckerSink, ResolutionContext, Candidate, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.MapArguments`           |
|  -50.0% |    -1 |   7.1% → 5.3% |   2 → 1 | `check(CheckerSink, ResolutionContext, Candidate, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckHiddenDeclaration` |

##### `G1CMBitMap::iterate` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                         | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- | -------------- |
|  -83.3% |    -5 | 46.2% → 20.0% |   6 → 1 | `G1CMTask::drain_local_queue`                  | `libjvm.dylib` |
|  -40.0% |    -2 | 38.5% → 60.0% |   5 → 3 | `void G1CMTask::process_grey_task_entry<true>` | `libjvm.dylib` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `G1CMTask::drain_global_stack`                 | `libjvm.dylib` |

##### `G1RemSet::scan_heap_roots` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                                     | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------------ | -------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `G1ScanHRForRegionClosure::do_heap_region` | `libjvm.dylib` |

##### `LIR_Assembler::emit_code` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                              | Location       |
| ------: | ----: | ------------: | ------: | ----------------------------------- | -------------- |
|  -17.9% |    -7 | 95.1% → 94.1% | 39 → 32 | `LIR_Assembler::emit_lir_list`      | `libjvm.dylib` |
| removed |    -1 |   2.4% → 0.0% |   1 → 0 | `LIR_Assembler::arith_op`           | `libjvm.dylib` |
|     new |    +1 |   0.0% → 2.9% |   0 → 1 | `LIR_Assembler::process_debug_info` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 2.9% |   0 → 1 | `LIR_Op1::emit_code`                | `libjvm.dylib` |

##### `LIR_Assembler::emit_lir_list` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                              | Location       |
| ------: | ----: | ------------: | ------: | ----------------------------------- | -------------- |
|  -80.0% |    -4 |  12.8% → 3.1% |   5 → 1 | `LIR_Assembler::const2reg`          | `libjvm.dylib` |
|  +28.6% |    +2 | 17.9% → 28.1% |   7 → 9 | `LIR_Assembler::process_debug_info` | `libjvm.dylib` |
| removed |    -2 |   5.1% → 0.0% |   2 → 0 | `LIR_Assembler::safepoint_poll`     | `libjvm.dylib` |
|     new |    +1 |   0.0% → 3.1% |   0 → 1 | `Compilation::debug_info_recorder`  | `libjvm.dylib` |
| +100.0% |    +1 |   2.6% → 6.3% |   1 → 2 | `LIR_Assembler::append_code_stub`   | `libjvm.dylib` |

##### `Compilation::emit_code_epilog` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                  | Location       |
| ------: | ----: | ------------: | ------: | --------------------------------------- | -------------- |
|  -28.6% |    -6 | 95.5% → 93.8% | 21 → 15 | `LIR_Assembler::emit_slow_case_stubs`   | `libjvm.dylib` |
|     new |    +1 |   0.0% → 6.3% |   0 → 1 | `LIR_Assembler::emit_deopt_handler`     | `libjvm.dylib` |
| removed |    -1 |   4.5% → 0.0% |   1 → 0 | `LIR_Assembler::emit_exception_entries` | `libjvm.dylib` |

##### `Compile::disconnect_useless_nodes` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Callee                          | Location       |
| ------: | ----: | -----------: | ------: | ------------------------------- | -------------- |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `CmpPNode::Opcode`              | `libjvm.dylib` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `Node::has_special_unique_user` | `libjvm.dylib` |

##### `LIR_Assembler::emit_slow_case_stubs` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                           | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------------- |
|  -66.7% |   -10 | 71.4% → 33.3% |  15 → 5 | `CounterOverflowStub::emit_code` | `libjvm.dylib` |
|     new |    +4 |  0.0% → 26.7% |   0 → 4 | `SimpleExceptionStub::emit_code` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `Assembler::bl`                  | `libjvm.dylib` |
| removed |    -1 |   4.8% → 0.0% |   1 → 0 | `RangeCheckStub::emit_code`      | `libjvm.dylib` |

##### `PhaseChaitin::post_allocate_copy_removal` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                     | Location       |
| ------: | ----: | ------------: | ------: | -------------------------- | -------------- |
| removed |    -2 |   9.5% → 0.0% |   2 → 0 | `Node::replace_by`         | `libjvm.dylib` |
|   +8.3% |    +1 | 57.1% → 86.7% | 12 → 13 | `PhaseChaitin::elide_copy` | `libjvm.dylib` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `RegMask::num_registers`   | `libjvm.dylib` |

##### `PhaseLive::compute` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                   | Location       |
| -----: | ----: | ------------: | ------: | ------------------------ | -------------- |
|    new |    +2 |  0.0% → 14.3% |   0 → 2 | `IndexSet::initialize`   | `libjvm.dylib` |
| -11.1% |    -1 | 45.0% → 57.1% |   9 → 8 | `PhaseLive::add_liveout` | `libjvm.dylib` |

##### `PhaseOutput::fill_buffer` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                     | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | -------------- |
|  -66.7% |    -2 | 25.0% → 16.7% |   3 → 1 | `NonSafepointEmitter::observe_instruction` | `libjvm.dylib` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `C2CodeStubList::emit`                     | `libjvm.dylib` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `CallStaticJavaDirectNode::emit`           | `libjvm.dylib` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `NonSafepointEmitter::emit_non_safepoint`  | `libjvm.dylib` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `RetNode::ideal_Opcode`                    | `libjvm.dylib` |

##### `LIR_Assembler::add_call_info` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                                           | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------------------------ | -------------- |
| -36.4% |    -8 | 88.0% → 70.0% | 22 → 14 | `CodeEmitInfo::record_debug_info`                | `libjvm.dylib` |
| +33.3% |    +1 | 12.0% → 20.0% |   3 → 4 | `LIR_Assembler::record_non_safepoint_debug_info` | `libjvm.dylib` |

##### `LinearScan::compute_local_live_sets` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Callee                           | Location                   |
| ------: | ----: | -----------: | ------: | -------------------------------- | -------------------------- |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `LIR_OpVisitState::visit`        | `libjvm.dylib`             |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `ResourceBitMap::ResourceBitMap` | `libjvm.dylib`             |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `_platform_memset`               | `libsystem_platform.dylib` |

##### `MachNode::rematerialize` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Callee                   | Location       |
| ------: | ----: | -----------: | ------: | ------------------------ | -------------- |
| removed |    -2 | 33.3% → 0.0% |   2 → 0 | `MachNode::ideal_reg`    | `libjvm.dylib` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `addP_reg_regNode::rule` | `libjvm.dylib` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `iRegINoSpOper::type`    | `libjvm.dylib` |

##### `NodeHash::hash_delete` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Callee                     | Location       |
| ------: | ----: | -----------: | ------: | -------------------------- | -------------- |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `ConstraintCastNode::hash` | `libjvm.dylib` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `PhiNode::hash`            | `libjvm.dylib` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `TypeInstPtr::hash`        | `libjvm.dylib` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `TypePtr::hash`            | `libjvm.dylib` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` (`libjvm.dylib`)

| Change | Delta |              % | Samples | Callee                                     | Location       |
| -----: | ----: | -------------: | ------: | ------------------------------------------ | -------------- |
| -46.7% |    -7 | 93.8% → 100.0% |  15 → 8 | `G1ScanHRForRegionClosure::scan_memregion` | `libjvm.dylib` |

##### `IRScopeDebugInfo::record_debug_info` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                                             | Location       |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | -------------- |
| -50.0% |    -7 | 66.7% → 50.0% |  14 → 7 | `DebugInformationRecorder::describe_scope`         | `libjvm.dylib` |
| -50.0% |    -7 | 66.7% → 50.0% |  14 → 7 | `IRScopeDebugInfo::record_debug_info`              | `libjvm.dylib` |
| -14.3% |    -1 | 33.3% → 42.9% |   7 → 6 | `DebugInformationRecorder::create_scope_values`    | `libjvm.dylib` |
|    new |    +1 |   0.0% → 7.1% |   0 → 1 | `DebugInformationRecorder::serialize_scope_values` | `libjvm.dylib` |

##### `JVM_DefineClassWithSource` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                    | Location       |
| -----: | ----: | -----: | ------: | ------------------------- | -------------- |
| -10.4% |    -7 | 100.0% | 67 → 60 | `jvm_define_class_common` | `libjvm.dylib` |

##### `SystemDictionary::resolve_class_from_stream` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                                    | Location       |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | -------------- |
| -12.5% |    -8 | 95.5% → 93.3% | 64 → 56 | `KlassFactory::create_from_stream`        | `libjvm.dylib` |
| +33.3% |    +1 |   4.5% → 6.7% |   3 → 4 | `SystemDictionary::define_instance_class` | `libjvm.dylib` |

##### `jvm_define_class_common` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                                        | Location       |
| -----: | ----: | -----: | ------: | --------------------------------------------- | -------------- |
| -10.4% |    -7 | 100.0% | 67 → 60 | `SystemDictionary::resolve_class_from_stream` | `libjvm.dylib` |

##### `ClassFileParser::ClassFileParser` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                          | Location       |
| -----: | ----: | ------------: | ------: | ------------------------------- | -------------- |
|  -8.5% |    -5 | 95.2% → 94.7% | 59 → 54 | `ClassFileParser::parse_stream` | `libjvm.dylib` |

##### `ClassFileParser::parse_constant_pool` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                              | Location       |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------------- |
|   -4.9% |    -2 | 87.2% → 92.9% | 41 → 39 | `ClassFileParser::parse_constant_pool_entries`      | `libjvm.dylib` |
| +100.0% |    +1 |   2.1% → 4.8% |   1 → 2 | `ClassFileParser::verify_legal_class_name`          | `libjvm.dylib` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `ClassFileParser::verify_legal_method_name`         | `libjvm.dylib` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `ClassFileParser::verify_legal_method_signature`    | `libjvm.dylib` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `ConstantPool::uncached_name_and_type_ref_index_at` | `libjvm.dylib` |

##### `ClassFileParser::parse_stream` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                 | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------------- | -------------- |
|  -10.6% |    -5 | 79.7% → 77.8% | 47 → 42 | `ClassFileParser::parse_constant_pool` | `libjvm.dylib` |
| removed |    -2 |   3.4% → 0.0% |   2 → 0 | `ClassFileParser::parse_fields`        | `libjvm.dylib` |
|     new |    +1 |   0.0% → 1.9% |   0 → 1 | `ClassFileParser::parse_interfaces`    | `libjvm.dylib` |
|  +11.1% |    +1 | 15.3% → 18.5% |  9 → 10 | `ClassFileParser::parse_methods`       | `libjvm.dylib` |

##### `KlassFactory::create_from_stream` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                             | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------------- | -------------- |
|  -8.1% |    -5 | 95.4% → 95.0% | 62 → 57 | `ClassFileParser::ClassFileParser` | `libjvm.dylib` |

##### `readBytes` (`libjava.dylib`)

|  Change | Delta |              % | Samples | Callee              | Location                   |
| ------: | ----: | -------------: | ------: | ------------------- | -------------------------- |
|  -75.0% |    -3 | 66.7% → 100.0% |   4 → 1 | `read`              | `libsystem_kernel.dylib`   |
| removed |    -2 |   33.3% → 0.0% |   2 → 0 | `_platform_memmove` | `libsystem_platform.dylib` |

##### `InstanceKlass::uncached_lookup_method` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                             | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------- | -------------- |
| -30.8% |    -4 | 100.0% |  13 → 9 | `InstanceKlass::find_method_index` | `libjvm.dylib` |

##### `Java_java_lang_ClassLoader_defineClass1` (`libjava.dylib`)

| Change | Delta |              % | Samples | Callee                      | Location                   |
| -----: | ----: | -------------: | ------: | --------------------------- | -------------------------- |
|  -9.1% |    -6 | 100.0% → 96.8% | 66 → 60 | `JVM_DefineClassWithSource` | `libjvm.dylib`             |
|    new |    +1 |    0.0% → 1.6% |   0 → 1 | `_platform_memmove`         | `libsystem_platform.dylib` |
|    new |    +1 |    0.0% → 1.6% |   0 → 1 | `jni_GetByteArrayRegion`    | `libjvm.dylib`             |

##### `nmethod::unlink` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Callee                                | Location                  |
| ------: | ----: | -----------: | ------: | ------------------------------------- | ------------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `CompiledMethod::clear_ic_callsites`  | `libjvm.dylib`            |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `_pthread_mutex_firstfit_unlock_slow` | `libsystem_pthread.dylib` |

##### `consumeCallableCandidate(FirCallableSymbol, CallInfo, TowerLevelProcessor)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

| Change | Delta |             % | Samples | Callee                                                                                                                                 | Location                                                            |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| -36.8% |    -7 | 90.5% → 92.3% | 19 → 12 | `consumeCandidate$default(TowerLevelProcessor, FirBasedSymbol, FirExpression, FirExpression, FirScope, boolean, boolean, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelProcessor`  |
| -50.0% |    -1 |   9.5% → 7.7% |   2 → 1 | `shouldSkipCandidateWithInconsistentExtensionReceiver(FirCallableSymbol)`                                                              | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |

##### `invoke(Object)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel$$Lambda`)

| Change | Delta |             % | Samples | Callee                                                                                                                                                | Location                                                            |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| -33.3% |    -6 | 85.7% → 92.3% | 18 → 12 | `processFunctionsByName$lambda$0(FirLookupTrackerComponent, CallInfo, Ref$BooleanRef, ScopeBasedTowerLevel, TowerLevelProcessor, FirCallableSymbol)`  | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |
| -66.7% |    -2 |  14.3% → 7.7% |   3 → 1 | `processPropertiesByName$lambda$0(FirLookupTrackerComponent, CallInfo, Ref$BooleanRef, ScopeBasedTowerLevel, TowerLevelProcessor, FirVariableSymbol)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |

##### `resolveQualifiedAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer`)

| Change | Delta |      % | Samples | Callee                                                                                                                | Location                                                 |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| -57.1% |    -8 | 100.0% |  14 → 6 | `resolveVariableAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `resolveVariableAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

|  Change | Delta |              % | Samples | Callee                                                                                                                               | Location                                                 |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
|  -53.8% |    -7 | 92.9% → 100.0% |  13 → 6 | `resolveVariableAccessAndSelectCandidateImpl(FirQualifiedAccessExpression, boolean, ResolutionMode, boolean, FirElement, Function1)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |
| removed |    -1 |    7.1% → 0.0% |   1 → 0 | `linkCallSite(Object, Object, Object, Object, Object, Object[])`                                                                     | `java.lang.invoke.MethodHandleNatives`                   |

##### `invoke()` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x000000800168ed90`)

| Change | Delta |      % | Samples | Callee                                                                                                                                                              | Location                                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| -63.6% |    -7 | 100.0% |  11 → 4 | `resolveVariableAccessAndSelectCandidateImpl$lambda$0(FirCallResolver, FirQualifiedAccessExpression, FirSimpleNamedReference, boolean, FirElement, ResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `invoke(Object, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel$$Lambda`)

| Change | Delta |             % | Samples | Callee                                                                                                                              | Location                                                                             |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| -33.3% |    -4 | 66.7% → 72.7% |  12 → 8 | `processFunctionsByName$lambda$0(FirLookupTrackerComponent, CallInfo, DispatchReceiverMemberScopeTowerLevel, FirScope, Function1)`  | `org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel` |
| -50.0% |    -3 | 33.3% → 27.3% |   6 → 3 | `processPropertiesByName$lambda$0(FirLookupTrackerComponent, CallInfo, DispatchReceiverMemberScopeTowerLevel, FirScope, Function1)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.DispatchReceiverMemberScopeTowerLevel` |

##### `resolveVariableAccessAndSelectCandidateImpl$lambda$0(FirCallResolver, FirQualifiedAccessExpression, FirSimpleNamedReference, boolean, FirElement, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Callee                                                                                                                                                                                                                                                   | Location                                                 |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| -63.6% |    -7 | 100.0% |  11 → 4 | `collectCandidates$default(FirCallResolver, FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `resolveVariableAccessAndSelectCandidateImpl$lambda$1(Lazy)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Callee       | Location                |
| -----: | ----: | -----: | ------: | ------------ | ----------------------- |
| -63.6% |    -7 | 100.0% |  11 → 4 | `getValue()` | `kotlin.UnsafeLazyImpl` |

##### `resolveVariableAccessAndSelectCandidateImpl(FirQualifiedAccessExpression, boolean, ResolutionMode, boolean, FirElement, Function1)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |             % | Samples | Callee                                                                                                                                                                               | Location                                                                                      |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| -63.6% |    -7 | 84.6% → 66.7% |  11 → 4 | `resolveVariableAccessAndSelectCandidateImpl$lambda$1(Lazy)`                                                                                                                         | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                      |
| -66.7% |    -2 | 23.1% → 16.7% |   3 → 1 | `transformExplicitReceiverOf(FirQualifiedAccessExpression)`                                                                                                                          | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |
|    new |    +1 |  0.0% → 16.7% |   0 → 1 | `createResolvedNamedReference$default(FirCallResolver, FirReference, Name, CallInfo, Collection, CandidateApplicability, FirExpression, boolean, CallKind, Collection, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                      |

##### `transformPropertyAccessExpression(FirPropertyAccessExpression, Object)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`)

| Change | Delta |      % | Samples | Callee                                                                           | Location                                                                                                 |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| -41.2% |    -7 | 100.0% | 17 → 10 | `transformPropertyAccessExpression(FirPropertyAccessExpression, ResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher` |

##### `transformPropertyAccessExpression(FirPropertyAccessExpression, ResolutionMode)` (`org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformerDispatcher`)

| Change | Delta |      % | Samples | Callee                                                                             | Location                                                                                      |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| -41.2% |    -7 | 100.0% | 17 → 10 | `transformQualifiedAccessExpression(FirQualifiedAccessExpression, ResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

| Change | Delta |      % | Samples | Callee                                                                               | Location                                                               |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| -12.8% |    -6 | 100.0% | 47 → 41 | `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |

##### `processFunctionsByName$lambda$0(FirLookupTrackerComponent, CallInfo, Ref$BooleanRef, ScopeBasedTowerLevel, TowerLevelProcessor, FirCallableSymbol)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel`)

| Change | Delta |      % | Samples | Callee                                                                       | Location                                                            |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| -33.3% |    -6 | 100.0% | 18 → 12 | `consumeCallableCandidate(FirCallableSymbol, CallInfo, TowerLevelProcessor)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.ScopeBasedTowerLevel` |

##### `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

|  Change | Delta |              % | Samples | Callee                                                                                                      | Location                                                                 |
| ------: | ----: | -------------: | ------: | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
|  -10.9% |    -5 | 97.9% → 100.0% | 46 → 41 | `handleLevel(CandidateCollector, CandidateFactory, CallInfo, ExplicitReceiverKind, TowerGroup, TowerLevel)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelHandler`         |
| removed |    -1 |    2.1% → 0.0% |   1 → 0 | `onSuccessfulLevel(TowerGroup)`                                                                             | `org.jetbrains.kotlin.fir.resolve.calls.tower.InvokeReceiverResolveTask` |

##### `fill()` (`java.io.BufferedInputStream`)

|  Change | Delta |             % | Samples | Callee                   | Location                  |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `read(byte[], int, int)` | `java.io.FileInputStream` |

##### `getValue()` (`kotlin.UnsafeLazyImpl`)

|  Change | Delta |             % | Samples | Callee     | Location                                                                                                         |
| ------: | ----: | ------------: | ------: | ---------- | ---------------------------------------------------------------------------------------------------------------- |
|  -63.6% |    -7 | 73.3% → 44.4% |  11 → 4 | `invoke()` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x000000800168ed90`                              |
|     new |    +4 |  0.0% → 44.4% |   0 → 4 | `invoke()` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryClassSignatureParser$$Lambda.0x000000800160ab48` |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `invoke()` | `org.jetbrains.kotlin.fir.java.enhancement.FirSignatureEnhancement$$Lambda.0x00000004016121e0`                   |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `invoke()` | `org.jetbrains.kotlin.fir.lightTree.fir.ValueParameter$$Lambda.0x000000040152bdf8`                               |
| removed |    -1 |   6.7% → 0.0% |   1 → 0 | `invoke()` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName$$Lambda.0x0000000401665e90`               |

##### `read(byte[], int, int)` (`java.io.FileInputStream`)

|  Change | Delta |             % | Samples | Callee                        | Location                  |
| ------: | ----: | ------------: | ------: | ----------------------------- | ------------------------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `readBytes(byte[], int, int)` | `java.io.FileInputStream` |

##### `readBytes(byte[], int, int)` (`java.io.FileInputStream`)

|  Change | Delta |             % | Samples | Callee      | Location        |
| ------: | ----: | ------------: | ------: | ----------- | --------------- |
| removed |    -6 | 100.0% → 0.0% |   6 → 0 | `readBytes` | `libjava.dylib` |

##### `resumeWith(Object)` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|  Change | Delta |             % | Samples | Callee                  | Location                                                                                      |
| ------: | ----: | ------------: | ------: | ----------------------- | --------------------------------------------------------------------------------------------- |
|  -32.1% |    -9 | 51.9% → 39.6% | 28 → 19 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`      |
|  -55.6% |    -5 |  16.7% → 8.3% |   9 → 4 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$2`      |
|     new |    +3 |   0.0% → 6.3% |   0 → 3 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask$runResolverForNoReceiver$1` |
| removed |    -2 |   3.7% → 0.0% |   2 → 0 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$4`      |
| removed |    -1 |   1.9% → 0.0% |   1 → 0 | `invokeSuspend(Object)` | `com.intellij.ide.plugins.PluginDescriptorLoader$loadForCoreEnv$1`                            |

##### `fill()` (`java.util.zip.InflaterInputStream`)

|  Change | Delta |             % | Samples | Callee                   | Location                      |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `read(byte[], int, int)` | `java.io.PushbackInputStream` |

##### `read(byte[], int, int)` (`java.io.BufferedInputStream`)

|  Change | Delta |            % | Samples | Callee                       | Location                         |
| ------: | ----: | -----------: | ------: | ---------------------------- | -------------------------------- |
| removed |    -4 | 80.0% → 0.0% |   4 → 0 | `implRead(byte[], int, int)` | `java.io.BufferedInputStream`    |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `lock()`                     | `jdk.internal.misc.InternalLock` |

##### `read(byte[], int, int)` (`java.io.FilterInputStream`)

|  Change | Delta |             % | Samples | Callee                   | Location                      |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `read(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.PushbackInputStream`)

|  Change | Delta |             % | Samples | Callee                   | Location                    |
| ------: | ----: | ------------: | ------: | ------------------------ | --------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `read(byte[], int, int)` | `java.io.FilterInputStream` |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

| Change | Delta |             % | Samples | Callee                                    | Location                                                 |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | -------------------------------------------------------- |
|  -6.1% |    -4 |        100.0% | 66 → 62 | `Java_java_lang_ClassLoader_defineClass1` | `libjava.dylib`                                          |
| +30.0% |    +3 | 15.2% → 21.0% | 10 → 13 | `loadClass(String)`                       | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `doPrivileged(PrivilegedAction)` (`java.security.AccessController`)

|  Change | Delta |             % | Samples | Callee                                                             | Location                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------ | -------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `executePrivileged(PrivilegedAction, AccessControlContext, Class)` | `java.security.AccessController` |

##### `implRead(byte[], int, int)` (`java.io.BufferedInputStream`)

|  Change | Delta |             % | Samples | Callee                    | Location                      |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `read1(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `invoke(Class, MethodHandle, String, Object, Object, Class)` (`java.lang.invoke.BootstrapMethodInvoker`)

|  Change | Delta |              % | Samples | Callee                                                                           | Location                           |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------------- | ---------------------------------- |
|  -25.0% |    -3 | 92.3% → 100.0% |  12 → 9 | `invokeExact_MT(Object, Object, Object, Object, Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |
| removed |    -1 |    7.7% → 0.0% |   1 → 0 | `getClass()`                                                                     | `java.lang.Object`                 |

##### `linkCallSite(Object, Object, Object, Object, Object, Object[])` (`java.lang.invoke.MethodHandleNatives`)

| Change | Delta |      % | Samples | Callee                                                                        | Location                               |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------- | -------------------------------------- |
| -30.8% |    -4 | 100.0% |  13 → 9 | `linkCallSiteImpl(Class, MethodHandle, String, MethodType, Object, Object[])` | `java.lang.invoke.MethodHandleNatives` |

##### `linkCallSiteImpl(Class, MethodHandle, String, MethodType, Object, Object[])` (`java.lang.invoke.MethodHandleNatives`)

| Change | Delta |      % | Samples | Callee                                                      | Location                    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------- | --------------------------- |
| -30.8% |    -4 | 100.0% |  13 → 9 | `makeSite(MethodHandle, String, MethodType, Object, Class)` | `java.lang.invoke.CallSite` |

##### `makeSite(MethodHandle, String, MethodType, Object, Class)` (`java.lang.invoke.CallSite`)

| Change | Delta |      % | Samples | Callee                                                       | Location                                  |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| -30.8% |    -4 | 100.0% |  13 → 9 | `invoke(Class, MethodHandle, String, Object, Object, Class)` | `java.lang.invoke.BootstrapMethodInvoker` |

##### `read1(byte[], int, int)` (`java.io.BufferedInputStream`)

|  Change | Delta |             % | Samples | Callee   | Location                      |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `fill()` | `java.io.BufferedInputStream` |

##### `spinInnerClass()` (`java.lang.invoke.InnerClassLambdaMetafactory`)

| Change | Delta |              % | Samples | Callee                 | Location                                       |
| -----: | ----: | -------------: | ------: | ---------------------- | ---------------------------------------------- |
| -50.0% |    -3 | 85.7% → 100.0% |   6 → 3 | `generateInnerClass()` | `java.lang.invoke.InnerClassLambdaMetafactory` |

##### `add(Object)` (`java.util.HashSet`)

|  Change | Delta |             % | Samples | Callee                | Location            |
| ------: | ----: | ------------: | ------: | --------------------- | ------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `put(Object, Object)` | `java.util.HashMap` |

##### `allocateInstance(Object)` (`java.lang.invoke.DirectMethodHandle`)

| Change | Delta |              % | Samples | Callee                    | Location                   |
| -----: | ----: | -------------: | ------: | ------------------------- | -------------------------- |
| -33.3% |    -1 | 60.0% → 100.0% |   3 → 2 | `allocateInstance(Class)` | `jdk.internal.misc.Unsafe` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                                      | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------------- | -------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `G1ScanHRForRegionClosure::scan_heap_roots` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::scan_heap_roots` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                                                                                                                                                          | Location       |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| -50.0% |    -8 | 100.0% |  16 → 8 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Callee                                                                          | Location       |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------- | -------------- |
|  -38.5% |    -5 | 86.7% → 100.0% |  13 → 8 | `G1ParScanThreadState::trim_queue_to_threshold`                                 | `libjvm.dylib` |
| removed |    -2 |   13.3% → 0.0% |   2 → 0 | `HeapWordImpl** HeapRegion::oops_on_memregion_iterate<G1ScanCardClosure, true>` | `libjvm.dylib` |

##### `G1CMConcurrentMarkingTask::work` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                      | Location       |
| -----: | ----: | -----: | ------: | --------------------------- | -------------- |
| -42.9% |    -6 | 100.0% |  14 → 8 | `G1CMTask::do_marking_step` | `libjvm.dylib` |

##### `G1CMTask::do_marking_step` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                         | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------ | -------------- |
|  -61.5% |    -8 | 92.9% → 62.5% |  13 → 5 | `G1CMBitMap::iterate`          | `libjvm.dylib` |
|     new |    +3 |  0.0% → 37.5% |   0 → 3 | `G1CMTask::drain_local_queue`  | `libjvm.dylib` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `G1CMTask::drain_global_stack` | `libjvm.dylib` |

##### `G1CardSet::add_card` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                           | Location       |
| ------: | ----: | ------------: | ------: | -------------------------------- | -------------- |
|  -57.1% |    -4 | 58.3% → 50.0% |   7 → 3 | `G1CardSet::add_to_howl`         | `libjvm.dylib` |
|  -50.0% |    -1 |         16.7% |   2 → 1 | `G1CardSetHashTable::get_or_add` | `libjvm.dylib` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `G1CardSetHashTable::grow`       | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                                                                                 | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------ | -------------- |
| removed |    -1 |   4.5% → 0.0% |   1 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_large_object`                         | `libjvm.dylib` |
|   -6.7% |    -1 | 68.2% → 82.4% | 15 → 14 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |
| removed |    -1 |   4.5% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` | `libjvm.dylib` |

##### `G1CardSet::add_to_howl` (`libjvm.dylib`)

|  Change | Delta |            % | Samples | Callee                              | Location       |
| ------: | ----: | -----------: | ------: | ----------------------------------- | -------------- |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `G1CardSet::add_card`               | `libjvm.dylib` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `G1CardSet::add_to_container`       | `libjvm.dylib` |
|     new |    +1 | 0.0% → 33.3% |   0 → 1 | `G1CardSet::transfer_cards_in_howl` | `libjvm.dylib` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`libjvm.dylib`)

| Change | Delta |             % | Samples | Callee                                                                                                                       | Location       |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | -------------- |
|    new |    +1 |  0.0% → 14.3% |   0 → 1 | `G1ParScanThreadState::start_partial_objarray`                                                                               | `libjvm.dylib` |
| -16.7% |    -1 | 54.5% → 71.4% |   6 → 5 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `libjvm.dylib` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                            | Location       |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | -------------- |
|  -36.4% |    -4 | 50.0% → 38.9% |  11 → 7 | `G1ParScanThreadState::do_copy_to_survivor_space` | `libjvm.dylib` |
|  +60.0% |    +3 | 22.7% → 44.4% |   5 → 8 | `fwd_copy_again`                                  | `libjvm.dylib` |
|     new |    +2 |  0.0% → 11.1% |   0 → 2 | `fwd_copy_drain`                                  | `libjvm.dylib` |
| removed |    -1 |   4.5% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_partial_array`          | `libjvm.dylib` |

##### `void G1CMTask::process_grey_task_entry<true>` (`libjvm.dylib`)

|  Change | Delta |             % | Samples | Callee                                                                                         | Location       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------- | -------------- |
| removed |    -2 |  18.2% → 0.0% |   2 → 0 | `ClassLoaderData::oops_do`                                                                     | `libjvm.dylib` |
|  -16.7% |    -1 | 54.5% → 71.4% |   6 → 5 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |

##### `G1RootProcessor::evacuate_roots` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                                | Location       |
| -----: | ----: | -----: | ------: | ------------------------------------- | -------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `G1RootProcessor::process_java_roots` | `libjvm.dylib` |

##### `G1RootProcessor::process_java_roots` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Callee                               | Location       |
| ------: | ----: | -------------: | ------: | ------------------------------------ | -------------- |
|  -66.7% |    -2 | 75.0% → 100.0% |   3 → 1 | `Threads::possibly_parallel_oops_do` | `libjvm.dylib` |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `ClassLoaderDataGraph::roots_cld_do` | `libjvm.dylib` |

##### `G1CMTask::drain_local_queue` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                                         | Location       |
| -----: | ----: | -----: | ------: | ---------------------------------------------- | -------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `void G1CMTask::process_grey_task_entry<true>` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`libjvm.dylib`)

|  Change | Delta |              % | Samples | Callee                                                                            | Location       |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------------------- | -------------- |
| removed |    -4 |   18.2% → 0.0% |   4 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `libjvm.dylib` |
|  +11.1% |    +2 | 81.8% → 100.0% | 18 → 20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::work` (`libjvm.dylib`)

| Change | Delta |      % | Samples | Callee                           | Location       |
| -----: | ----: | -----: | ------: | -------------------------------- | -------------- |
|  -9.1% |    -2 | 100.0% | 22 → 20 | `HeapRegionManager::par_iterate` | `libjvm.dylib` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +280.0% |   +14 | 0.4% → 1.4% |  5 → 19 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +450.0% |    +9 | 0.2% → 0.8% |  2 → 11 | `PhaseIdealLoop::build_loop_late_post_work` (`libjvm.dylib`) ← `PhaseIdealLoop::build_loop_late` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                      |
| +120.0% |    +6 | 0.4% → 0.8% |  5 → 11 | `PhaseChaitin::gather_lrg_masks` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `LinearScan::build_intervals` (`libjvm.dylib`) ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                 |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `fwd_copy_again` (`libjvm.dylib`) ← `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ScanHRForRegionClosure::scan_memregion` ← `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` ← `G1ScanHRForRegionClosure::scan_heap_roots` ← `G1ScanHRForRegionClosure::do_heap_region` ← `G1RemSet::scan_heap_roots` ← `G1EvacuateRegionsTask::scan_roots` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                   |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `pthread_jit_write_protect_np` (`libsystem_pthread.dylib`) ← `jni_GetPrimitiveArrayCritical` (`libjvm.dylib`) ← `Java_java_util_zip_Inflater_inflateBytesBytes` (`libzip.dylib`) ← `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `IndexSetIterator::advance_and_next` (`libjvm.dylib`) ← `PhaseChaitin::Select` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                           |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `IntervalWalker::walk_to` (`libjvm.dylib`) ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                      |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `PhaseChaitin::build_ifg_virtual` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                       |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`) ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                        |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`libjvm.dylib`) ← `G1ParScanThreadState::do_copy_to_survivor_space` ← `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ParScanThreadState::steal_and_trim_queue` ← `G1ParEvacuateFollowersClosure::do_void` ← `G1EvacuateRegionsTask::evacuate_live_objects` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                      |
| +100.0% |    +4 | 0.3% → 0.6% |   4 → 8 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`) ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` ← `HeapRegionManager::par_iterate` ← `G1RebuildRSAndScrubTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                        |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `BlockListBuilder::set_leaders` (`libjvm.dylib`) ← `BlockListBuilder::BlockListBuilder` ← `GraphBuilder::GraphBuilder` ← `IRScope::IRScope` ← `IR::IR` ← `Compilation::build_hir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                       |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `G1CodeRootSet::add` (`libjvm.dylib`) ← `nmethod::oops_do` ← `G1CollectedHeap::register_nmethod` ← `nmethod::nmethod` ← `nmethod::new_nmethod` ← `ciEnv::register_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                    |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseCFG::partial_latency_of_defs` (`libjvm.dylib`) ← `PhaseCFG::global_code_motion` ← `PhaseCFG::do_global_code_motion` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                    |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `PhaseCFG::schedule_late` (`libjvm.dylib`) ← `PhaseCFG::global_code_motion` ← `PhaseCFG::do_global_code_motion` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                              |
| +100.0% |    +3 | 0.2% → 0.4% |   3 → 6 | `PhaseLive::add_liveout` (`libjvm.dylib`) ← `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                         |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `Scheduling::anti_do_def` (`libjvm.dylib`) ← `Scheduling::ComputeRegisterAntidependencies` ← `Scheduling::DoScheduling` ← `PhaseOutput::Output` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                              |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `ServiceThread::service_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `__psynch_mutexwait` (`libsystem_kernel.dylib`) ← `_pthread_mutex_firstfit_lock_slow` (`libsystem_pthread.dylib`) ← `ThreadCritical::ThreadCritical` (`libjvm.dylib`) ← `Chunk::chop` ← `Chunk::next_chop` ← `Matcher::match_tree` ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                     |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `Thread::call_run` (`libjvm.dylib`) ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -39.1% |    -9 | 1.8% → 1.0% | 23 → 14 | `PhaseChaitin::Split` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -88.9% |    -8 | 0.7% → 0.1% |   9 → 1 | `Unique_Node_List::remove` (`libjvm.dylib`) ← `PhaseIterGVN::remove_globally_dead_node` ← `PhaseIterGVN::subsume_node` ← `IfNode::Ideal_common` ← `IfNode::Ideal` ← `PhaseIterGVN::transform_old` ← `PhaseIterGVN::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                          |
|  -70.0% |    -7 | 0.8% → 0.2% |  10 → 3 | `PhaseLive::compute` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -85.7% |    -6 | 0.5% → 0.1% |   7 → 1 | `PhaseChaitin::post_allocate_copy_removal` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `G1ParScanThreadState::trim_queue_to_threshold` (`libjvm.dylib`) ← `G1ScanHRForRegionClosure::scan_memregion` ← `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` ← `G1ScanHRForRegionClosure::scan_heap_roots` ← `G1ScanHRForRegionClosure::do_heap_region` ← `G1RemSet::scan_heap_roots` ← `G1EvacuateRegionsTask::scan_roots` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run`                                                                                                                                                                                                                               |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`) ← `void G1CMTask::process_grey_task_entry<true>` ← `G1CMTask::drain_local_queue` ← `G1CMBitMap::iterate` ← `G1CMTask::do_marking_step` ← `G1CMConcurrentMarkingTask::work` ← `WorkerThread::run`                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `IndexSetIterator::advance_and_next` (`libjvm.dylib`) ← `PhaseLive::add_liveout` ← `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                                                           |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `LinearScan::compute_local_live_sets` (`libjvm.dylib`) ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                                  |
|  -57.1% |    -4 | 0.5% → 0.2% |   7 → 3 | `PhaseIdealLoop::split_if_with_blocks` (`libjvm.dylib`) ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                            |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `sys_icache_invalidate` (`libsystem_platform.dylib`) ← `nmethod::nmethod` (`libjvm.dylib`) ← `nmethod::new_nmethod` ← `ciEnv::register_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                                        |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`libjvm.dylib`) ← `G1ParScanThreadState::do_copy_to_survivor_space` ← `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ScanHRForRegionClosure::scan_memregion` ← `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` ← `G1ScanHRForRegionClosure::scan_heap_roots` ← `G1ScanHRForRegionClosure::do_heap_region` ← `G1RemSet::scan_heap_roots` ← `G1EvacuateRegionsTask::scan_roots` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run`                                            |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`libjvm.dylib`) ← `DebugInformationRecorder::describe_scope` ← `IRScopeDebugInfo::record_debug_info` ← `CodeEmitInfo::record_debug_info` ← `LIR_Assembler::add_call_info` ← `CounterOverflowStub::emit_code` ← `LIR_Assembler::emit_slow_case_stubs` ← `Compilation::emit_code_epilog` ← `Compilation::emit_code_body` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `G1CardSet::add_to_howl` (`libjvm.dylib`) ← `G1CardSet::add_card` ← `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` ← `HeapRegionManager::par_iterate` ← `G1RebuildRSAndScrubTask::work` ← `WorkerThread::run`                                                                                                                                                                                                              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `G1ParScanThreadState::do_copy_to_survivor_space` (`libjvm.dylib`) ← `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ScanHRForRegionClosure::scan_memregion` ← `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` ← `G1ScanHRForRegionClosure::scan_heap_roots` ← `G1ScanHRForRegionClosure::do_heap_region` ← `G1RemSet::scan_heap_roots` ← `G1EvacuateRegionsTask::scan_roots` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run`                                                                                                                                                                           |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `IndexSetIterator::advance_and_next` (`libjvm.dylib`) ← `PhaseChaitin::build_ifg_virtual` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `LIRGenerator::state_for` (`libjvm.dylib`) ← `LIRGenerator::do_ProfileInvoke` ← `LIRGenerator::block_do` ← `BlockList::iterate_forward` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `Node::dominates` (`libjvm.dylib`) ← `MemNode::all_controls_dominate` ← `InitializeNode::detect_init_independence` ← `InitializeNode::can_capture_store` ← `StoreNode::Ideal` ← `PhaseIterGVN::transform_old` ← `PhaseIterGVN::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                              |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `PhaseAggressiveCoalesce::insert_copies` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseIdealLoop::Dominators` (`libjvm.dylib`) ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `RegionNode::is_CFG` (`libjvm.dylib`) ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner`                                                                                                                                                                                                                                                                                                                                                                                          |
